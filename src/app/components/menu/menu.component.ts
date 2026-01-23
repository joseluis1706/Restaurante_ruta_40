import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {

  constructor(private carrito: CarritoService) { }

  destacados = [
    { id: 1, nombre: 'Picada Ranchera', precio: 37000, imagen: 'plato4.jpg' },
    { id: 2, nombre: 'Hamburguesa Especial', precio: 16000, imagen: 'plato2.jpg' },
    { id: 3, nombre: 'Chuzo Especial', precio: 17000, imagen: 'plato3.jpg' }
  ];

  carnes_asadas = [
    { id: 1, nombre: 'Carne asada', categoria: 'carnes_asadas', cantidad: 1, precio: 22000, seleccionado: false },
    { id: 2, nombre: 'pollo asado', categoria: 'carnes_asadas', cantidad: 1, precio: 47000, seleccionado: false }
  ];

  picadas = [
    { id: 1, nombre: 'Picada personal', categoria: 'picadas', cantidad: 1, precio: 22000, seleccionado: false },
    { id: 2, nombre: 'Picada familiar', categoria: 'picadas', cantidad: 1, precio: 47000, seleccionado: false }
  ];

  hamburguesas = [
    { id: 1, nombre: 'Hamburguesa carne', categoria: 'hamburguesas', cantidad: 1, precio: 13000, seleccionado: false },
    { id: 2, nombre: 'Hamburguesa mixta', categoria: 'hamburguesas', cantidad: 1, precio: 16000, seleccionado: false }
  ];




  /* productos = [
    {
      id: 1,
      nombre: 'Pollo Asado Entero',
      descripcion: 'Jugoso pollo asado a la parrilla',
      precio: 28000,
      imagen: 'plato4.jpg',
      cantidad: 1
    },
    {
      id: 2,
      nombre: 'Medio Pollo Asado',
      descripcion: 'Ideal para compartir',
      precio: 15000,
      imagen: 'plato2.jpg',
      cantidad: 1
    },
    {
      id: 3,
      nombre: 'Costillas BBQ',
      descripcion: 'Costillas bañadas en salsa BBQ',
      precio: 32000,
      imagen: 'plato3.jpg',
      cantidad: 1
    }
  ]; */



  /* agregar(p: any) {
    this.carrito.agregar({
      id: `${p.categoria}-${p.id}`,
    });
  } */


  agregarSeleccionados() {
    const seleccionados = [
      ...this.carnes_asadas,
      ...this.picadas,
      ...this.hamburguesas
    ].filter(p => p.seleccionado);

    seleccionados.forEach(p => {
      this.carrito.agregar({
        id: `${p.categoria}-${p.id}`,
        nombre: p.nombre,
        precio: p.precio,
        cantidad: p.cantidad
      });

      p.seleccionado = false;
      p.cantidad = 1;
    });
  }
}
