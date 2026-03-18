import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { ProductRepository } from '../repositories/product.repository';

@Injectable({
  providedIn: 'root'
})
export class GetProductsUseCase {
  private repository = inject(ProductRepository);

  execute(limit: number = 10, offset: number = 0): Observable<Product[]> {
    return this.repository.getProducts(limit, offset);
  }
}
