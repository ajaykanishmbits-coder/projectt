import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) {}

  /**
   * Makeup API returns a plain array of products.  We can optionally filter
   * (e.g. '?brand=maybelline'), but for now fetch everything.
   */
  getproducts() {
    return this.http.get('https://makeup-api.herokuapp.com/api/v1/products.json');
  }

  /**
   * Retrieves a single entry by id.
   */
  getsingleproduct(id: string) {
    return this.http.get(`https://makeup-api.herokuapp.com/api/v1/products/${id}.json`);
  }
  
}