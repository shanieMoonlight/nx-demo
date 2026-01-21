import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { TesterComp } from './tester/tester';
import {  NxDemoNotFound } from '@nx-demo-web-shared-pages/not-found';

@Component({
  imports: [
    NxWelcome,
    TesterComp,
    RouterModule,
    NxDemoNotFound
],
  selector: 'nx-demo-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'nx-demo';
}
