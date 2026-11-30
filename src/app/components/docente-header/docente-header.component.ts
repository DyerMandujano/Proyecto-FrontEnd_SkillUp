import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DocenteSessionService } from '../../services/docente-session.service';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';

@Component({
  selector: 'app-docente-header',
  standalone: true,
  imports: [CommonModule, RouterLink, BrandLogoComponent],
  templateUrl: './docente-header.component.html',
  styleUrl: './docente-header.component.css'
})
export class DocenteHeaderComponent implements OnInit {

  nombreDelDocente: string = '';

  constructor(private docenteSessionService: DocenteSessionService) {}

  ngOnInit(): void {
    this.nombreDelDocente = this.docenteSessionService.getNombreDocente() || '';
  }
}
