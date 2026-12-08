import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonInput, IonButton,
  IonRadio, IonRadioGroup, IonItem, IonTextarea, ToastController, ActionSheetController
} from '@ionic/angular';
import { Camera } from '@capacitor/camera';
import { Data } from '../services/data';

@Component({
  selector: 'app-add',
  templateUrl: './add.page.html',
  styleUrls: ['./add.page.scss'],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonLabel, IonInput, IonButton,
    IonRadio, IonRadioGroup, IonItem, IonTextarea
  ]
})
export class AddPage implements OnInit {
  animal = {
    breed: '',
    type: '',
    sex: '',
    primaryColor: '',
    uniqueCharacteristics: '',
    imagePath: ''
  };

  selectedBlob: Blob | null = null;
  imagePreview: string | null = null;

  constructor(
    private router: Router, 
    private dataService: Data, 
    public toastController: ToastController,
    private actionSheetController: ActionSheetController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
  }

  // 1. Opens ActionSheet to choose Camera or Gallery (modern Capacitor 8 way)
  async selectImage() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Select Image Source',
      buttons: [
        {
          text: 'Camera',
          handler: () => {
            this.takeCameraPhoto();
          }
        },
        {
          text: 'Gallery',
          handler: () => {
            this.pickGalleryPhoto();
          }
        },
        {
          text: 'Cancel',
          role: 'cancel'
        }
      ]
    });

    await actionSheet.present();
  }

  async takeCameraPhoto() {
    try {
      const photo = await Camera.takePhoto({ quality: 90 });
      if (photo.webPath) {
        await this.handlePhoto(photo.webPath);
      }
    } catch (error) {
      console.log('Camera cancelled or error', error);
    }
  }

  async pickGalleryPhoto() {
    try {
      const gallery = await Camera.chooseFromGallery({
        quality: 90,
        allowMultipleSelection: false
      });
      if (gallery.results && gallery.results.length > 0 && gallery.results[0].webPath) {
        await this.handlePhoto(gallery.results[0].webPath);
      }
    } catch (error) {
      console.log('Gallery cancelled or error', error);
    }
  }

  async handlePhoto(webPath: string) {
    this.imagePreview = webPath;
    this.cdr.detectChanges(); // Immediately forces Angular to render the preview
    const response = await fetch(webPath);
    this.selectedBlob = await response.blob();
  }

  removeImage(event: Event) {
    event.stopPropagation(); // Prevents clicking the underlying upload-image container
    this.imagePreview = null;
    this.selectedBlob = null;
    this.cdr.detectChanges();
  }
  // 2. Submit all fields + image as FormData
  addProfile() {
    if (!this.animal.breed || !this.animal.type || !this.animal.sex || !this.animal.primaryColor) {
      this.presentToast('Please fill in all required fields');
      return;
    }
    const formData = new FormData();
    formData.append('breed', this.animal.breed);
    formData.append('type', this.animal.type);
    formData.append('sex', this.animal.sex);
    formData.append('primary_color', this.animal.primaryColor);
    formData.append('unique_characteristics', this.animal.uniqueCharacteristics);
    if (this.selectedBlob) {
      formData.append('image', this.selectedBlob, 'animal.jpg');
    }
    this.dataService.addAnimal(formData).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.presentToast('Animal profile added!');
          this.router.navigate(['/animal']);
        } else {
          this.presentToast(res.message);
        }
      },
      error: (err) => {
        console.error(err);
        this.presentToast('Could not connect to server');
      }
    });
  }

  async presentToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top'

    });
    toast.present();
  }

  cancel() {
    this.router.navigate(['/animal']);
  }

}

