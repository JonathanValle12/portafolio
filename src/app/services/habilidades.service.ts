import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Habilidad } from '../models/habilidad';
import habilidades from '../../assets/data/habilidades.json';

@Injectable({
  providedIn: 'root'
})
export class HabilidadesService {
  getHabilidades(): Observable<Habilidad[]> {
    return of(habilidades as Habilidad[]);
  }
}
