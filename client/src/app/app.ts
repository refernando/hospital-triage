import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Toast } from 'primeng/toast';
import { filter } from 'rxjs';
import { NavBarComponent } from './shared/components/nav-bar/nav-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBarComponent, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly currentUrl = signal(this.router.url);
  readonly isFullscreen = signal(Boolean(document.fullscreenElement));

  readonly isPanelRoute = computed(() => this.currentUrl().startsWith('/panel/current'));
  readonly isPresentationMode = computed(() => this.isPanelRoute() && this.isFullscreen());

  readonly mainContainerClasses = computed(() => {
    if (this.isPresentationMode()) {
      return 'mx-auto flex min-h-screen w-full items-center justify-center p-6';
    }

    return 'mx-auto w-full max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8';
  });

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.currentUrl.set(this.router.url);
    });

    const onFullscreenChange = () => this.isFullscreen.set(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);

    this.destroyRef.onDestroy(() => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    });
  }
}
