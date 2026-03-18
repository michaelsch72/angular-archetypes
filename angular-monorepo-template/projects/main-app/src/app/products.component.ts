import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductCardComponent } from 'shared-ui';
import { SharedAuthService } from 'shared-auth';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCardComponent],
  template: `
    <div style="padding: 2rem;">
      <h1>Monorepo App</h1>
      <p>This app uses a library component from 'shared-ui' and a service from 'shared-auth'</p>
      
      @if (auth.userInfo(); as user) {
        <p>Welcome, {{ user.name }}!</p>
      } @else {
        <button (click)="auth.login('Platzi Admin')">Login via Shared Lib</button>
      }
      
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;">
        @for (p of products; track p.id) {
          <lib-product-card [title]="p.title" [price]="p.price" [image]="p.images[0]"></lib-product-card>
        }
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  private http = inject(HttpClient);
  public auth = inject(SharedAuthService);
  products: any[] = [];

  ngOnInit() {
    this.http.get<any[]>('https://api.escuelajs.co/api/v1/products?limit=3').subscribe(d => this.products = d);
  }
}
