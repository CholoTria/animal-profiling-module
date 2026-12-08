import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonInput, IonButton,
  IonRadio, IonRadioGroup, IonItem, IonTextarea, ToastController, ActionSheetController
} from '@ionic/angular';
import { Camera } from '@capacitor/camera';
import { Data } from '../services/data';
@Component({
  selector: 'app-edit',
  templateUrl: './edit.page.html',
  styleUrls: ['./edit.page.scss'],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,
    IonLabel, IonInput, IonButton, IonRadio, IonRadioGroup, IonItem, IonTextarea
  ]
})
export class EditPage implements OnInit {
  animalId: number = 0;
  originalImagePath: string | null = null; // The old image filename from DB
  animal = {
    breed: '',
    type: '',
    sex: '',
    primaryColor: '',
    uniqueCharacteristics: '',
  };
  imagePreview: string | null = null; // What is shown in the UI
  selectedBlob: Blob | null = null;   // New file chosen by user (if any)
  imageChanged: boolean = false;      // Has the user touched the image at all?
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: Data,
    public toastController: ToastController,
    private actionSheetController: ActionSheetController,
    private cdr: ChangeDetectorRef
  ) { }
  ngOnInit() {
    // 1. Read the :id from the route
    this.animalId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadAnimal();
  }
  loadAnimal() {
    this.dataService.getAnimal(this.animalId).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          const a = res.data;
          this.animal.breed = a.breed;
          this.animal.type = a.type;
          this.animal.sex = a.sex;
          this.animal.primaryColor = a.primary_color;
          this.animal.uniqueCharacteristics = a.unique_characteristics;
          // Store the original image filename from DB
          this.originalImagePath = a.image_path;
          // Show existing image as preview if it exists
          if (a.image_path) {
            this.imagePreview = this.dataService.api + 'uploads/' + a.image_path;
          }
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Failed to load animal:', err);
        this.presentToast('Could not load animal data');
      }
    });
  }
  // --- Image Methods ---
  async selectImage() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Select Image Source',
      buttons: [
        { text: 'Camera', handler: () => { this.takeCameraPhoto(); } },
        { text: 'Gallery', handler: () => { this.pickGalleryPhoto(); } },
        { text: 'Cancel', role: 'cancel' }
      ]
    });
    await actionSheet.present();
  }
  async takeCameraPhoto() {
    try {
      const photo = await Camera.takePhoto({ quality: 90 });
      if (photo.webPath) await this.handlePhoto(photo.webPath);
    } catch (e) { console.log('Camera error', e); }
  }
  async pickGalleryPhoto() {
    try {
      const gallery = await Camera.chooseFromGallery({ quality: 90, allowMultipleSelection: false });
      if (gallery.results?.length > 0 && gallery.results[0].webPath) {
        await this.handlePhoto(gallery.results[0].webPath);
      }
    } catch (e) { console.log('Gallery error', e); }
  }
  async handlePhoto(webPath: string) {
    this.imagePreview = webPath;
    this.imageChanged = true; // User picked a NEW image
    this.cdr.detectChanges();
    const response = await fetch(webPath);
    this.selectedBlob = await response.blob();
  }
  removeImage(event: Event) {
    event.stopPropagation();
    this.imagePreview = null;
    this.selectedBlob = null;
    // imageChanged stays FALSE — user removed preview but we preserve DB image
    this.cdr.detectChanges();
  }
  // --- Submit ---
  updateProfile() {
    if (!this.animal.breed || !this.animal.type || !this.animal.sex || !this.animal.primaryColor) {
      this.presentToast('Please fill in all required fields');
      return;
    }
    const formData = new FormData();
    formData.append('animal_id', String(this.animalId));
    formData.append('breed', this.animal.breed);
    formData.append('type', this.animal.type);
    formData.append('sex', this.animal.sex);
    formData.append('primary_color', this.animal.primaryColor);
    formData.append('unique_characteristics', this.animal.uniqueCharacteristics);
    formData.append('image_changed', String(this.imageChanged));
    // Only attach a file if user explicitly chose a new one
    if (this.imageChanged && this.selectedBlob) {
      formData.append('image', this.selectedBlob, 'animal.jpg');
    }
    this.dataService.updateAnimal(formData).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.presentToast('Animal profile updated!');
          this.router.navigate(['/animal']);
        } else {
          this.presentToast(res.message || 'Update failed');
        }
      },
      error: (err) => {
        console.error(err);
        this.presentToast('Could not connect to server');
      }
    });
  }
  async presentToast(message: string) {
    const toast = await this.toastController.create({ message, duration: 2000, position: 'top' });
    toast.present();
  }
  cancel() {
    this.router.navigate(['/animal']);
  }
}
