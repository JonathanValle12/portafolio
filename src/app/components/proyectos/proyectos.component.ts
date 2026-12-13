import { Component, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProyectosService } from '../../services/proyectos.service';
import { Proyecto } from '../../models/proyecto';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-proyectos',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './proyectos.component.html',
  styleUrl: './proyectos.component.css'
})
export class ProyectosComponent implements OnInit {
  proyectos: Proyecto[] = [];
  expandido = false;
  readonly visiblesInicio = 6;

  constructor(private proyectosService: ProyectosService, private host: ElementRef<HTMLElement>) {}

  get proyectosVisibles(): Proyecto[] {
    return this.expandido ? this.proyectos : this.proyectos.slice(0, this.visiblesInicio);
  }

  get hayMas(): boolean {
    return this.proyectos.length > this.visiblesInicio;
  }

  toggleProyectos(): void {
    this.expandido = !this.expandido;
    // Al ocultarlos, vuelve al inicio de la sección para no quedarse abajo
    if (!this.expandido) {
      this.host.nativeElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  ngOnInit(): void {
    this.proyectosService.getProyectos().subscribe((proyectos) => {
      this.proyectos = proyectos;
    });
  }
}
