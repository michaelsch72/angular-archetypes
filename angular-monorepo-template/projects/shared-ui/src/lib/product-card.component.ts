import { Component, Input } from '@angular/core';

@Component({
  selector: 'lib-product-card',
  standalone: true,
  template: `
    <div class="lib-card">
      <img [src]="image" [alt]="title">
      <h3>{{ title }}</h3>
      <p>{{ price }} $</p>
    </div>
  `,
  styles: [`
    .lib-card {
      border: 2px solid #3b82f6;
      border-radius: 12px;
      padding: 1rem;
      background: #f8fafc;
    }
    img { width: 100%; border-radius: 8px; }
  `]
})
export class ProductCardComponent {
  @Input() title!: string;
  @Input() price!: number;
  @Input() image!: string;
}
