import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { itemsReducer } from './app/store/items.reducer';
import { ItemsEffects } from './app/store/items.effects';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore({ itemsState: itemsReducer }),
    provideEffects([ItemsEffects]),
    provideStoreDevtools({ maxAge: 25 })
  ]
});