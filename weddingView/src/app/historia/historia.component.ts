import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-historia',
  templateUrl: './historia.component.html',
  styleUrls: ['./historia.component.css']
})
export class HistoriaComponent implements OnInit, OnDestroy {
  
  // Lista das tuas 4 fotos
  imagens = [
    'assets/foto1.JPG',
    'assets/foto2.jpeg',
    'assets/foto3.jpeg',
    'assets/foto4.jpeg'
  ];

  indiceAtivo = 0;
  intervalo: any;

  ngOnInit() {
    this.iniciarCarrossel();
  }

  iniciarCarrossel() {
    this.intervalo = setInterval(() => {
      this.proximaFoto();
    }, 4000); // Muda a cada 4 segundos
  }

  proximaFoto() {
    this.indiceAtivo = (this.indiceAtivo + 1) % this.imagens.length;
  }

  ngOnDestroy() {
    // Limpar o timer quando sair da página para não gastar memória
    if (this.intervalo) {
      clearInterval(this.intervalo);
    }
  }
}