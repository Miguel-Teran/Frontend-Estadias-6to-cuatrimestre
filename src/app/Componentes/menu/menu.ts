import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router"
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatToolbar } from "@angular/material/toolbar";

@Component({
  selector: 'app-menu',
  imports: [
    MatCardModule,
    MatIconModule,
    CommonModule,
    // RouterLink,
    MatToolbar
],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements OnInit{
  usunombre: string = ''
  idrol: number = 0

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.usunombre = localStorage.getItem('nombre') || 'usuario'

    const rol = localStorage.getItem('rol')
    this.idrol = rol ? parseInt(rol) : 0
  }

  navegar (ruta: string) {
    this.router.navigate([ruta])
  }

  logout() {
    localStorage.clear()
    this.router.navigate(['/Login'])
  }
}
