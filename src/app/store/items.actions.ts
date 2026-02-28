import { createAction, props } from '@ngrx/store';
import { Item } from './items.state';

export const votarPositivo = createAction(
  '[Items] Voto Positivo',
  props<{ id: number }>()
);

export const votarNegativo = createAction(
  '[Items] Voto Negativo',
  props<{ id: number }>()
);

export const resetVotos = createAction(
  '[Items] Reset Votos'
);