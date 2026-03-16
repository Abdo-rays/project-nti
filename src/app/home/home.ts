import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Product, ProductsService } from '../services/meals.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  private productsService = inject(ProductsService);

  featuredProducts$: Observable<Product[]> = this.productsService.getProducts(3);

  ngOnInit() {
    // No extra work required - featuredProducts$ handles fetching.
  }
}
