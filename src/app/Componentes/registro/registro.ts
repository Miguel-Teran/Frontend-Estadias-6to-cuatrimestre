import { routes } from '../../app.routes';
import { Component } from '@angular/core';
import { usuarioService } from '../../services/usuario';
import { Router, RouterLink} from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-registro',
  imports: [
    RouterLink,
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  newUsuario = {
    nombre: '',
    telefono: '',
    direccion: '',
    correo:'',
    contrasena:'',
    rolId:2
  }

  constructor(private usuarioService: usuarioService, private router: Router, private snackBar: MatSnackBar){}

  onRegistrar() {
    if(!this.newUsuario.nombre || !this.newUsuario.correo || !this.newUsuario.contrasena) {
      this.snackBar.open('Por favor llenar todos los campos obligatorios', 'cerrar', {duration: 3000});
      return;
    }

    this.usuarioService.registrarUsuario(this.newUsuario)
    .subscribe ({next: (res: any) => {
      if (res === 1) {
        this.snackBar.open('¡Bienvenido a Vission! cuenta creada.', 'cerrar', {duration: 3000});
        this.router.navigate(['/login']);
      }
      else {
        this.snackBar.open('Este Correo ya está registrado.', 'Cerrar', {duration: 3000})
      }
    },error: (err) => {
      console.log('Error en servidor: ', err);
      this.snackBar.open('Error al conectar con la API', 'Cerrar', {duration: 3000});
    }
  });
  }
}
