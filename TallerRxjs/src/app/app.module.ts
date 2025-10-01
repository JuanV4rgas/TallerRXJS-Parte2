import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { UserCardComponent } from './components/user-card/user-card.component';
import { PostsListComponent } from './components/posts-list/posts-list.component';

@NgModule({
  declarations: [
    AppComponent,
    UserCardComponent,
    PostsListComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule, // HttpClient según guía oficial
    FormsModule       // ngModel para el input de búsqueda
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
