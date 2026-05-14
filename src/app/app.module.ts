import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoDashboardComponent } from './shared/components/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { TodoCardComponent } from './shared/components/todo-card/todo-card.component';
import { materialModule } from './shared/material/material.module';
import { GetConfirmComponent } from './shared/components/todo-card/get-confirm/get-confirm.component';
import { A11yModule } from "@angular/cdk/a11y";
import { StdDashboardComponent } from './shared/components/std-dashboard/std-dashboard.component';
import { StdFormComponent } from './shared/components/std-form/std-form.component';
import { StdTableComponent } from './shared/components/std-table/std-table.component';
import { RouterOutlet } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoCardComponent,
    GetConfirmComponent,
    StdDashboardComponent,
    StdFormComponent,
    StdTableComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    materialModule,
    A11yModule,
    RouterOutlet
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
