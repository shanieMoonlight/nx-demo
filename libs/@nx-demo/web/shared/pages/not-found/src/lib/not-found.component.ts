import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  standalone: true,
  imports: [],
  providers: [],
  selector: 'nx-demo-not-found',
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NxDemoNotFound {
  protected _title = 'NxDemoNotFoundComponent_Title';
} //Cls
