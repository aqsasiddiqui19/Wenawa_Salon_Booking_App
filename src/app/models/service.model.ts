
// export interface Service{
//   id:string,
//   name: string;
//   description:string;
//   image:string;
//   duration: number; 
//   price: number;
//   category: string;
// }

// export interface hairService{
//   id:string,
//   name: string;
//   description:string;
//   image:string;
//   duration: number; 
//   price: number;
//   category: 'Hair';
// }

// export interface skinService {
//   id:string,
//   name: string;
//   description:string;
//   image:string;
//   duration: number; 
//   price: number;
//   category: 'Skin';
// }

// export interface nailService {
//   id:string,
//   name: string;
//   description:string;
//   image:string;
//   duration: number; 
//   price: number;
//   category: 'Nail';
// }


export interface ServiceBase {
  id: number;
  name: string;
  description: string;
  image: string;
  duration: number;
  price: number;
  booked?: boolean;
  limit: number; // Max allowed bookings for this service
  count?: number; 
  quantity: number;
}

export interface Service extends ServiceBase {
  category: string;
}

export interface HairService extends ServiceBase {
  category: 'Hair';
}

export interface SkinService extends ServiceBase {
  category: 'Skin';
}

export interface NailService extends ServiceBase {
  category: 'Nail';
}

export interface Booking {
  id?: number;
  stylistIds: number[];
  serviceIds: number[];
  totalPrice: number;
  totalDuration: number;
  bookingDate: Date;
}



