import {Component, Input} from '@angular/core';
import {NgIf} from "@angular/common";
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'form-error',
    imports: [
        NgIf
    ],
  templateUrl: './form-error.component.html',
  styleUrl: './form-error.component.css'
})
export class FormErrorComponent {
  @Input() form!: FormGroup;
  @Input() fieldName!: string;
  @Input() errorMessages: { [key: string]: string } = {};

  get errorMessage(): string {
    const control = this.form.get(this.fieldName);
    if (control?.errors) {
      const firstError = Object.keys(control.errors)[0];
      return this.errorMessages[firstError] || 'Invalid field.';
    }
    return '';
  }
}
