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
  productos: Producto[] = [];


  constructor(
    private carrito: CarritoService,
    private productosService: ProductosService,
    private categoriasService: CategoriasService
  ) { }

  
  ngOnInit(): void {
    this.productosService.obtenerProductos().subscribe(productos => {
      this.categorias = [...new Set(productos.map(p => p.categoria))]
        .sort((a, b) => a.localeCompare(b, 'es'));

      this.productosPorCategoria = {};

      this.categorias.forEach(cat => {
        this.productosPorCategoria[cat] =
          this.productosService.getActivosPorCategoria(cat as any, productos)
            .map(p => ({
              ...p,
              cantidad: p.cantidad || 1,
              seleccionado: false
            }));
      });
    });
  }


  cargarProductos() {

    const productosLocal = localStorage.getItem('productos');

    // PRIORIDAD 1 → LOCALSTORAGE (ADMIN)
    if (productosLocal) {

      this.productos = JSON.parse(productosLocal);

      this.procesarProductos();
      return;

    }
  }

  procesarProductos() {

    this.productosPorCategoria = {};

    // Solo activos
    const productosActivos = this.productos.filter(p => p.active);

    productosActivos.forEach(p => {

      if (!this.productosPorCategoria[p.categoria]) {
        this.productosPorCategoria[p.categoria] = [];
      }

      this.productosPorCategoria[p.categoria].push({
        ...p,
        cantidad: p.cantidad || 1,
        seleccionado: false
      });

    });

    // Generar categorías automáticamente
    this.categorias = Object.keys(this.productosPorCategoria)
      .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));

  }

  // Agregar destacados (sin checkbox)
  agregarDestacado(p: Producto): void {
    this.carrito.agregar({
      id: `${p.categoria}-${p.id}`,
      nombre: p.nombre,
      precio: p.precio,
      cantidad: p.cantidad || 1
    });
  }

  // Agregar seleccionados (checkbox)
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

  haySeleccionados(): boolean {
    return Object.values(this.productosPorCategoria)
      .some(lista => lista.some(p => p.seleccionado));
  }

}
