import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TesterComp } from './tester';

describe('TesterComp', () => {
  let component: TesterComp;
  let fixture: ComponentFixture<TesterComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TesterComp],
    }).compileComponents();

    fixture = TestBed.createComponent(TesterComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
