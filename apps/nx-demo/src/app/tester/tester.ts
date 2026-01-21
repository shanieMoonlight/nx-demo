import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'aviva-tester-comp',
  imports: [],
  templateUrl: './tester.html',
  styleUrl: './tester.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TesterComp {}
