import { Component } from '@angular/core';
import { CarritoService } from '../../services/carrito.service';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent {

  nombre = '';
  direccion = '';
  tipoPedido = 'Domicilio';
  formaPago = '';
  comentario = '';
  pedidoEnviado = false;
  //telefono = '';
  //carrito: any;

  constructor(public carrito: CarritoService) { }

  formularioValido(): boolean {
    return (
      this.nombre.trim() !== '' &&
      this.direccion.trim() !== '' &&
      this.formaPago !== '' &&
      this.carrito.obtenerCarrito().length > 0
    );
  }

  enviarPedido() {
    this.carrito.enviarWhatsApp(
      this.nombre,
      this.tipoPedido,
      this.direccion,
      this.formaPago,
      this.comentario
    );

    this.carrito.vaciarCarrito();
    this.pedidoEnviado = true;

    // limpiar formulario
    this.nombre = '';
    this.direccion = '';
    this.formaPago = '';
    this.comentario = '';
  }

  aceptarConfirmacion() {
    this.pedidoEnviado = false;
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
