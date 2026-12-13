import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { environment } from '../../../environments/environment';
import { TranslatePipe } from '../../pipes/translate.pipe';

const EMAIL_PATTERN = '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, TranslatePipe],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.css'
})
export class ContactoComponent implements OnInit {
  contactForm!: FormGroup;

  constructor(private formBuilder: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.contactForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
      message: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(300)]]
    });
  }

  submitForm(): void {
    if (this.contactForm.invalid) return;

    Swal.fire({
      title: 'Enviando...',
      text: 'Por favor espera mientras se envía el mensaje.',
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });

    this.http.post(`${environment.backendUrl}/send-email`, { templateParams: this.contactForm.value }).subscribe({
      next: () => {
        // Solo se vacía el formulario si el mensaje se ha enviado
        this.contactForm.reset();
        Swal.fire({
          title: '¡Mensaje enviado!',
          text: 'Tu mensaje ha sido enviado con éxito.',
          icon: 'success',
          showConfirmButton: false,
          timer: 1500
        });
      },
      error: () => {
        Swal.fire({
          title: '¡Error!',
          text: 'Hubo un problema al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.',
          icon: 'error',
          showConfirmButton: false,
          timer: 2000
        });
      }
    });
  }
}
