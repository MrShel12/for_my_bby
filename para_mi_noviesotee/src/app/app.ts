import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  cards = [
    {
      title: "(disculpa el fondo) presiona aquí jsj",
      text: "Aquí va tu mensaje bonito ❤️",
      image: "assets/foto1.jpg",
      open: false,
      rotate: "-10deg"
    },
    {
      title: "NEVER",
      text: "Otro mensaje especial 💌",
      image: "https://via.placeholder.com/300",
      open: false,
      rotate: "8deg"
    },
    {
      title: "SEE IT",
      text: "Recuerdos juntos 🫶",
      image: "https://via.placeholder.com/300",
      open: false,
      rotate: "-5deg"
    },
    {
      title: "COMING",
      text: "Sorpresa final 💥",
      image: "https://via.placeholder.com/300",
      open: false,
      rotate: "12deg"
    }
  ];

  toggle(i: number) {
    this.cards[i].open = !this.cards[i].open;
  }
}