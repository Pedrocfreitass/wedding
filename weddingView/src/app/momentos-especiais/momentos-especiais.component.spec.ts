import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MomentosEspeciaisComponent } from './momentos-especiais.component';

describe('MomentosEspeciaisComponent', () => {
  let component: MomentosEspeciaisComponent;
  let fixture: ComponentFixture<MomentosEspeciaisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MomentosEspeciaisComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MomentosEspeciaisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
