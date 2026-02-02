import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.prod';


@Injectable({ providedIn: 'root' })
export class ProductosService {

  //private API = 'http://localhost:3000/productos';

  private api = `${environment.apiUrl}/productos`;


  constructor(private http: HttpClient) { }

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.api);
  }

  guardarProductos(productos: Producto[]): Observable<any> {
    return this.http.post(this.api, productos);
  }
}
