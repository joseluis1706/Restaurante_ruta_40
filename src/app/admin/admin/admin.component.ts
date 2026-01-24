import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriasService } from '../../services/categorias.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})

export class AdminComponent {


logout() {
throw new Error('Method not implemented.');
}

  productos: Producto[] = [];
  categorias: string[] = [];
  nuevaCategoria = '';

  nuevo: Producto = {
    id: 0,
    nombre: '',
    descripcion: '',
    categoria: 'picadas',
    precio: 0,
    imagen: '',
    cantidad: 1,
    seleccionado: false,
    active: true
  };

  constructor(private productosService: ProductosService, private categoriasService: CategoriasService) { }

  ngOnInit() {
    this.cargar();
    this.categorias = this.categoriasService.getAll();
  }

  cargar() {
    this.productos = this.productosService.getProductos();
  }

  guardar() {
    this.nuevo.id = Date.now(); // ID único
    this.productosService.agregar(this.nuevo);
    this.cargar();
    this.reset();
  }

  editar(p: Producto) {
    this.nuevo = { ...p };
  }

  actualizar() {
    this.productosService.actualizar(this.nuevo);
    this.cargar();
    this.reset();
  }

  eliminar(id: number) {
    this.productosService.eliminar(id);
    this.cargar();
  }

  reset() {
    this.nuevo = {
      id: 0,
      nombre: '',
      descripcion: '',
      categoria: 'picadas',
      precio: 0,
      imagen: '',
      cantidad: 1,
      seleccionado: false,
      active: true
    };
  }

  agregarCategoria() {
    if (!this.nuevaCategoria.trim()) return;

    const limpia = this.nuevaCategoria
      .toLowerCase()
      .replace(/\s+/g, '_');

    this.categoriasService.add(limpia);
    this.categorias = this.categoriasService.getAll();
    this.nuevaCategoria = '';
  }

  eliminarCategoria(cat: string) {
    this.categoriasService.remove(cat);
    this.categorias = this.categoriasService.getAll();
  }

}
