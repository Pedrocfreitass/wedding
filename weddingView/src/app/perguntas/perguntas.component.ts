import { Component } from '@angular/core';

@Component({
  selector: 'app-perguntas',
  templateUrl: './perguntas.component.html',
  styleUrls: ['./perguntas.component.css']
})
export class PerguntasComponent {
  openIndex: number | null = 0;

  listaPerguntas = [
    {
      pergunta: 'Há estacionamento na igreja?',
      resposta: '<strong>Pois claro que não!!!</strong> Dentro da igreja de Santa Clara não existe lugares de estacionamento.. Lamentamos que não haja lá dentro lugar para estacionar o carro.. Contudo nas imediações da igreja e nas ruas à volta existem uns bons lugares. Se no final da cerimónia o carro não estiver lá liguem para a polícia.'
    },
    {
      pergunta: 'O que devo vestir?',
      resposta: 'Pelo menos devem vestir roupa interior! O resto estão convidados para irem como se sentirem mais confortáveis!'
    },
    {
      pergunta: 'A que horas acaba a ramboia?',
      resposta: 'Festa vai até onde der. A única coisa que nos pretendemos é que o pai da noiva e o pai do noivo não fiquem pendurados numa árvore'
    },
    {
      pergunta: 'Fotos/Vídeos onde posso ir ver?',
      resposta: 'Como tudo na vida existe um custo assoaciado a qualquer coisa.. Não pensem que vão ter de pagar algo para, pois os nossos pais já chiparam eheh. Se estas a ler isto no dia do casamento vai existir aqui um botão para adiconarem as vossas fotos e vídeos e depois também podem ver as dos outros convidados. Fotos do fotografo um dia mais tarde iremos facultar o link a todos'
    }
  ];

  togglePergunta(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }
}