export interface Pedido {
    id: number;
    fecha: string;
    total: number;
    items: {
        nombre: string;
        cantidad: number;
        precio: number;
        categoria: string;
    }[];
}
