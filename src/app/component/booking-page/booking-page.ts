import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Service } from '../../models/service.model';
import { Stylist } from '../../models/stylist.model';


@Component({
  selector: 'app-booking-page',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule,
  ],
  templateUrl: './booking-page.html',
  styleUrl: './booking-page.css'
})

export class BookingPage implements OnInit {
  bookingForm!: FormGroup;
  services: Service[] = [];
  bookedServices: Service[] = [];
  totalPrice = 0;
  totalDuration = 0;

  submitted = false;
  successMessage = '';

  stylists: Stylist[] = [];
  bookedStylists: Stylist[] = [];

  stylistSubmitted = false;
  stylistSuccessMessage = '';

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.bookingForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^\+92-\d{10}$/)]],
      preferredDateTime: ['', Validators.required]
    });

    // Restore from sessionStorage
    const stored = sessionStorage.getItem('bookedServices');
    if (stored) {
      try {
        this.bookedServices = JSON.parse(stored);

        // Reset counts
        this.services.forEach(service => service.count = 0);

        // Update counts based on booked services
        this.bookedServices.forEach(booked => {
          const match = this.services.find(s => s.id === booked.id);
          if (match) {
            match.count = (match.count ?? 0) + 1;
          }
        });

        this.calculateTotals();
        console.log('Restored booked services:', this.bookedServices);
      } catch (e) {
        console.error('Failed to parse session data', e);
      }
    }

    const storedStylist = sessionStorage.getItem('bookedStylists');
    if (storedStylist) {
      try {
        this.bookedStylists = JSON.parse(storedStylist);

        // Remove booked stylists from the list
        this.bookedStylists.forEach(booked => {
          const index = this.stylists.findIndex(s => s.id === booked.id);
          if (index !== -1) {
            this.stylists.splice(index, 1);
          }
        });

        console.log('Removed booked stylists:', this.bookedStylists);
      } catch (e) {
        console.error('Failed to parse session data', e);
      }
    }

  }

  //Service Booking
  bookService(service: Service) {
    const existing = this.bookedServices.find(s => s.id === service.id);

    if (existing) {
      if (existing.quantity! >= existing.limit) {
        alert(`Maximum ${existing.limit} bookings allowed for ${existing.name}`);
        return;
      }
      existing.quantity! += 1;
    } else {
      service.quantity = 1;
      this.bookedServices.push({ ...service });
    }

    sessionStorage.setItem('bookedServices', JSON.stringify(this.bookedServices));
    this.calculateTotals();

  }

  unbookService(service: Service) {
    const existing = this.bookedServices.find(s => s.id === service.id);

    if (existing) {
      existing.quantity!--;
      if (existing.quantity! <= 0) {
        this.bookedServices = this.bookedServices.filter(s => s.id !== service.id);
      }
    }

    // Update main service count
    const original = this.services.find(s => s.id === service.id);
    if (original) {
      original.count = Math.max((original.count ?? 1) - 1, 0);
    }

    sessionStorage.setItem('bookedServices', JSON.stringify(this.bookedServices));
    this.calculateTotals();
  }

  calculateTotals() {
    this.totalPrice = this.bookedServices.reduce(
      (sum, s) => sum + (s.price * (s.quantity ?? 1)),
      0
    );
    this.totalDuration = this.bookedServices.reduce(
      (sum, s) => sum + (s.duration * (s.quantity ?? 1)),
      0
    );


  }

  clearBooking(): void {
    this.bookedServices = [];
    this.totalPrice = 0;
    this.totalDuration = 0;
    this.services.forEach(service => service.count = 0);
    sessionStorage.removeItem('bookedServices');
    console.log('All bookings cleared.');
  }

  clearStylistBooking(): void {
    this.bookedStylists = [];
    sessionStorage.removeItem('bookedStylists');
    console.log('All stylist bookings cleared.');
  }

  //Stylist Booking

  bookStylist(stylist: Stylist): void {
    const existing = this.bookedStylists.find(s => s.id === stylist.id);
    if (!existing) {
      this.bookedStylists.push(stylist);
    }

    sessionStorage.setItem('bookedStylists', JSON.stringify(this.bookedStylists));
  }

  unbookStylist(stylist: Stylist): void {
    this.bookedStylists = this.bookedStylists.filter(s => s.id !== stylist.id);
    sessionStorage.setItem('bookedStylists', JSON.stringify(this.bookedStylists));
  }

  submitBooking(): void {
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      return;
    }

    if (this.bookedServices.length === 0 || this.bookedStylists.length === 0) {
      alert('Please select at least one service or stylist before submitting.');
      return;
    }

    const bookingData = {
      customer: this.bookingForm.value,
      services: this.bookedServices,
      stylists: this.bookedStylists,
      totalPrice: this.totalPrice,
      totalDuration: this.totalDuration
    };

    console.log('Combined Booking Submitted:', bookingData);

    this.submitted = true;
    this.successMessage = 'Booking confirmed!';

    this.clearBooking();
    this.clearStylistBooking();

    this.bookingForm.reset();
  }
}
