import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CarritoService } from '../../services/carrito.service';
import { ProductosService } from '../../services/productos.service';
import { CategoriasService } from '../../services/categorias.service';

import { Producto } from '../../models/producto';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  categorias: string[] = [];
  productosPorCategoria: { [key: string]: Producto[] } = {};

  constructor(
    private carrito: CarritoService,
    private productosService: ProductosService,
    private categoriasService: CategoriasService
  ) { }

  ngOnInit(): void {
    this.cargarMenu();
  }

  // 🔹 Cargar categorías y productos
  cargarMenu(): void {
    this.categorias = this.categoriasService.getAll();
    this.productosPorCategoria = {};

    this.categorias.forEach(cat => {
      this.productosPorCategoria[cat] =
        this.productosService.getActivosPorCategoria(cat).map(p => ({
          ...p,
          cantidad: p.cantidad || 1,
          seleccionado: false
        }));
    });
  }

  // ⭐ Agregar destacados (sin checkbox)
  agregarDestacado(p: Producto): void {
    this.carrito.agregar({
      id: `${p.categoria}-${p.id}`,
      nombre: p.nombre,
      precio: p.precio,
      cantidad: p.cantidad || 1
    });
  }

  // 🛒 Agregar seleccionados (checkbox)
  agregarSeleccionados(): void {
    const seleccionados: Producto[] = [];

    Object.values(this.productosPorCategoria).forEach(lista => {
      lista.forEach(p => {
        if (p.seleccionado) {
          seleccionados.push(p);
        }
      });
    });

    seleccionados.forEach(p => {
      this.carrito.agregar({
        id: `${p.categoria}-${p.id}`,
        nombre: p.nombre,
        precio: p.precio,
        cantidad: p.cantidad || 1
      });

      // reset visual
      p.seleccionado = false;
      p.cantidad = 1;
    });
  }

}
