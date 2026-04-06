import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BemVindosComponent } from './bem-vindos.component';

describe('BemVindosComponent', () => {
  let component: BemVindosComponent;
  let fixture: ComponentFixture<BemVindosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BemVindosComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BemVindosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
