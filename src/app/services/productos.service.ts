import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({ providedIn: 'root' })
export class ProductosService {

  private storageKey = 'productos_asadero';

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      this.seedProductos();
    }
  }

  // 🔹 Obtener todos
  getProductos(): Producto[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  // 🔹 Guardar lista
  private save(productos: Producto[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(productos));
  }

  // 🔹 Agregar
  agregar(producto: Producto) {
    const productos = this.getProductos();
    productos.push(producto);
    this.save(productos);
  }

  // 🔹 Actualizar
  actualizar(producto: Producto) {
    const productos = this.getProductos().map(p =>
      p.id === producto.id ? producto : p
    );
    this.save(productos);
  }

  // 🔹 Eliminar (soft delete)
  eliminar(id: number) {
    const productos = this.getProductos().map(p =>
      p.id === id ? { ...p, active: false } : p
    );
    this.save(productos);
  }

  // 🔹 Solo activos
  getActivosPorCategoria(cat: Producto['categoria']) {
    return this.getProductos().filter(p => p.active && p.categoria === cat);
  }

  // 🔹 Datos iniciales
  private seedProductos() {
    const iniciales: Producto[] = [
      {
        id: Date.now(),
        nombre: 'Picada Ranchera',
        categoria: 'destacados',
        precio: 37000,
        imagen: 'picada.jpg',
        seleccionado: false,
        cantidad: 1,
        active: true
      }
    ];

    this.save(iniciales);
  }
}
