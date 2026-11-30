import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  standalone: true,
  template: `
    <span class="sk-brand-logo-wrap" [style.height.px]="height">
      <img
        src="/img/logo-skillup-dark.png"
        alt="SkillUp"
        class="sk-brand-logo-img sk-brand-logo-dark"
        [style.height.px]="height"
      />
      <img
        src="/img/logo-skillup-light.png"
        alt="SkillUp"
        class="sk-brand-logo-img sk-brand-logo-light"
        [style.height.px]="height"
      />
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
    }

    .sk-brand-logo-img {
      width: auto;
      object-fit: contain;
      user-select: none;
    }
  `]
})
export class BrandLogoComponent {
  @Input() height: number = 36;
}
