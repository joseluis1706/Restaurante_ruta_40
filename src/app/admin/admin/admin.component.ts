import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Producto } from '../../models/producto';
import { ProductosService } from '../../services/productos.service';
import { CategoriasService } from '../../services/categorias.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {

  productos: Producto[] = [];
  categorias: string[] = [];
  nuevaCategoria = '';
  nuevo: Producto = this.getProductoVacio();
  loading = false

  constructor(
    private productosService: ProductosService,
    private categoriasService: CategoriasService,
    private authService: AuthService,
    private router: Router
  ) { }

  // =============================
  // INIT
  // =============================
  ngOnInit(): void {
    this.cargarProductos();
    this.categorias = this.categoriasService.getAll();
  }

  // =============================
  // AUTH
  // =============================
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // =============================
  // PRODUCTOS
  // =============================
  cargarProductos() {
    this.loading = true;
    this.productosService.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.ordenarPorCategoria();
        this.loading = false;
      },
      error: (err) => {
        console.error('ERROR CARGANDO PRODUCTOS', err);
        this.loading = false;
      }
    });
  }


  agregarProducto() {
    this.nuevo.id = Date.now();
    this.productos.push({ ...this.nuevo });
    this.reset();
  }

  editar(p: Producto) {
    this.nuevo = { ...p };
  }

  actualizar() {
    const index = this.productos.findIndex(p => p.id === this.nuevo.id);
    if (index === -1) return;

    this.productos[index] = { ...this.nuevo };

    this.productosService.guardarProductos(this.productos).subscribe(() => {
      alert('Producto actualizado ✅');
      this.cargarProductos();
      this.reset();
    });
  }


  /* eliminar(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  } */

  /* desactivar(p: Producto) {
    p.active = false;

    this.productosService.guardarProductos(this.productos).subscribe(() => {
      alert('Producto desactivado ✅');
    });
  } */

  desactivar(p: Producto) {
    const index = this.productos.findIndex(prod => prod.id === p.id);
    if (index === -1) return;

    this.productos[index].active = false;

    this.productosService.guardarProductos(this.productos).subscribe(() => {
      alert('Producto desactivado ✅');
      this.cargarProductos();
    });
  }


  activar(p: Producto) {
    p.active = true;

    this.productosService.guardarProductos(this.productos).subscribe(() => {
      alert('Producto activado ✅');
    });
  }



  // 🔑 GUARDA TODO EL JSON
  guardarCambios() {
    this.nuevo.id = Date.now();
    this.productos.push({ ...this.nuevo });
    this.productosService.guardarProductos(this.productos)
      .subscribe({
        next: () => alert('Productos guardados correctamente ✅'),
        error: err => console.error('ERROR AL GUARDAR', err)
      });
  }

  reset() {
    this.nuevo = this.getProductoVacio();
  }

  getProductoVacio(): Producto {
    return {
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

  // =============================
  // CATEGORÍAS
  // =============================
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

  // =============================
  // UTILIDADES
  // =============================
  ordenarPorCategoria() {
    this.productos.sort((a, b) =>
      a.categoria.localeCompare(b.categoria, 'es', { sensitivity: 'base' })
    );
  }

  capitalizarTitulo(texto: string): string {
    const ignorar = ['de', 'y', 'la', 'el', 'los', 'las', 'en', 'con', 'para'];

    return texto
      .toLowerCase()
      .split(' ')
      .map((palabra, index) =>
        index !== 0 && ignorar.includes(palabra)
          ? palabra
          : palabra.charAt(0).toUpperCase() + palabra.slice(1)
      )
      .join(' ');
  }
}
