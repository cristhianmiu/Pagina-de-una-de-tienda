import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  standalone:true,
  selector: 'app-contactos',
  imports: [ CommonModule, FormsModule],
  templateUrl: './contactos.html',
  styleUrl: './contactos.scss',
})
export class Contactos {
  form = {
name: '',
email: '',
message: ''
};


send() {
console.log('Formulario enviado:', this.form);
alert('Mensaje enviado correctamente');
}

}
