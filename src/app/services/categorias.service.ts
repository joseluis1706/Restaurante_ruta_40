import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CategoriasService {

  private key = 'categorias_asadero';

  constructor() {
    if (!localStorage.getItem(this.key)) {
      this.save(['destacados', 'picadas', 'hamburguesas', 'carnes_asadas']);
    }
  }

  getAll(): string[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  add(nombre: string) {
    const categorias = this.getAll();
    if (!categorias.includes(nombre)) {
      categorias.push(nombre);
      this.save(categorias);
    }
  }

  remove(nombre: string) {
    const categorias = this.getAll().filter(c => c !== nombre);
    this.save(categorias);
  }

  private save(data: string[]) {
    localStorage.setItem(this.key, JSON.stringify(data));
  }
}
