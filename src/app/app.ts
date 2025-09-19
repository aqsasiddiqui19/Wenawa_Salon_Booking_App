import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Footer } from './component/footer/footer';
import { Navbar } from './component/navbar/navbar';
import { Home } from "./component/home/home";

@Component({
  selector: 'app-root',
    standalone: true,

  imports: [CommonModule, RouterModule, Navbar, Footer, Home], 
  templateUrl: './app.html'

})
export class App {

}
