import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { LeccionComponent } from './leccion.component';

describe('LeccionComponent', () => {
  let component: LeccionComponent;
  let fixture: ComponentFixture<LeccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeccionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
