import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

export abstract class ProductRepository {
  abstract getProducts(limit: number, offset: number): Observable<Product[]>;
}
