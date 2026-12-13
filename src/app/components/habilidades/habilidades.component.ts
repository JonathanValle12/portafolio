import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabilidadesService } from '../../services/habilidades.service';
import { Habilidad } from '../../models/habilidad';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-habilidades',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './habilidades.component.html',
  styleUrl: './habilidades.component.css'
})
export class HabilidadesComponent implements OnInit {
  habilidades: Habilidad[] = [];

  constructor(private habilidadesService: HabilidadesService) {}

  ngOnInit(): void {
    this.habilidadesService.getHabilidades().subscribe((habilidades) => {
      this.habilidades = habilidades;
    });
  }
}
