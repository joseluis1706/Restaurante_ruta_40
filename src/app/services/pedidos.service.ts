import { Injectable } from '@angular/core';
import { Pedido } from '../models/pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidosService {

    private key = 'historial_pedidos';

    obtener(): Pedido[] {
        return JSON.parse(localStorage.getItem(this.key) || '[]');
    }

    guardar(pedido: Pedido) {
        const pedidos = this.obtener();
        pedidos.push(pedido);
        localStorage.setItem(this.key, JSON.stringify(pedidos));
    }

    limpiar() {
        localStorage.removeItem(this.key);
    }
}
