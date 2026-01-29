import { Routes } from '@angular/router';
import { Product } from './ui/product/product';
import { Singleview } from './ui/singleview/singleview';
import { Carousel } from './ui/carousel/carousel';

export const routes: Routes = [
  { path: '', component: Carousel },
  { path: 'products', component: Product },
  { path: 'singleview/:titleid', component: Singleview }
];