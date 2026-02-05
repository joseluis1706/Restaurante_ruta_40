import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CarritoService } from '../../services/carrito.service';
import { ApiProductosService } from '../../services/api-productos.service';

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
  productos: Producto[] = [];
  loading = false;

  constructor(
    private carrito: CarritoService,
    private apiProductos: ApiProductosService
  ) { }

  // ==============================
  // INIT
  // ==============================
  ngOnInit(): void {
    this.cargarDesdeApi();
  }

  // ==============================
  // CARGA PRINCIPAL
  // ==============================
  cargarDesdeApi(): void {
    this.loading = true;

    this.apiProductos.getProductos().subscribe({

      next: (data: Producto[]) => {
        this.productos = data || [];
        this.loading = false;
        // cache respaldo
        localStorage.setItem('productos_cache', JSON.stringify(this.productos));
        this.procesarProductos();
        this.loading = false;
      },

      error: () => {
        // fallback local
        const cache = localStorage.getItem('productos_cache');
        if (cache) {
          this.productos = JSON.parse(cache);
          this.procesarProductos();
          this.loading = false;
        }
      }

    });
  }

  // ==============================
  // PROCESAR PRODUCTOS
  // ==============================
  procesarProductos(): void {

    this.productosPorCategoria = {};

    const activos = this.productos.filter(p => p.active);

    activos.forEach(p => {

      if (!this.productosPorCategoria[p.categoria]) {
        this.productosPorCategoria[p.categoria] = [];
      }

      this.productosPorCategoria[p.categoria].push({
        ...p,
        cantidad: p.cantidad || 1,
        seleccionado: false
      });

    });

    this.categorias = Object.keys(this.productosPorCategoria)
      .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
  }

  // ==============================
  // CARRITO
  // ==============================
  agregarDestacado(p: Producto): void {
    this.carrito.agregar({
      id: `${p.categoria}-${p.id}`,
      nombre: p.nombre,
      precio: p.precio,
      cantidad: p.cantidad || 1
    });
  }

  agregarSeleccionados(): void {

    Object.values(this.productosPorCategoria).forEach(lista => {
      lista.forEach(p => {

        if (p.seleccionado) {
          this.carrito.agregar({
            id: `${p.categoria}-${p.id}`,
            nombre: p.nombre,
            precio: p.precio,
            cantidad: p.cantidad || 1
          });

          // reset visual
          p.seleccionado = false;
          p.cantidad = 1;
        }

      });
    });

  }

  haySeleccionados(): boolean {
    return Object.values(this.productosPorCategoria)
      .some(lista => lista.some(p => p.seleccionado));
  }

  // ==============================
  // UI HELPERS
  // ==============================
  capitalizarTitulo(texto: string): string {

    const ignorar = ['de', 'y', 'la', 'el', 'los', 'las', 'en', 'con', 'para'];

    return texto
      .toLowerCase()
      .split(' ')
      .map((palabra, index) => {
        if (index !== 0 && ignorar.includes(palabra)) {
          return palabra;
        }
        return palabra.charAt(0).toUpperCase() + palabra.slice(1);
      })
      .join(' ');
  }

  iconosCategoria: any = {
    picadas: '🥓',
    hamburguesas: '🍔',
    salchipapas: '🍟',
    bebidas: '🥤',
    adicionales: '🔥',
    chuzos_desgranados: '🍢',
    carnes_asadas: '🥩',
    perros_calientes: '🌭',
    mazorca_desgranada: '🌽',
    sándwich: '🥪',
  };

}
