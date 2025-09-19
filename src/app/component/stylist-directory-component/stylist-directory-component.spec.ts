import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StylistDirectoryComponent } from './stylist-directory-component';

describe('StylistDirectoryComponent', () => {
  let component: StylistDirectoryComponent;
  let fixture: ComponentFixture<StylistDirectoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StylistDirectoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StylistDirectoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
