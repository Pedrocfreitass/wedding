import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { DetalhesEventoComponent } from './detalhes-evento/detalhes-evento.component';
import { HistoriaComponent } from './historia/historia.component';
import { BemVindosComponent } from './bem-vindos/bem-vindos.component';
import { MomentosEspeciaisComponent } from './momentos-especiais/momentos-especiais.component';
import { PerguntasComponent } from './perguntas/perguntas.component';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';
import { CoutdownComponent } from './coutdown/coutdown.component';

const firebaseConfig = {
  apiKey: "AIzaSyAUsHQfHdTLu4nAMKDu64xOuw2TqoFP_4o",
  authDomain: "marianapedro080527.firebaseapp.com",
  projectId: "marianapedro080527",
  storageBucket: "marianapedro080527.firebasestorage.app",
  messagingSenderId: "680031122717",
  appId: "1:680031122717:web:34aee6fad0091932d29df4",
  measurementId: "G-SL61LKR60C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
@NgModule({
  declarations: [
    AppComponent,
    DetalhesEventoComponent,
    HistoriaComponent,
    BemVindosComponent,
    MomentosEspeciaisComponent,
    PerguntasComponent,
    FooterComponent,
    CoutdownComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const analytics = getAnalytics(app);
