import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NpsRequest } from './models/nps-request';
import { NpsResult } from './models/nps-result';

@Injectable({
  providedIn: 'root'
})
export class NpsService {

  http = inject(HttpClient);

  private apiUrl = 'https://localhost:5001/api/nps';

  submit(data: NpsRequest) {
    return this.http.post(`${this.apiUrl}/submit`, data);
  }

  getAll() {
    return this.http.get<any[]>(`${this.apiUrl}/Nps/all`);
  }

  getResults() {
    return this.http.get<NpsResult>(`${this.apiUrl}/result`);
  }
}
