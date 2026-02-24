import { Routes } from '@angular/router';
import { Product } from './ui/product/product';
import { Singleview } from './ui/singleview/singleview';
import { Carousel } from './ui/carousel/carousel';
import { About } from './ui/about/about';
import { Contact } from './ui/contact/contact';

export const routes: Routes = [
  { path: '', component: Carousel },
  { path: 'products', component: Product },
  // use `id` parameter so it matches the new API and component logic
  { path: 'singleview/:id', component: Singleview },
  { path: 'about', component: About },
  { path: 'contact', component: Contact }
];