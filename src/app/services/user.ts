import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersSubject = new BehaviorSubject<User[]>([
    {
      name: 'Shalini',
      email: 'shalini@gmail.com',
      role: 'Admin'
    },
    {
      name: 'Rahul',
      email: 'rahul@gmail.com',
      role: 'Editor'
    }
  ]);

  users$ = this.usersSubject.asObservable();

  addUser(user: User) {
    const currentUsers = this.usersSubject.value;
    this.usersSubject.next([...currentUsers, user]);
  }
}