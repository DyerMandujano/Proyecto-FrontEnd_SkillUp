/**
 * Archivo fuente TypeScript: app/services/export-excel.service.ts
 * Implementa la lógica y tipado del módulo export excel service en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Injectable } from '@angular/core';
import { saveAs } from 'file-saver';

/**
 * Servicio Angular encargado de gestionar la comunicación y lógica de Export Excel Service.
 * @module SkillUpFrontend
 */
@Injectable({
  providedIn: 'root'
})
export class ExportExcelService {

  /**
   * Export as excel file.
   * @param json parámetro de entrada (json).
   * @param excelFileName parámetro de entrada (excel file name).
   * @returns resultado de tipo {@code Promise<void>}.
   */
  async exportAsExcelFile(json: Record<string, any>[], excelFileName: string): Promise<void> {
    const excelModule: any = await import('exceljs');
    const Workbook = excelModule.Workbook || excelModule.default?.Workbook;
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('data');

    if (Array.isArray(json) && json.length > 0) {
      const headers = Object.keys(json[0]);
      worksheet.addRow(headers);
      for (const item of json) {
        worksheet.addRow(headers.map((key) => item?.[key] ?? ''));
      }
    }

    const excelBuffer = await workbook.xlsx.writeBuffer();
    this.saveExcelFile(excelBuffer, excelFileName);
  }

  /**
   * Save excel file.
   * @param buffer parámetro de entrada (buffer).
   * @param fileName parámetro de entrada (file name).
   */
  private saveExcelFile(buffer: BlobPart, fileName: string): void {
    const data: Blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    saveAs(data, `${fileName}.xlsx`);
  }
}
