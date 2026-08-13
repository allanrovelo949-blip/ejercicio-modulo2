import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { FormularioComponent } from './components/formulario/formulario.component';
import { ListadoVotosComponent } from './components/listado-votos/listado-votos.component';

const routes: Routes = [
  { path: '', redirectTo: 'votos', pathMatch: 'full' },
  { path: 'votos', component: ListadoVotosComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    FormularioComponent,
    ListadoVotosComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
