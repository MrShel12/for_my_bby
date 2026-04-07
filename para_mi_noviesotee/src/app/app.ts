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
      text: "OLIIIS AMORCITO,HOY CUMPLIMOS 4 MESES WOOOOH QUE FELIZZZ Q SOOY",
      image: "https://i.pinimg.com/736x/62/a3/62/62a362194b176579050761c2da74a2e5.jpg",
      open: false,
      rotate: "-10deg"
    },
    {
      title: "Perdón",
      text: "perdón por todo lo malo de este mes, se que no soy perfecto y al contrario, tengo demasiados defectos pero aún así intento mejorar por ti si? enserió lo intento.",
      image: "https://i.pinimg.com/736x/2b/f2/5c/2bf25c880f27aa0bffcbacb85798f133.jpg",
      open: false,
      rotate: "8deg"
    },
    {
      title: "jeje",
      text: "sabes? Gracias por todo este bien que has hecho en mi, se que no soy bueno expresandolo pero solamente.. te amo mucho si? demasiado diria yo.. solo.. gracias por todo lo que haces por mi",
      open: false,
      rotate: "-5deg"
    },
    {
      title: "peroo..",
      text: "no me gusto el resultado de esto así que.. https://canva.link/ki3eluixjl5nprl ",
      image: "https://via.placeholder.com/300",
      open: false,
      
    }
  ];

  toggle(i: number) {
    this.cards[i].open = !this.cards[i].open;
  }
}