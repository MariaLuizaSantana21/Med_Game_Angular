import { inject, Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { QuizService } from '../../services/quiz';
import { Pergunta } from '../../models/pergunta.model';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormField, FormsModule],
  selector: 'app-nova-pergunta',
  styleUrl: './nova-pergunta.css',
  templateUrl: './nova-pergunta.html',
})
export class NovaPergunta {
  quiz = inject(QuizService);



  

  novaPergunta = signal({
    id: 0, 
    pergunta: '', 
    alternativaA: '', 
    alternativaB: '',
    alternativaC: '',
    alternativaD: '',
    resposta: 0, 
    explicacao: '' 
  });
  meuForm = form(this.novaPergunta);

  salvarPergunta(){
    const dadosDigitados = this.novaPergunta();

    const perguntaCadastrada: Pergunta ={
      id: dadosDigitados.id,
      pergunta: dadosDigitados.pergunta,
      alternativas: [
        dadosDigitados.alternativaA,
        dadosDigitados.alternativaB,
        dadosDigitados.alternativaC,
        dadosDigitados.alternativaD
      ],
      resposta: dadosDigitados.resposta,
      explicacao: dadosDigitados.explicacao
    }

    this.quiz.adcionarPergunta(perguntaCadastrada);
  }


}
