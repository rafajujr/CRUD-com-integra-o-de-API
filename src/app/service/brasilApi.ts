import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Estados, Municipios } from "../pages/interfaces/brasilApi";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})

export class BrasilApi {

  baseUrl: string = 'https://brasilapi.com.br/api/ibge';
  constructor(private http: HttpClient) {}

  recuperarUf() : Observable<Estados[]> {
    return this.http.get<Estados[]>(this.baseUrl + '/uf/v1');
  }

  recuperarCidade(uf: string) : Observable<Municipios[]> {
    return this.http.get<Municipios[]>(this.baseUrl + '/municipios/v1/' + uf);
  }
}