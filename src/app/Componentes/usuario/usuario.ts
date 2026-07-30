import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../models/usuario';
import { usuarioService } from '../../services/usuario';
import { ChangeDetectorRef } from '@angular/core';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

interface Rol {
  rolId: number,
  rolTipo: string
}

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule
],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css'
})
export class usuario implements OnInit {

  credenciales = {
    correo: '',
    contrasena: ''
  }

  usuario: Usuario[] = []

  newUsuario : Usuario = {
    usuId : 0,
    usuNombre: '',
    usuTelefono: '',
    usuCorreo: '',
    usuContrasena: '',
    usuDireccion: '',
    usuRolId: 2,
  }

  roles: Rol[] = [
    {rolId: 1, rolTipo:'Administrador'},
    {rolId: 2, rolTipo: 'Usuario'},
    {rolId: 3, rolTipo: 'Usuario Tienda'}
  ] 
  

  constructor(private usuarioService: usuarioService, private cd: ChangeDetectorRef) {}

  displayedColumns: string[] = ['nombre', 'telefono', 'correo','contrasena', 'direccion', 'rol', 'acciones'];

  isEditing = false;

  obtenerRol (id: number): string {
    const rol= this.roles.find(r => r.rolId === id);
    return rol? rol.rolTipo : 'Sin rol';
  }

  resetForm() {
    this.newUsuario = {
      usuId: 0,
      usuNombre:'',
      usuTelefono:'',
      usuCorreo:'',
      usuContrasena: '',
      usuDireccion: '',
      usuRolId: 2,
    }
    this.isEditing = false
    this.obtenerUsuarioTodos()
  }

  guardarUsuario() {
    if(this.isEditing) {
      this.usuarioService.actualizarUsuario(this.newUsuario)
      .subscribe(() => {
        this.resetForm();
      });
    } else {
      this.usuarioService.crearUsuario(this.newUsuario)
      .subscribe(() => {
        this.resetForm();
      });
    }
  }

  editarUsuario(usuario: Usuario) {
    this.newUsuario = {...usuario}
    this.isEditing = true
  }

  ngOnInit(): void {
    this.obtenerUsuarioTodos()
  }

  obtenerUsuarioTodos() {
    this.usuarioService.obtenerUsuarioTodos()
    .subscribe(data => {
      console.log ('Datos cargados en el componente', data)
      this.usuario = data
      this.cd.detectChanges()
    })
  }

  crearUsuario() {
    this.usuarioService.crearUsuario(this.newUsuario)
    .subscribe(() => {
      this.obtenerUsuarioTodos()
      this.newUsuario = {
        usuId:0,
        usuNombre: '',
        usuTelefono:'',
        usuCorreo: '',
        usuContrasena: '',
        usuDireccion: '',
        usuRolId: 2,
      }
    })
  }

  eliminarUsuario(id: number) {
    if (!id) {
      console.log("No se puede eliminar: el Id llegó como identificable o 0")
      return
    }
    this.usuarioService.eliminarUsuario(id)
    .subscribe(() => this.obtenerUsuarioTodos());
  }

  login() {
    if(!this.credenciales.correo || !this.credenciales.contrasena) {
      alert('Campos faltantes')
      return
    }

    this.usuarioService.login(this.credenciales)
    .subscribe ({next: (res) => {
      console.log ('Login exitoso', res);
      alert(`Bienvenido de nuevo, ${res.usuNombre}`);
    },
    error: (err) => {
      console.log('Error de acceso', err)
      alert ('Usuario o contraseña incorrectas')
    }
  })
  }
}
