export interface Producto {
    id: number;
    nombre: string;
    descripcion?: string;
    categoria: 'carnes_asadas' | 'picadas' | 'hamburguesas' | 'destacados';
    precio: number;
    imagen: string;
    cantidad?: number;
    seleccionado: boolean;
}
