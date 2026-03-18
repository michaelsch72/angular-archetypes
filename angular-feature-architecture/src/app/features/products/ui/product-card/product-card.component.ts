import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
  standalone: true
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
}
