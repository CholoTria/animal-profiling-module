import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonLabel, IonInput, IonButton, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Data } from '../services/data';


@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonLabel, IonInput, IonButton]
})
export class RegisterPage implements OnInit {
  showPassword = false;

  user = {
    username: '',
    password: ''
  }

  rawPassword = '';
  confirmPassword = '';

  constructor(private router: Router, public toastController: ToastController, private dataService: Data) { }

  ngOnInit() {
  }

  ionViewWillLeave() {
    this.user.username = '';
    this.rawPassword = '';
    this.confirmPassword = '';
  }

  register() {
    if (this.user.username == '' || this.rawPassword == '' || this.confirmPassword == '') {
      this.presentToast('Please fill in all fields');
      return;
    }
    if (this.rawPassword != this.confirmPassword) {
      this.presentToast('Passwords do not match');
      return;
    }
    // 1. Check if username is taken in the database
    this.dataService.checkUsername(this.user.username).subscribe({
      next: (res: any) => {
        if (res.exists) {
          this.presentToast('Username is already taken');
        } else {
          // 2. Set the password
          this.user.password = this.rawPassword;
          // 3. Call the API to insert the user
          this.dataService.registerUser(this.user).subscribe({
            next: (registerRes: any) => {
              if (registerRes.status === 'success') {
                this.presentToast('Registration successful!');
                this.goToLogin();
              } else {
                this.presentToast(registerRes.message || 'Registration failed');
              }
            },
            error: (err) => {
              console.error(err);
              this.presentToast('Failed to connect to register API');
            }
          });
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

  goToLogin() {
    this.router.navigate(['/home']);
  }

}
