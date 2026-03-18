import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../domain/models/product.model';
import { GetProductsUseCase } from '../../domain/usecases/get-products.usecase';

@Component({
  selector: 'app-products-clean',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private getProductsUseCase = inject(GetProductsUseCase);

  products: Product[] = [];
  loading = true;

  ngOnInit(): void {
    this.getProductsUseCase.execute(8).subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
