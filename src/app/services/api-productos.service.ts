import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';
import { environment } from '../../environments/environment.prod';

@Injectable({
    providedIn: 'root'
})
export class ApiProductosService {

   // private api = 'http://localhost:3000/productos';
     private api = `${environment.apiUrl}/productos`;

   // private api = 'https://asaderoruta40.com/api/productos';

    constructor(private http: HttpClient) { }

    getProductos(): Observable<Producto[]> {
        return this.http.get<Producto[]>(this.api);
    }

    saveProductos(productos: Producto[]) {
        return this.http.post(this.api, productos);
    }
}
