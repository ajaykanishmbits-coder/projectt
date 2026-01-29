import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-product',
  imports: [CommonModule, RouterModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  products:any[]=[];
  selectedProduct: any = null;
  constructor(private apiservice:Apiservice) {}
  ngOnInit(){
    this.apiservice.getproducts().subscribe((result:any)=>{
      console.log(result);
      this.products=result;
    })
  }

  viewDetails(product: any) {
    this.selectedProduct = product;
  }

  closeModal() {
    this.selectedProduct = null;
  }

  getStars(rate: number): any[] {
    return new Array(Math.floor(rate));
  }
}