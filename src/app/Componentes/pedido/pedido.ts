import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule} from "@angular/common";
import { pedido } from '../../models/pedido';
import { pedidoService } from '../../services/pedido';
import { FormsModule } from '@angular/forms';

import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-pedido',
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatToolbarModule,
    MatTooltipModule,
    MatExpansionModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido implements OnInit {

  pedido: pedido[] = []

  newpedido: pedido = {
    pedId: 0,
    pedUsuId: 0,
    pedDetalle: 0,
    pedEstado: 0
  }
  usunombre: string = ''
  nombrediseno: string = ''
  archivodiseno: File | null = null
  previewUrl : string | ArrayBuffer | null = null

  constructor(private pedidoService: pedidoService, private cd:ChangeDetectorRef) {}

  isEditing = false;

  reserForm() {
    this.newpedido = {
      pedId: 0,
      pedUsuId: 0,
      pedDetalle: 0,
      pedEstado: 0
    }
    this.isEditing = false;
    this.pedidoObtenerTodos();
  }

  guardarPedido(){
    if(this.isEditing) {
      this.pedidoService.pedidoActualizar(this.newpedido)
      .subscribe(() => {
        this.reserForm();
      });
    }
  }

  editarPedido(pedido: pedido) {
    this.newpedido = {...pedido}
    this.isEditing = true;
  }

  ngOnInit(): void {
    this.pedidoObtenerTodos();
  }

  pedidoObtenerTodos(){
    this.pedidoService.pedidoObtenerTodos()
    .subscribe(data => {
      console.log ('Datos cargados en el componente', data)
      this.pedido = data;
      this.cd.detectChanges();
    }
    )
  }

  pedidoCrear() {
    this.pedidoService.pedidoCrear(this.newpedido)
    .subscribe (() => {
      this.pedidoObtenerTodos()
      this.newpedido = {
        pedId: 0,
        pedUsuId: 0,
        pedDetalle: 0,
        pedEstado: 0
      }
    })
  }

  pedidoEliminar(id: number) {
    if (!id) {
      console.log ("No se pudo eliminar: el Id llegó como identificable o 0")
      return
    }
    this.pedidoService.pedidoEliminar(id)
    .subscribe(() => this.pedidoObtenerTodos())
  }

  onDisenoSeleccionado(event: Event): void {
    const input = event.target as HTMLInputElement
    if (input.files && input.files[0]) {
      const file = input.files[0]
      this.archivodiseno = file
      this.nombrediseno = file.name

      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = () => {
          this.previewUrl = reader.result
        }
        reader.readAsDataURL(file)
      }
      else {
        this.previewUrl = null
      }
    }
  }

  quitarDiseno(): void {
    this.archivodiseno = null
    this.nombrediseno = ''
    this.previewUrl = null
  }
}
