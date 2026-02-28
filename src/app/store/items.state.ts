export interface Item {
  id: number;
  nombre: string;
  votos: number;
}

export interface ItemsState {
  items: Item[];
}

export const initialState: ItemsState = {
  items: [
    { id: 1, nombre: 'Angular', votos: 0 },
    { id: 2, nombre: 'React', votos: 0 },
    { id: 3, nombre: 'Vue', votos: 0 }
  ]
};