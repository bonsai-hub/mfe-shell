import { InjectionToken } from '@angular/core';
import type { RegistreFronts } from './front-registry';

/**
 * Fronts injectés au démarrage, lisibles par les composants.
 * Volontairement hors de front-registry.ts : main.ts importe ce dernier avant
 * initFederation, et ne doit pas tirer @angular/core dans son graphe statique.
 */
export const REGISTRE_FRONTS = new InjectionToken<RegistreFronts>('REGISTRE_FRONTS');
