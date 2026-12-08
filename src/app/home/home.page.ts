import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonInput, IonButton, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Data } from '../services/data'


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonInput, IonButton, FormsModule],
})
export class HomePage {
  showPassword = false;

  user = {
    username: '',
    password: ''
  }

  constructor(private router: Router, private dataService: Data, public toastController: ToastController) { }

  goToLogIn() {
    if (this.user.username == '' || this.user.password == '') {
      this.presentToast('Please fill in all fields');
      return;
    }
    // Call the login API
    this.dataService.loginUser(this.user).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          // Save user object to localStorage
          localStorage.setItem('user', JSON.stringify(res.user));
          this.presentToast(res.message);
          // Navigate to the animal page
          this.router.navigate(['/animal']);
        } else {
          // Displays "Username does not exist" or "Incorrect password"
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

  async goToRegister() {
    this.router.navigate(['/register']);
  }

}
