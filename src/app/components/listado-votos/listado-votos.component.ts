import { Component } from '@angular/core';
import { appReducer, initialState, AppState } from '../../redux/reducer';
import { Action } from '../../redux/acciones';

@Component({
  selector: 'app-listado-votos',
  templateUrl: './listado-votos.component.html'
})
export class ListadoVotosComponent {
  state: AppState = initialState;

  dispatch(action: Action) {
    this.state = appReducer(this.state, action);
  }

  onNuevoElemento(evento: { nombre: string; descripcion: string }) {
    this.dispatch({ type: 'AGREGAR_ELEMENTO', payload: evento });
  }

  eliminar(id: string) {
    this.dispatch({ type: 'BORRAR_ELEMENTO', payload: id });
  }

  votoPositivo(id: string) {
    this.dispatch({ type: 'VOTAR_POSITIVO', payload: id });
  }

  votoNegativo(id: string) {
    this.dispatch({ type: 'VOTAR_NEGATIVO', payload: id });
  }
}
