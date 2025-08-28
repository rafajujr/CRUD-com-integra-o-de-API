import {  Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { Cliente } from '../interfaces/cliente';
import { ClienteService } from '../../service/clienteService';
import { Router, ActivatedRoute } from '@angular/router';
import { Dialog } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Estados, Municipios } from '../interfaces/brasilApi';
import { BrasilApi } from '../../service/brasilApi';






@Component({
  selector: 'app-cadastro',
  imports: [
      MatCardModule,
      Dialog,
      ButtonModule,
      InputTextModule,
      FormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatIconModule,
      MatButtonModule,
      NgxMaskDirective,
      MatSelectModule
    ],
    providers: [
      provideNgxMask(),
    ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss'
})


export class Cadastro {

  visible: boolean = false;
  cliente: Cliente = new Cliente();
  atualizando: boolean = false;
  snack: MatSnackBar = new MatSnackBar();
  estados: Estados[] = [];
  municipios: Municipios[] = [];

  constructor(
    private service: ClienteService,
    private router: ActivatedRoute,
    private route: Router,
    private brasilApi: BrasilApi,
  ) {}

  ngOnInit() {
    this.router.queryParams.subscribe(params => {
      const id = params['id'];
      if(id) {
        this.cliente = this.service.obterStorage().find(cliente => cliente.id === id) || new Cliente();
        if(this.cliente.id) {
          this.atualizando = true;
          //console.log('tem', this.atualizando)
        }
      } else {
        this.cliente = new Cliente();
        this.atualizando = false;
        //console.log('não tem', this.atualizando)
      }

    })
    this.buscaEstados()

  }

  salvar() {
    if(!this.atualizando) {
      this.service.salvar(this.cliente);
      this.cliente = new Cliente();
      this.mensagemSnack('Salvo com sucesso');
      this.route.navigate(['/consulta']);
    } else {
      this.service.atualizar(this.cliente);
      this.mensagemSnack('Atualizado com sucesso');
      this.route.navigate(['/consulta']);
    }
  }

  remover() {
    this.service.remover(this.cliente);
    this.visible = false;
    this.route.navigate(['/consulta']);
  }

  showDialog() {
    this.visible = true;
  }

  mensagemSnack(mensagem: string) {
    this.snack.open(mensagem, 'Fechar', { duration: 3000, });
  }

  buscaEstados() {
      //observable subscriber
      this.brasilApi.recuperarUf().subscribe({
        next: listaEstados => this.estados = listaEstados,
        error: erro => console.log(erro),
      })
     //console.log('passou por aqui')
  }

  carregarMunicipios(event: MatSelectChange) {
    const uf = event;
    let estado = uf.toString();
   // console.log(uf);
     this.brasilApi.recuperarCidade(estado).subscribe({
       next: listaMunicipios => this.municipios = listaMunicipios,
       error: erro => console.log(erro),
     })
  }




}



