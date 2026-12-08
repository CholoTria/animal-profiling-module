import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular';
import { Router } from '@angular/router';
import { Data } from '../services/data';

@Component({
  selector: 'app-animal',
  templateUrl: './animal.page.html',
  styleUrls: ['./animal.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton]
})
export class AnimalPage implements OnInit {
  username: string = '';

  animals: any[] = [];

  constructor(private router: Router, private cdr: ChangeDetectorRef, public dataService: Data) { }

  ngOnInit() {
    this.loadAnimals();
    this.loadUser();
  }

  ionViewWillEnter() {
    this.loadAnimals();
    this.loadUser();
  }

  loadUser() {
    // Retrieve user from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.username = user.username;
    } else {
      // If no user is logged in, redirect to login
      this.router.navigate(['/home']);
    }
  }

  loadAnimals() {
    this.dataService.getAnimals().subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.animals = res.data;
          this.cdr.detectChanges(); // Ensures immediate rendering
        }
      },
      error: (err) => {
        console.error('Error fetching animals:', err);
      }
    });
  }

  logOut() {
    // Clear stored session and go back to login
    localStorage.removeItem('user');
    this.router.navigate(['/home']);
  }

  addAnimal() {
    this.router.navigate(['/add']);
  }

  editAnimal(animal_id: number) {
    this.router.navigate(['/edit', animal_id]);
  }

  deleteAnimal(animal_id: number) {
    this.router.navigate(['/delete', animal_id]);
  }

}
