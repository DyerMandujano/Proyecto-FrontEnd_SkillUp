import { Injectable } from '@angular/core';
import { saveAs } from 'file-saver';

@Injectable({
  providedIn: 'root'
})
export class ExportExcelService {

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

  private saveExcelFile(buffer: BlobPart, fileName: string): void {
    const data: Blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    saveAs(data, `${fileName}.xlsx`);
  }
}
