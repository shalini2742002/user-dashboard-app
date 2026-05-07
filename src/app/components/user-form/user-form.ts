import { CommonModule } from '@angular/common';

import {
  Component,
  EventEmitter,
  Output
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
  standalone: true,
})
export class UserForm {

  @Output()
  userAdded = new EventEmitter<any>();

  userForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.userForm = this.fb.group({

      name: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      role: ['', Validators.required]
    });
  }

  submit() {

    if (this.userForm.valid) {

      this.userAdded.emit(this.userForm.value);

      this.userForm.reset();
    }
  }
}