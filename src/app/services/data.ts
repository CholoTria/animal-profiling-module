import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class Data {
    api = 'http://192.168.1.53/finalRequirement_api/';

    constructor(private http: HttpClient) { }

    checkUsername(username: string): Observable<any> {
        return this.http.post(this.api + 'check_username.php', { username });
    }

    registerUser(user: any): Observable<any> {
        return this.http.post(this.api + 'register.php', user);
    }

    loginUser(credentials: any): Observable<any> {
        return this.http.post(this.api + 'login.php', credentials);
    }

    addAnimal(formData: FormData): Observable<any> {
        return this.http.post(this.api + 'add_animal.php', formData);
    }

    getAnimals(): Observable<any> {
        return this.http.get(this.api + 'get_animals.php');
    }

    getAnimal(animal_id: number): Observable<any> {
        return this.http.post(this.api + 'get_animal_by_id.php', { animal_id });
    }

    updateAnimal(formData: FormData): Observable<any> {
        return this.http.post(this.api + 'update_animal.php', formData);
    }

    deleteAnimal(animal_id: number): Observable<any> {
        return this.http.post(this.api + 'delete_animal.php', { animal_id });
    }
}
