import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonText, IonLabel, IonButton, ActionSheetController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { Data } from '../services/data';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-delete',
  templateUrl: './delete.page.html',
  styleUrls: ['./delete.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonText, IonLabel, IonButton]
})
export class DeletePage implements OnInit {
  animalId: number = 0;
  animal = {
    breed: '',
    type: '',
    sex: '',
    primaryColor: '',
    uniqueCharacteristics: '',
  };
  imagePreview: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: Data,
    public toastController: ToastController,
    private actionSheetController: ActionSheetController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.animalId = Number(this.route.snapshot.paramMap.get('id'));
  }

  // Runs every time the page is navigated to (not just the first time)
  ionViewWillEnter() {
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
          this.imagePreview = this.dataService.api + 'uploads/' + a.image_path;

          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Failed to load animal:', err);
        this.presentToast('Could not load animal data');
      }
    });
  }

  async deleteProfile() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Delete Animal Profile',
      subHeader: 'This action cannot be undone.',
      buttons: [
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.dataService.deleteAnimal(this.animalId).subscribe({
              next: (res: any) => {
                if (res.status === 'success') {
                  this.presentToast('Animal deleted successfully.');
                  this.router.navigate(['/animal']);
                } else {
                  this.presentToast('Delete failed: ' + res.message);
                }
              },
              error: (err) => {
                console.error('Delete error:', err);
                this.presentToast('Could not delete animal.');
              }
            });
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

  async presentToast(message: string) {
    const toast = await this.toastController.create({ message, duration: 2000, position: 'top' });
    toast.present();
  }
  cancel() {
    this.router.navigate(['/animal']);
  }

}
