import { Injectable } from '@angular/core';
import { Cliente } from '../pages/interfaces/cliente';
import { v4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  static REPO_CLIENTES = "_CLIENTES";

  constructor() {}
  // metodo salvar um novo cliente no localstorage
  salvar(cliente: Cliente) {
    cliente.id = v4();
    const clientes = this.obterStorage();
    clientes.push(cliente);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
  }

  atualizar(cliente: Cliente) {
    const clientes = this.obterStorage();
    const newcliente = clientes.find(c => c.id === cliente.id);
    if (newcliente) {
      Object.assign(newcliente, cliente);
      localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
      //console.log(newcliente);

    }
    //console.log(cliente.id);
  }

  remover(cliente: Cliente) {
    //console.log(cliente.id);
    const clientes = this.obterStorage();
    const newclientes = clientes.filter(c => c.id !== cliente.id);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(newclientes));
  }


  // Metodo de obter os clientes salvos no localstorage
  obterStorage(): Cliente[] {
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);
    if (repositorioClientes) {
      const clientes: Cliente[] = JSON.parse(repositorioClientes);
      return clientes;
    }
    const clientes: Cliente[] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
    return clientes;
  }

  // Metodo pesquisar cliente slavo pelo nome
  pesquisarPorNome(nome: string): Cliente[] {

    const clientes = this.obterStorage();

    if(!nome) {
      return clientes;
    } else {
      return clientes.filter(cliente => cliente.nome?.toLowerCase().includes(nome.toLowerCase()));
    }


  }

}
