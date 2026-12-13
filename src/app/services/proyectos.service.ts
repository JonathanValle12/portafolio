import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Proyecto } from '../models/proyecto';
import proyectos from '../../assets/data/proyectos.json';

@Injectable({
  providedIn: 'root'
})
export class ProyectosService {
  getProyectos(): Observable<Proyecto[]> {
    return of(proyectos as Proyecto[]);
  }
}
