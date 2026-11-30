import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  template: `
    <span class="sk-brand-logo-wrap" [style.height.px]="height">
      <svg
        [attr.width]="iconSize"
        [attr.height]="iconSize"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        class="sk-brand-logo-svg"
      >
        <rect x="1" y="1" width="30" height="30" rx="8" class="sk-logo-bg" />
        <path
          d="M10.5 22.5 L16 17 L21.5 22.5"
          class="sk-logo-chevron-sub"
          stroke-width="2.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />
        <path
          d="M9 15.5 L16 8.5 L23 15.5"
          class="sk-logo-chevron-main"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />
      </svg>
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

    .sk-brand-logo-svg {
      display: block;
      flex-shrink: 0;
    }

    .sk-logo-bg {
      fill: var(--sk-primary, #2563eb);
      transition: fill 0.2s ease;
    }

    .sk-logo-chevron-sub {
      stroke: rgba(255, 255, 255, 0.72);
    }

    .sk-logo-chevron-main {
      stroke: var(--sk-primary-contrast, #ffffff);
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

  get iconSize(): number {
    return Math.round(this.height * 0.88);
  }

  get fontSize(): number {
    return Math.round(this.height * 0.62);
  }
}
