import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { DocenteHeaderComponent } from './docente-header.component';

describe('DocenteHeaderComponent', () => {
  let component: DocenteHeaderComponent;
  let fixture: ComponentFixture<DocenteHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocenteHeaderComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocenteHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
