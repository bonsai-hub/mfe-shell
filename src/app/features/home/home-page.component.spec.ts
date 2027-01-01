import { TestBed } from '@angular/core/testing';
import { cleanup, render, screen } from '@testing-library/angular';
import { afterEach, describe, expect, it } from 'vitest';
import { provideBonsaiI18n } from '@bonsai-hub/design-system';
import type { RegistreFronts } from '../../core/registry/front-registry';
import { REGISTRE_FRONTS } from '../../core/registry/registre-fronts.token';
import { HomePageComponent } from './home-page.component';

const registreVide: RegistreFronts = { fronts: [], source: 'aucune' };

describe('HomePageComponent', () => {
  afterEach(() => {
    cleanup();
    TestBed.resetTestingModule();
  });

  it('affiche le nom du shell dans le titre de la page', async () => {
    await render(HomePageComponent, {
      providers: [provideBonsaiI18n('fr'), { provide: REGISTRE_FRONTS, useValue: registreVide }],
    });

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('shell');
  });

  it('liste les fronts inscrits au registre', async () => {
    const registre: RegistreFronts = {
      source: 'registre',
      fronts: [{ nom: 'monitoring', version: '0.1.0', entree: 'https://x/remoteEntry.json' }],
    };
    await render(HomePageComponent, {
      providers: [provideBonsaiI18n('fr'), { provide: REGISTRE_FRONTS, useValue: registre }],
    });

    expect(screen.getByText('monitoring')).toBeTruthy();
  });
});
