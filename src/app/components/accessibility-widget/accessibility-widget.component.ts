/**
 * Archivo fuente TypeScript: app/components/accessibility-widget/accessibility-widget.component.ts
 * Implementa la lógica y tipado del módulo accessibility widget component en SkillUp.
 * Proyecto: SkillUp Frontend (Angular 19)
 */
import { Component, HostListener, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessibilityThemeService, AppTheme, FontScale, ThemeOption, FontScaleOption } from '../../services/accessibility-theme.service';
import { SpeechSynthesisService } from '../../services/speech-synthesis.service';

/**
 * Componente Angular responsable de la vista e interacción de A11y Tab.
 * @module SkillUpFrontend
 */
export type A11yTab = 'vision' | 'audicion' | 'lectura' | 'teclado';

/**
 * Componente Angular responsable de la vista e interacción de Accessibility Widget Component.
 * @module SkillUpFrontend
 */
@Component({
  selector: 'app-accessibility-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accessibility-widget.component.html',
  styleUrl: './accessibility-widget.component.css'
})
export class AccessibilityWidgetComponent {
  public readonly a11yService = inject(AccessibilityThemeService);
  public readonly speechService = inject(SpeechSynthesisService);

  public isOpen = false;
  /** Estado interno o propiedad para active tab. */
  public activeTab: A11yTab = 'vision';

  @ViewChild('toggleBtn') toggleBtnRef?: ElementRef<HTMLButtonElement>;
  @ViewChild('panelRef') panelRef?: ElementRef<HTMLDivElement>;
  @ViewChild('closeBtn') closeBtnRef?: ElementRef<HTMLButtonElement>;

  /** Estado interno o propiedad para themes. */
  public readonly themes: ThemeOption[] = this.a11yService.availableThemes;
  /** Estado interno o propiedad para font scales. */
  public readonly fontScales: FontScaleOption[] = this.a11yService.availableFontScales;

  /**
   * Atajos de teclado globales:
   * - Alt + A: Abrir/Cerrar panel de accesibilidad
   * - Alt + L: Leer o detener lectura en voz alta
   * - Escape: Cerrar el panel
   */
  @HostListener('window:keydown', ['$event'])
  handleKeyboardShortcut(event: KeyboardEvent): void {
    if (event.altKey && (event.key === 'a' || event.key === 'A')) {
      event.preventDefault();
      this.togglePanel();
    } else if (event.altKey && (event.key === 'l' || event.key === 'L')) {
      event.preventDefault();
      this.toggleSpeechReading();
    } else if (event.key === 'Escape' && this.isOpen) {
      event.preventDefault();
      this.closePanel();
    }
  }

  /**
   * Alterna panel.
   */
  public togglePanel(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => {
        this.closeBtnRef?.nativeElement.focus();
      }, 50);
    } else {
      this.toggleBtnRef?.nativeElement.focus();
    }
  }

  /**
   * Close panel.
   */
  public closePanel(): void {
    if (this.isOpen) {
      this.isOpen = false;
      this.toggleBtnRef?.nativeElement.focus();
    }
  }

  /**
   * Asigna tab.
   * @param tab parámetro de entrada (tab).
   */
  public setTab(tab: A11yTab): void {
    this.activeTab = tab;
  }

  /**
   * Maneja el evento backdrop click.
   * @param event parámetro de entrada (event).
   */
  public onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closePanel();
    }
  }

  /**
   * Select theme.
   * @param themeId parámetro de entrada (theme id).
   */
  public selectTheme(themeId: AppTheme): void {
    this.a11yService.setTheme(themeId);
  }

  /**
   * Select font scale.
   * @param scale parámetro de entrada (scale).
   */
  public selectFontScale(scale: FontScale): void {
    this.a11yService.setFontScale(scale);
  }

  /**
   * Increase font.
   */
  public increaseFont(): void {
    this.a11yService.increaseFontScale();
  }

  /**
   * Decrease font.
   */
  public decreaseFont(): void {
    this.a11yService.decreaseFontScale();
  }

  /**
   * Restablece font.
   */
  public resetFont(): void {
    this.a11yService.resetFontScale();
  }

  /**
   * Alterna underline.
   */
  public toggleUnderline(): void {
    this.a11yService.toggleUnderlineLinks();
  }

  /**
   * Alterna lexend.
   */
  public toggleLexend(): void {
    this.a11yService.toggleLexendFont();
  }

  /**
   * Alterna reduced motion.
   */
  public toggleReducedMotion(): void {
    this.a11yService.toggleReducedMotion();
  }

  /**
   * Alterna subtitles.
   */
  public toggleSubtitles(): void {
    this.a11yService.toggleSubtitles();
  }

  /**
   * Alterna transcription.
   */
  public toggleTranscription(): void {
    this.a11yService.toggleTranscription();
  }

  /**
   * Alterna focus mode.
   */
  public toggleFocusMode(): void {
    this.a11yService.toggleFocusMode();
  }

  /**
   * Restablece all defaults.
   */
  public resetAllDefaults(): void {
    this.a11yService.resetAllToDefaults();
  }

  /**
   * Alterna speech reading.
   */
  public toggleSpeechReading(): void {
    // Si ya está leyendo, lo detiene
    if (this.speechService.isSpeaking()) {
      this.speechService.stop();
      return;
    }

    // Obtener texto legible de la página o de un encabezado principal
    const mainHeading = document.querySelector('h1, h2, .section-title, .hero-title');
    const content = mainHeading ? (mainHeading as HTMLElement).innerText : document.title;
    this.speechService.speak(`SkillUp: ${content}. Plataforma de aprendizaje inclusiva y accesible.`);
  }

  /**
   * Maneja el evento theme keydown.
   * @param event parámetro de entrada (event).
   * @param currentIndex parámetro de entrada (current index).
   */
  public onThemeKeydown(event: KeyboardEvent, currentIndex: number): void {
    let nextIndex = currentIndex;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      nextIndex = (currentIndex + 1) % this.themes.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      nextIndex = (currentIndex - 1 + this.themes.length) % this.themes.length;
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.selectTheme(this.themes[currentIndex].id);
      return;
    }

    if (nextIndex !== currentIndex) {
      const nextTheme = this.themes[nextIndex];
      this.selectTheme(nextTheme.id);
      const buttons = this.panelRef?.nativeElement.querySelectorAll<HTMLButtonElement>('.theme-btn');
      if (buttons && buttons[nextIndex]) {
        buttons[nextIndex].focus();
      }
    }
  }
}
