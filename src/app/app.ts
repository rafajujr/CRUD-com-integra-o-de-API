import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, RouterLink, MatIconModule,  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  a: string = 'a';
  protected readonly title = signal('crud-cadastro-AngulaJS');

  ele() {
    console.log('a');
  }
}
