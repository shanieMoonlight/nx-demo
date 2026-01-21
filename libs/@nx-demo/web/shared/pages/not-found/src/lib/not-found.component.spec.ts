import { TestBed } from '@angular/core/testing';
import { NxDemoNotFound } from './not-found.component';
import { RouterModule } from '@angular/router';

describe('NxDemoNotFound', () => {
  let component: NxDemoNotFound;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NxDemoNotFound, RouterModule.forRoot([])],
      providers: [
        // Add any necessary providers here
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(NxDemoNotFound);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
