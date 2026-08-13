import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  @HostBinding('class') clasesContenedor = 'd-block container my-5';

  nombreEstudiante: string = 'Entrega Módulo 2';
  descripcionTarea: string = 'Formularios interactivos, Routing y Flujo Redux';
}
