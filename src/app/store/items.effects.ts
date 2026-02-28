import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs/operators';
import { votarPositivo, votarNegativo } from './items.actions';

@Injectable()
export class ItemsEffects {

  logVoto$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(votarPositivo, votarNegativo),
        tap(action => console.log('Voto realizado:', action))
      ),
    { dispatch: false }
  );

  constructor(private actions$: Actions) {}
}