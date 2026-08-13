import { ElementoVoto, Action } from './acciones';

export interface AppState {
  elementos: ElementoVoto[];
}

export const initialState: AppState = {
  elementos: [
    { id: '1', nombre: 'Angular Material', descripcion: 'Libreria de diseño', votos: 3 },
    { id: '2', nombre: 'RxJS Observables', descripcion: 'Manejo de flujos de datos', votos: 5 }
  ]
};

export function appReducer(state: AppState = initialState, action: Action): AppState {
  switch (action.type) {
    case 'AGREGAR_ELEMENTO':
      const nuevo: ElementoVoto = {
        id: Math.random().toString(),
        nombre: action.payload.nombre,
        descripcion: action.payload.descripcion,
        votos: 0
      };
      return { ...state, elementos: [...state.elementos, nuevo] };

    case 'BORRAR_ELEMENTO':
      return { ...state, elementos: state.elementos.filter(item => item.id !== action.payload) };

    case 'VOTAR_POSITIVO':
      return {
        ...state,
        elementos: state.elementos.map(item =>
          item.id === action.payload ? { ...item, votos: item.votos + 1 } : item
        )
      };

    case 'VOTAR_NEGATIVO':
      return {
        ...state,
        elementos: state.elementos.map(item =>
          item.id === action.payload ? { ...item, votos: item.votos - 1 } : item
        )
      };

    default:
      return state;
  }
}
