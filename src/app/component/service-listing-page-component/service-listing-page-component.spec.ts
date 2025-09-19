import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceListingPageComponent } from './service-listing-page-component';

describe('ServiceListingPageComponent', () => {
  let component: ServiceListingPageComponent;
  let fixture: ComponentFixture<ServiceListingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceListingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceListingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
