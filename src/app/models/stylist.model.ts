export interface StylistBase {
  id: number;
  name: string;
  description: string;
  image: string;
  expertise: string;
  ratings:string,
  reviews:string
  booked?: boolean;
  time:string;
  openingTime:string;
  format:string;
  statusText?: string;
}

export interface Stylist extends StylistBase {
   category: string;  

}

export interface HairStylist extends StylistBase {
  category: 'HairStylist';
}

export interface SkinStylist extends StylistBase {
  category: 'SkinStylist';
}

export interface NailStylist extends StylistBase {
  category: 'NailStylist';
}

export interface Booking {
  id?: number;
  stylistIds: number[];
  serviceIds: number[];
  totalPrice: number;
  totalDuration: number;
  bookingDate: Date;
}

