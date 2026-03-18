import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../data-access/product.service';
import { Product } from '../models/product';
import { ProductCardComponent } from '../ui/product-card/product-card.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css']
})
export class ProductsListComponent implements OnInit {
  private productService = inject(ProductService);
  products: Product[] = [];

  ngOnInit(): void {
    this.productService.getProducts(6).subscribe(data => this.products = data);
  }
}
