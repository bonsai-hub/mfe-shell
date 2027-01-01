import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BhLayout } from '@bonsai-hub/design-system';

/** Coquille commune : menu latéral vers les fronts, puis la page courante. */
@Component({
  selector: 'bs-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BhLayout, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <bh-layout>
      <span bhLayoutBrand>bonsai</span>
      <nav bhLayoutNav aria-label="Navigation principale">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
          >Accueil</a
        >
        <a routerLink="/monitoring" routerLinkActive="active">Monitoring</a>
      </nav>
      <span bhLayoutTitle>shell</span>
      <router-outlet />
      <span bhLayoutFooter>bonsai · shell</span>
    </bh-layout>
  `,
  styles: `
    nav a {
      display: block;
      padding: var(--bh-space-2) var(--bh-space-3);
      border-radius: var(--bh-radius);
      color: var(--bh-text);
      text-decoration: none;
    }
    nav a:hover {
      background: var(--bh-surface-raised);
    }
    nav a.active {
      background: var(--bh-accent);
      color: var(--bh-accent-text);
    }
  `,
})
export class App {}
