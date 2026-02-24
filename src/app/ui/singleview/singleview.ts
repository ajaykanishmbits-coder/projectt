import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-singleview',
  imports: [CommonModule],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview implements OnInit {
  singleproduct:any;
  constructor(private route:ActivatedRoute,private apiservice: Apiservice) {}
  ngOnInit() {
    // parameter mapping; route parameter named 'id' now for clarity
    const productid = this.route.snapshot.paramMap.get('id') ||
                      this.route.snapshot.paramMap.get('titleid');
    if (productid) {
      this.apiservice.getsingleproduct(productid).subscribe((data:any) => {
        this.singleproduct = data;
      });
    }
  }

  getStars(rate: number): any[] {
    return new Array(Math.floor(rate || 0));
  }

}
