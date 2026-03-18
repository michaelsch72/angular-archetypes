import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly baseUrl = 'https://api.escuelajs.co/api/v1';
  private http = inject(HttpClient);

  getProducts(limit: number = 10, offset: number = 0): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products?offset=${offset}&limit=${limit}`);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }
}
