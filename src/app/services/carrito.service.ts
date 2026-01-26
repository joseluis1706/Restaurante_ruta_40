import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
/*   agregar(arg0: { cantidad: number; id: number; nombre: string; precio: number; seleccionado: boolean; }) {
    throw new Error('Method not implemented.');
  } */


  agregar(producto: any) {
    const existe = this.carrito.find(p => p.id === producto.id);

    if (existe) {
      existe.cantidad += producto.cantidad;
    } else {
      this.carrito.push(producto);
    }

    this.guardar();
  }

  private carrito: Producto[] = [];

  constructor() {
    this.carrito = JSON.parse(localStorage.getItem('carrito') || '[]');
  }

  obtenerCarrito() {
    return this.carrito;
  }

  /* agregarProducto(producto: Producto) {
    const item = this.carrito.find(p => p.id === producto.id);

    if (item) {
      item.cantidad!++;
    } else {
      this.carrito.push({ ...producto, cantidad: 1 });
    }

    this.guardar();
  } */

  eliminarProducto(id: number) {
    this.carrito = this.carrito.filter(p => p.id !== id);
    this.guardar();
  }

  total() {
    return this.carrito.reduce((sum, p) => sum + p.precio * (p.cantidad || 1), 0);
  }

  cantidadTotal() {
    return this.carrito.reduce(
      (total, p) => total + (p.cantidad || 0),
      0
    );
  }

  limpiar() {
    this.carrito = [];
    this.guardar();
  }

  private guardar() {
    localStorage.setItem('carrito', JSON.stringify(this.carrito));
  }

  agregarConCantidad(producto: any, cantidad: number) {
    const item = this.carrito.find(p => p.id === producto.id);

    if (item) {
      item.cantidad! += cantidad;
    } else {
      this.carrito.push({ ...producto, cantidad });
    }

    this.guardar();
  }

  enviarWhatsApp(
    nombre: string,
    tipo: string,
    direccion: string,
    formaPago: string,
    comentario: string
  ) {
    let mensaje = `🛒 *Pedido - Asadero La Ruta 40*%0A%0A`;

    mensaje += `👤 Cliente: ${nombre}%0A`;
    mensaje += `📦 Tipo: ${tipo}%0A`;
    mensaje += `📍 Dirección: ${direccion}%0A`;
    mensaje += `💳 Pago: ${formaPago}%0A%0A`;

    this.carrito.forEach(p => {
      mensaje += `🍗 ${this.capitalizarTitulo(p.nombre) } x${p.cantidad} - $${p.precio * p.cantidad!}%0A`;
    });

    mensaje += `%0A💰 Total: $${this.total()}%0A`;

    if (comentario.trim() !== '') {
      mensaje += `%0A📝 Comentarios: ${comentario}`;
    }

    window.open(
      `https://wa.me/573167585349?text=${mensaje}`,
      '_blank'
    );
  }

  incrementarCantidad(id: number) {
    const producto = this.carrito.find(p => p.id === id);
    if (producto) {
      producto.cantidad!++;
      this.guardar();
    }
  }

  disminuirCantidad(id: number) {
    const producto = this.carrito.find(p => p.id === id);
    if (producto && producto.cantidad! > 1) {
      producto.cantidad!--;
      this.guardar();
    }
  }

  vaciarCarrito() {
    this.carrito = [];
    localStorage.removeItem('carrito');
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

}
