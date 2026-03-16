import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable, switchMap, of } from 'rxjs';
import { Product, ProductsService } from '../services/meals.service';
import { CartService } from '../cart';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetailComponent {
  product$: Observable<Product | undefined>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productsService: ProductsService,
    private cartService: CartService
  ) {
    this.product$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = params.get('id');
        return id ? this.productsService.getProduct(id) : of(undefined);
      })
    );
  }

  addToCart(product: Product | undefined) {
    if (!product) {
      return;
    }

    this.cartService.addToCart(product);
    alert('Product added to cart!');
  }

  goBack() {
    this.router.navigate(['/products']);
  }
}
