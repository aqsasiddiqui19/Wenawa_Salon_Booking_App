import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Data } from '../../services/data';
import { Router, RouterModule } from '@angular/router';
import { OnInit } from '@angular/core';
import { Stylist } from '../../models/stylist.model';

@Component({
  selector: 'app-stylist-listing-page-component',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './stylist-directory-component.html',
  styleUrls: ['./stylist-directory-component.css']
})
export class StylistDirectoryComponent implements OnInit {

  stylists: Stylist[] = [];
  hairStylists: any[] = [];
  skinStylists: any[] = [];
  nailStylists: any[] = [];
  filteredStylists: Stylist[] = [];
  selectedStylistCategory: string = 'All';
  stylistCategories: string[] = ['All', 'HairStylist', 'SkinStylist', 'NailStylist'];
  
  bookedStylists: Stylist[] = [];
  bookingLimit: number = 3;
stylist!: Stylist;

  constructor(private data: Data, private router: Router ) {}

  ngOnInit(): void {
    this.loadAllStylists();
    this.loadHairStylists();
    this.loadSkinStylists();
    this.loadNailStylists();

  this.data.getHairStylists().subscribe(data => {
      this.hairStylists = data;            
      this.updateHairStylistsStatus();       
    });

      this.data.getSkinStylists().subscribe(data => {
      this.skinStylists = data;            
      this.updateSkinStylistsStatus();       
    });

      this.data.getNailStylists().subscribe(data => {
      this.nailStylists = data;            
      this.updateNailStylistsStatus();       
    });

const storedStylist = sessionStorage.getItem('bookedStylists');
if (storedStylist) {
  this.bookedStylists = JSON.parse(storedStylist);

  this.bookedStylists.forEach(booked => {
    const index = this.stylists.findIndex(s => s.id === booked.id);
    if (index !== -1) {
      this.stylists.splice(index, 1);
    }
  });

  console.log('Removed booked stylists:', this.bookedStylists);
}

  }

  loadAllStylists(): void {
    this.data.getAllStylists().subscribe((response: Stylist[]) => {
      this.stylists = response;
      this.hairStylists = this.stylists.filter(s => s.category === 'HairStylist');
      this.skinStylists = this.stylists.filter(s => s.category === 'SkinStylist');
      this.nailStylists = this.stylists.filter(s => s.category === 'NailStylist');
    });
  }

  loadHairStylists(): void {
    this.data.getHairStylists().subscribe((response: any[]) => {
      console.log("Hair Stylist Response:", response);
      this.hairStylists = response;
      this.filteredStylists = this.stylists;
      console.log("Stylist categories:", this.stylists.map(s => s.category));
    });
  }

  loadSkinStylists(): void {
    this.data.getSkinStylists().subscribe((response: any[]) => {
      console.log("Skin Stylist Response:", response);
      this.skinStylists = response;
      this.filteredStylists = this.stylists;
      console.log("Stylist categories:", this.stylists.map(s => s.category));
    });
  }

  loadNailStylists(): void {
    this.data.getNailStylists().subscribe((response: any[]) => {
      console.log("Nail Stylist Response:", response);
      this.nailStylists = response;
      this.filteredStylists = this.stylists;
      console.log("Stylist categories:", this.stylists.map(s => s.category));
    });
  }

  filterStylists(): void {
    console.log("Filtering with category:", this.selectedStylistCategory);
    if (this.selectedStylistCategory === 'All') {
      this.filteredStylists = this.stylists;
    } else {
      this.filteredStylists = this.stylists.filter(stylist =>
        stylist.category.trim().toLowerCase() === this.selectedStylistCategory.toLowerCase()
      );
    }
  }

  onStylistCategoryChange(category: string): void {
    console.log('Category clicked:', category);
    this.selectedStylistCategory = category;
    this.filterStylists();
    console.log('Filtered stylists:', this.filteredStylists);
  }


goToStylist(stylist: Stylist) {
    this.router.navigate(['/stylists', stylist.id]);
  }


bookStylist(stylist: Stylist) {
  const existing = this.bookedStylists.find(s => s.id === stylist.id);

  if (!existing) {
    this.bookedStylists.push({ ...stylist }); 
  }

  sessionStorage.setItem('bookedStylists', JSON.stringify(this.bookedStylists));

  this.router.navigate(['/booking']);
}

unbookStylist(stylist: Stylist) {
  this.bookedStylists = this.bookedStylists.filter(s => s.id !== stylist.id);
  sessionStorage.setItem('bookedStylists', JSON.stringify(this.bookedStylists));
}

private updateHairStylistsStatus() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();

