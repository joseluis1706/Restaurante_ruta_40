import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductosService {

  private API = 'http://localhost:3000/productos';

  constructor(private http: HttpClient) { }

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.API);
  }

  guardarProductos(productos: Producto[]): Observable<any> {
    return this.http.post(this.API, productos);
  }
}
