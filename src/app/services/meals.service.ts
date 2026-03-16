import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  thumbnail: string;
  image: string;
  // Add other properties as needed
}

interface DummyJsonProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
}

interface DummyJsonResponse {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private apiUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  getProducts(limit?: number): Observable<Product[]> {
    const url = limit ? `${this.apiUrl}?limit=${limit}` : this.apiUrl;
    return this.http.get<{ products: DummyJsonProduct[] }>(url).pipe(
      map((res) =>
        res.products.map((p) => ({
          id: p.id.toString(),
          name: p.title,
          description: p.description,
          price: p.price,
          thumbnail: p.thumbnail,
          image: p.thumbnail,
        }))
      )
    );
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<DummyJsonProduct>(`${this.apiUrl}/${id}`).pipe(
      map((p) => ({
        id: p.id.toString(),
        name: p.title,
        description: p.description,
        price: p.price,
        thumbnail: p.thumbnail,
        image: p.thumbnail,
      }))
    );
  }
}