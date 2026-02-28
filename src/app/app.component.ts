import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArCondicionadoService } from './services/ar-condicionado.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  temperatura = 25;
  pessoas = 0;
  resultado: any;

  constructor(private service: ArCondicionadoService) {}

  calcular() {
    console.log('Botão clicado'); 
    
    this.service.calcular(this.temperatura, this.pessoas)
      .subscribe(res => {
        this.resultado = res;
      });
  }
}

