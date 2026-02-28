import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ItemsState } from './items.state';

export const selectItemsState =
  createFeatureSelector<ItemsState>('itemsState');

export const selectItems = createSelector(
  selectItemsState,
  (state) => state.items
);