import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  RouterOutlet,
  Router,
  ActivatedRoute,
  provideRouter,
} from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';
import { routes } from './app.routes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  providers: [],
  template: `
    <router-outlet name='selector1'></router-outlet>
    <router-outlet name='selector2'></router-outlet>
    <button (click)="call1()">Select 1</button>
    <button (click)="call2()">Select 2</button>
  `,
})
export class App {
  name = 'Angular';
  router = inject(Router);
  route = inject(ActivatedRoute);

  call1() {
    this.router.navigate([{ outlets: { selector1: ['a'] } }]);
  }

  call2() {}
}

bootstrapApplication(App, {
  providers: [provideRouter(routes)],
});
