import { Injectable } from '@angular/core';
import { Producto } from '../interface/producto';
import { Empleados } from '../interface/empleados';
import { Provedores } from '../interface/provedores';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Northwind {
  
private apiurl = 'http://localhost:3030/api';

  constructor(private http: HttpClient) { }

  getProductos(): Observable<Producto[]> {
    
    return this.http.get<Producto[]>(`${this.apiurl}/products`);
  }

  getProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiurl}/products/${id}`);
  }
  delProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiurl}/products/${id}`);
  }
  editProducto(producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiurl}/products/${producto.id}`, producto);
  }

  getEmpleados(): Observable<Empleados[]> {
    return this.http.get<Empleados[]>(`${this.apiurl}/employees`);
  }
  getEmpleado(id: number): Observable<Empleados> {
    return this.http.get<Empleados>(`${this.apiurl}/employees/${id}`);
  }

  getProvedores(): Observable<Provedores[]> {
    return this.http.get<Provedores[]>(`${this.apiurl}/suppliers`);
  }
  getProvedor(id: number): Observable<Provedores> {
    return this.http.get<Provedores>(`${this.apiurl}/suppliers/${id}`);
  }


}
