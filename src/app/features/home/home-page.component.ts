import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BhLayout } from '@bonsai-hub/design-system';
import { REGISTRE_FRONTS } from '../../core/registry/registre-fronts.token';

@Component({
  selector: 'bs-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BhLayout],
  template: `
    <bh-layout>
      <span bhLayoutBrand>shell</span>
      <span bhLayoutTitle>shell</span>
      <section class="home">
        <h1>shell</h1>
        <p>
          Fronts inscrits au registre ({{ origine }}) :
          @if (registre.fronts.length === 0) {
            aucun.
          }
        </p>
        @if (registre.fronts.length > 0) {
          <ul>
            @for (front of registre.fronts; track front.nom) {
              <li>
                {{ front.nom }} <small>v{{ front.version }}</small>
              </li>
            }
          </ul>
        }
      </section>
      <span bhLayoutFooter>bonsai · shell</span>
    </bh-layout>
  `,
  styles: `
    .home {
      display: grid;
      gap: var(--bh-space-3);
    }
    h1 {
      margin: 0;
      font-size: 1.8rem;
    }
    p {
      margin: 0;
      color: var(--bh-text-muted);
    }
    ul {
      margin: 0;
      padding-left: var(--bh-space-4);
    }
  `,
})
export class HomePageComponent {
  protected readonly registre = inject(REGISTRE_FRONTS);

  protected get origine(): string {
    switch (this.registre.source) {
      case 'registre':
        return 'lu à l’instant';
      case 'cache':
        return 'dernière liste connue, registre injoignable';
      case 'aucune':
        return 'aucune liste disponible';
    }
  }
}