  this.hairStylists.forEach(stylist => {
    if (!stylist.time || !stylist.time.openingTime || !stylist.time.closingTime) {
      stylist.statusText = "Schedule Not Available";
      stylist.bookingMessage = "Booking is not available at the moment.";
      stylist.canBook = false;
      return;
    }

    const opening = this.convertTo24Hour(stylist.time.openingTime.time, stylist.time.openingTime.format);
    const closing = this.convertTo24Hour(stylist.time.closingTime.time, stylist.time.closingTime.format);

    const isAfterOpening =
      currentHour > opening.hour ||
      (currentHour === opening.hour && currentMinutes >= opening.minutes);

    const isAfterClosing =
      currentHour > closing.hour ||
      (currentHour === closing.hour && currentMinutes >= closing.minutes);

    if (isAfterOpening && !isAfterClosing) {
      stylist.statusText = "Available Today";
      stylist.bookingMessage = "Booking is opened.";
      stylist.canBook = true;

    } else if (isAfterClosing) {
      stylist.statusText = "Available Tomorrow";
      stylist.bookingMessage = "Booking is closed";
      stylist.canBook = false;
    } else {
      stylist.statusText = "Not Open Yet";
      stylist.bookingMessage = "Bookings will open once the salon starts operating.";
      stylist.canBook = false;
    }

    console.log(`Stylist: ${stylist.name}, Status: ${stylist.statusText}`);
  });
}

private updateSkinStylistsStatus() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();

  this.skinStylists.forEach(stylist => {
    if (!stylist.time || !stylist.time.openingTime || !stylist.time.closingTime) {
      stylist.statusText = "Schedule Not Available";
      stylist.bookingMessage = "Booking is not available at the moment.";
      stylist.canBook = false;
      return;
    }

    // Extract opening and closing time from stylist.time
    const opening = this.convertTo24Hour(stylist.time.openingTime.time, stylist.time.openingTime.format);
    const closing = this.convertTo24Hour(stylist.time.closingTime.time, stylist.time.closingTime.format);

    const isAfterOpening =
      currentHour > opening.hour ||
      (currentHour === opening.hour && currentMinutes >= opening.minutes);

    const isAfterClosing =
      currentHour > closing.hour ||
      (currentHour === closing.hour && currentMinutes >= closing.minutes);

    if (isAfterOpening && !isAfterClosing) {
      stylist.statusText = "Available Today";
      stylist.bookingMessage = "Booking is opened.";
      stylist.canBook = true;

    } else if (isAfterClosing) {
      stylist.statusText = "Available Tomorrow";
      stylist.bookingMessage = "Booking is closed";
      stylist.canBook = false;
    } else {
      stylist.statusText = "Not Open Yet";
      stylist.bookingMessage = "Bookings will open once the salon starts operating.";
      stylist.canBook = false;
    }    
    console.log(`Stylist: ${stylist.name}, Status: ${stylist.statusText}`);
  });
}


private updateNailStylistsStatus() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();

  this.nailStylists.forEach(stylist => {
    if (!stylist.time || !stylist.time.openingTime || !stylist.time.closingTime) {
      stylist.statusText = "Schedule Not Available";
      stylist.bookingMessage = "Booking is not available at the moment.";
      stylist.canBook = false;
      return;
    }

    const opening = this.convertTo24Hour(stylist.time.openingTime.time, stylist.time.openingTime.format);
    const closing = this.convertTo24Hour(stylist.time.closingTime.time, stylist.time.closingTime.format);

    const isAfterOpening =
      currentHour > opening.hour ||
      (currentHour === opening.hour && currentMinutes >= opening.minutes);

    const isAfterClosing =
      currentHour > closing.hour ||
      (currentHour === closing.hour && currentMinutes >= closing.minutes);

    if (isAfterOpening && !isAfterClosing) {
      stylist.statusText = "Available Today";
      stylist.bookingMessage = "Booking is opened.";
      stylist.canBook = true;

    } else if (isAfterClosing) {
      stylist.statusText = "Available Tomorrow";
      stylist.bookingMessage = "Booking is closed";
      stylist.canBook = false;
    } else {
      stylist.statusText = "Not Open Yet";
      stylist.bookingMessage = "Bookings will open once the salon starts operating.";
      stylist.canBook = false;
    }

    
    console.log(`Stylist: ${stylist.name}, Status: ${stylist.statusText}`);
  });
}

private convertTo24Hour(time: string, format: string): { hour: number; minutes: number } {
  const [hourStr, minuteStr] = time.split(':');
  let hour = parseInt(hourStr, 10);
  const minutes = parseInt(minuteStr, 10);

  if (format.toUpperCase() === 'PM' && hour !== 12) {
    hour += 12;
  }
  if (format.toUpperCase() === 'AM' && hour === 12) {
    hour = 0;
  }

  return { hour, minutes };
}





}

