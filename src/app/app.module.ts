import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaerialModule } from './modules/maerial/maerial.module';
import { ReactiveFormsModule } from '@angular/forms';
import { PostDashboardComponent } from './components/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './components/post-form/post-form.component';
import { PostCardComponent } from './components/post-card/post-card.component';
import { GetconfirmComponent } from './components/getconfirm/getconfirm.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './modules/interceptor/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
  MaerialModule,
  ReactiveFormsModule,
  HttpClientModule
  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
