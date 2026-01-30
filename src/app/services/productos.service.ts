import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductosService {

  private storageKey = 'productos_asadero';
  private jsonUrl = 'assets/data/productos.json';

  constructor(private http: HttpClient) { }

  // MÉTODO PRINCIPAL (MENU + ADMIN)
  obtenerProductos(): Observable<Producto[]> {

    const local = localStorage.getItem(this.storageKey);

    // 1️⃣ Si existe en localStorage (ADMIN)
    if (local && JSON.parse(local).length > 0) {
      return of(JSON.parse(local));
    }

    // 2️⃣ Fallback JSON (otros navegadores)
    return this.http.get<Producto[]>(this.jsonUrl);
  }

  // 🔹 Guardar lista
  private save(productos: Producto[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(productos));
  }

  // 🔹 Obtener local directo (ADMIN)
  getProductos(): Producto[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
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

  // 🔹 Solo activos por categoría (MENU)
  getActivosPorCategoria(cat: Producto['categoria'], productos: Producto[]) {
    return productos.filter(p => p.active && p.categoria === cat);
  }
}
