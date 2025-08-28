import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ClienteService } from '../../service/clienteService';
import { Cliente } from '../interfaces/cliente';
import { CommonModule } from '@angular/common';
import {MatTableModule} from '@angular/material/table';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import {  provideNgxMask } from 'ngx-mask';


@Component({
  selector: 'app-consulta',
  imports: [
    MatCardModule,
    MatTableModule,
    ButtonModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    CommonModule,

  ],
  providers: [provideNgxMask(),],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss'
})
export class Consulta{

  clientes: Cliente[] = [];
  colunasTable: string[] = ['id', 'nome', 'email', 'dataNascimento', 'cpf'];
  nomeBusca: string = '';

  constructor(private service: ClienteService, private router: Router) {}

  todos() {
    this.clientes = this.service.obterStorage();
    return this.clientes;
  }

  pesquisar() {
    //console.log(this.nomeBusca);
    this.clientes = this.service.pesquisarPorNome(this.nomeBusca)
    //console.log(this.clientes);
  }

  editar(id: string) {
    if(!id) {
      return;
    }
    this.router.navigate(['/cadastro'], { queryParams: { id } });
    //console.log(id)
  }



   ngOnInit() {
     this.clientes = this.service.obterStorage();
     //console.log(this.clientes);
   }

}
