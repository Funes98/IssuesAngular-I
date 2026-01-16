import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Issue } from '../interface/issue';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {


  //url de la api
  private url = 'http://localhost:3000/api/issues';


  //buscador
  private searchSource = new Subject<string>();
  search$ = this.searchSource.asObservable();

  //refresca lista
  private refreshIssuesSource = new Subject<void>();
  refreshIssues$ = this.refreshIssuesSource.asObservable();

  constructor(private httpClient: HttpClient) {}

  //buscador
  setSearch(term: string) {
    this.searchSource.next(term);
  }

  //refresca
  notifyRefresh() {
    this.refreshIssuesSource.next();
  }

  //revisar lo de issue[]
  getIssues(): Observable<{total:number ; issues:Issue[]}>{
    return this.httpClient.get<{total:number ; issues:Issue[]}>(this.url);
  }

  //obtener una incidencia
  getIssueId(id:string): Observable<Issue>{
    return this.httpClient.get<Issue>(`${this.url}/${id}`);
  }


  //eliminar una incidencia
  deleteIssue(id:string): Observable<Issue>{
    return this.httpClient.delete<Issue>(`${this.url}/${id}`);
  }

  //crear issue
  createIssue(issue: Issue) {
    return this.httpClient.post(`${this.url}`, issue);
  }

  //editar issue
  updateIssue(id: string, issue: Issue) {
    return this.httpClient.put(`${this.url}/${id}`, issue);
  } 



}
