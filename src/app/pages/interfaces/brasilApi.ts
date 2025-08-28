export interface Estados {
  id: number;
  sigla: string;
  nome: string;
  regiao: {
    id: number;
    sigla: string;
    nome: string;
  }
}

export interface Municipios {
  nome: string;
  codigo_ibge: string;
}