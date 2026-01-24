export interface Producto {
    id: number;
    nombre: string;
    descripcion?: string;
    //categoria: 'carnes_asadas' | 'picadas' | 'hamburguesas' | 'destacados';
    categoria: string;
    precio: number;
    imagen: string;
    cantidad: number;
    seleccionado: boolean;
    active: boolean;
}
