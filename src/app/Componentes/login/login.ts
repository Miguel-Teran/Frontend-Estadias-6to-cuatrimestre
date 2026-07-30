import { Router, RouterLink } from '@angular/router';
import { Component } from '@angular/core';
import { usuarioService } from '../../services/usuario';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    RouterLink,
    MatIcon
],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  credenciales = {
    usuCorreo: '',
    usuPassword:''
  }

  constructor (private router: Router, private usuarioService: usuarioService){}

  onLogin() {
    console.log ('Intentando login con: ', this.credenciales);
    this.usuarioService.login(this.credenciales as any).subscribe({
      next: (res: any) => {
        console.log('Respueta completa del servidor' , res)
        if (res && res.id) {
          
          localStorage.setItem('id', res.id.toString());
          localStorage.setItem('nombre', res.nombre.toString());
          localStorage.setItem('rol', res.rol.toString());

          console.log('Login exitoso para: ', res.nombre);
          this.router.navigate(['/menu']);
        } 
        else 
        {
          console.error('Login exitoso pero sin Id de usuario en la respuesta');
        }
      },
      error: (err) => {
        console.log('Detalle del error de red/servidor: ', err);
        alert('Usuario o contraseña incorrecta');
      }
    })
  }

  registro(){
    this.router.navigate(['/registro']);
  }
}