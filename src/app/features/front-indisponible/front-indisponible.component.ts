import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Affiché quand un front inscrit au registre ne peut pas être chargé. Le reste du shell reste utilisable. */
@Component({
  selector: 'bs-front-indisponible',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="indisponible" role="alert">
      <h1>Ce front n'est pas disponible pour le moment</h1>
      <p>Il est inscrit au registre, mais son chargement a échoué. Réessayez plus tard.</p>
    </section>
  `,
  styles: `
    .indisponible {
      display: grid;
      gap: var(--bh-space-2);
    }
    h1 {
      margin: 0;
      font-size: 1.4rem;
    }
    p {
      margin: 0;
      color: var(--bh-text-muted);
    }
  `,
})
export class FrontIndisponibleComponent {}
