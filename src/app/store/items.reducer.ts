import { createReducer, on } from '@ngrx/store';
import { initialState } from './items.state';
import { votarPositivo, votarNegativo, resetVotos } from './items.actions';

export const itemsReducer = createReducer(

  initialState,

  on(votarPositivo, (state, { id }) => ({
    ...state,
    items: state.items.map(item =>
      item.id === id
        ? { ...item, votos: item.votos + 1 }
        : item
    )
  })),

  on(votarNegativo, (state, { id }) => ({
    ...state,
    items: state.items.map(item =>
      item.id === id
        ? { ...item, votos: item.votos - 1 }
        : item
    )
  })),

  on(resetVotos, (state) => ({
    ...state,
    items: state.items.map(item => ({
      ...item,
      votos: 0
    }))
  }))
);