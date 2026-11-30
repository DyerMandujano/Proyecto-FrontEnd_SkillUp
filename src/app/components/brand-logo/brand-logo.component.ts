/**
 * Archivo fuente TypeScript: app/components/brand-logo/brand-logo.component.ts
 * Implementa la lógica y tipado del módulo brand logo component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, Input } from '@angular/core';

/**
 * Componente Angular responsable de la vista e interacción de Brand Logo Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-brand-logo',
  standalone: true,
  template: `
    <span class="sk-brand-logo-wrap" [style.height.px]="height">
      <img
        src="/img/logo-skillup.png"
        alt="SkillUp"
        class="sk-brand-logo-icon"
        [style.height.px]="iconHeight"
      />
      <span class="sk-logo-wordmark" [style.fontSize.px]="fontSize">
        Skill<span class="sk-logo-up">Up</span>
      </span>
    </span>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }

    .sk-brand-logo-wrap {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      user-select: none;
    }

    .sk-brand-logo-icon {
      width: auto;
      object-fit: contain;
      display: block;
      flex-shrink: 0;
    }

    .sk-logo-wordmark {
      font-family: 'Lexend', 'Inter', sans-serif;
      font-weight: 700;
      letter-spacing: -0.03em;
      line-height: 1;
      color: var(--sk-text-primary, #f8fafc);
      white-space: nowrap;
    }

    .sk-logo-up {
      color: var(--sk-accent, #60a5fa);
    }
  `]
})
export class BrandLogoComponent {
  @Input() height: number = 36;

  /**
   * Icon height.
   * @returns resultado de tipo {@code number}.
   */
  get iconHeight(): number {
    return Math.round(this.height * 0.92);
  }

  /**
   * Font size.
   * @returns resultado de tipo {@code number}.
   */
  get fontSize(): number {
    return Math.round(this.height * 0.62);
  }
}
