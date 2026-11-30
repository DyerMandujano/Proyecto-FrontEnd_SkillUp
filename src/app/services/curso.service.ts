/**
 * Archivo fuente TypeScript: app/services/curso.service.ts
 * Implementa la lógica y tipado del módulo curso service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Curso } from '../models/curso.model';
import { DocenteC } from '../models/docenteC.model';
import { CursoNoMatricula } from '../models/CursoNoMatricula';
import { environment } from '../../environments/environment';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Curso Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class CursoService {
  private apiUrl = `${environment.apiUrl}/docentes`;
  private apiUrl2 = `${environment.apiUrl}/cursos/docente`;
  private apiUrl3 = `${environment.apiUrl}/cursos`;
  private apiUrl4 = `${environment.apiUrl}/cursos/no-matricula`;

  /**
   * Inicializa la instancia inyectando las dependencias requeridas por Angular.
   * @param http dependencia inyectada (http).
   */
  constructor(private http: HttpClient) {}
 
  /**
   * Lista cursos.
   * @returns resultado de tipo {@code Observable<Curso[]>}.
   */
  listarCursos(): Observable<Curso[]> {
    return this.http.get<Curso[]>(this.apiUrl3);
  }

  /**
   * Lista cursos sin matriculapor estu.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<CursoNoMatricula[]>}.
   */
  listarCursosSinMatriculaporEstu(id: number): Observable<CursoNoMatricula[]> {
    return this.http.get<CursoNoMatricula[]>(`${this.apiUrl4}/${id}`);
  }

  /**
   * Lista docentes.
   * @returns resultado de tipo {@code Observable<DocenteC[]>}.
   */
  listarDocentes(): Observable<DocenteC[]> {
    return this.http.get<DocenteC[]>(this.apiUrl);
  }

  /**
   * Lista cursos por docente.
   * @param idDocente parámetro de entrada (id docente).
   * @returns resultado de tipo {@code Observable<Curso[]>}.
   */
  listarCursosPorDocente(idDocente: number): Observable<Curso[]> {
    return this.http.get<Curso[]>(`${this.apiUrl2}/${idDocente}`);
  }

  /**
   * Obtiene curso por id.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<Curso>}.
   */
  obtenerCursoPorId(id: number): Observable<Curso> {
    return this.http.get<Curso>(`${this.apiUrl3}/${id}`);
  }

  /**
   * Insertar curso.
   * @param curso parámetro de entrada (curso).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  insertarCurso(curso: Curso): Observable<string> {
    return this.http.post(this.apiUrl3, curso, { responseType: 'text' });
  }

  /**
   * Actualiza curso.
   * @param id parámetro de entrada (id).
   * @param curso parámetro de entrada (curso).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  actualizarCurso(id: number, curso: Curso): Observable<string> {
    return this.http.put(`${this.apiUrl3}/${id}`, curso, { responseType: 'text' });
  }

  /**
   * Elimina curso.
   * @param id parámetro de entrada (id).
   * @returns resultado de tipo {@code Observable<string>}.
   */
  eliminarCurso(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl3}/${id}`, { responseType: 'text' });
  }

  subirImagen(file: File): Observable<{ fileName: string; url: string }> {
    const formData = new FormData();
    formData.append('archivo', file);
    return this.http.post<{ fileName: string; url: string }>(`${this.apiUrl3}/upload`, formData);
  }

  /**
   * Obtiene url imagen.
   * @param imagen parámetro de entrada (imagen).
   * @returns resultado de tipo {@code string}.
   */
  obtenerUrlImagen(imagen: string | null | undefined): string {
    if (!imagen || !imagen.trim()) {
      return '/img/curso/curso.png';
    }
    const img = imagen.trim();
    if (img.startsWith('http://') || img.startsWith('https://')) {
      return img;
    }
    if (img.startsWith('/img/')) {
      return img;
    }
    if (img.startsWith('img/')) {
      return '/' + img;
    }

    const imagenesEstaticas = [
      'alb.jpg', 'albaneria.jpg', 'albaneria2.jpg', 'bannerestudiante.jpg',
      'carpbasica.jpg', 'carpbasica2.jpg', 'carpinteria.jpg', 'curso.png',
      'elec.jpg', 'electricidad.jpg', 'electricidad2.jpg', 'electricidaddome.jpg',
      'encerado.jpg', 'gasfiteria.jpg', 'herreria.jpg', 'mantautos.jpg',
      'mantautos2.jpg', 'pint.jpg', 'reptuberias.jpg', 'reptuberias2.jpg',
      'servicio-de-albanileria.jpg', 'sold.jpg', 'updcurso.jpg'
    ];

    if (imagenesEstaticas.includes(img.toLowerCase())) {
      return '/img/curso/' + img;
    }

    const backendBaseUrl = environment.apiUrl.replace(/\/api\/?$/, '');
    if (img.startsWith('/uploads/')) {
      return backendBaseUrl + img;
    }
    if (img.startsWith('uploads/')) {
      return backendBaseUrl + '/' + img;
    }

    return backendBaseUrl + '/uploads/' + img;
  }

  /**
   * Manejar error imagen.
   * @param event parámetro de entrada (event).
   */
  manejarErrorImagen(event: Event): void {
    const imgElement = event.target as HTMLImageElement;
    if (!imgElement) return;

    if (imgElement.src.includes('/uploads/')) {
      const filename = imgElement.src.substring(imgElement.src.lastIndexOf('/') + 1);
      imgElement.src = '/img/curso/' + filename;
    } else if (!imgElement.src.includes('/img/curso/curso.png')) {
      imgElement.src = '/img/curso/curso.png';
    }
  }
}
