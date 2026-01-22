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

  productos = [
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
  ];

  constructor(private carrito: CarritoService) { }

  agregar(p: any) {
    this.carrito.agregarConCantidad(p, p.cantidad);
    p.cantidad = 1; // reset
  }
}
