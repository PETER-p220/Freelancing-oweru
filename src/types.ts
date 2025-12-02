export type UserRole = "client" | "professional" | "storeOwner" | "admin";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  rating: number;
  location: string;
  skills?: string[];
}

export interface Job {
  id: string;
  title: string;
  clientId: string;
  description: string;
  budget: string;
  timeline: string;
  location: string;
  category: string;
  status: "open" | "in_progress" | "completed";
}

export interface Bid {
  id: string;
  jobId: string;
  professionalId: string;
  price: string;
  timeline: string;
  message: string;
  accepted?: boolean;
}

export interface Store {
  id: string;
  ownerId: string;
  name: string;
  address: string;
  phone: string;
  specialization: string;
  latitude: number;
  longitude: number;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  type: string;
  price: string;
  location: string;
  amenities?: string[];
  imageUrl?: string;
}

export interface Message {
  id: string;
  fromUserId: string;
  toUserId: string;
  jobId?: string;
  content: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  jobId: string;
  clientId: string;
  professionalId: string;
  amount: string;
  status: "in_escrow" | "released" | "refunded";
}

export interface Review {
  id: string;
  fromUserId: string;
  toUserId: string;
  jobId?: string;
  rating: number;
  comment: string;
}


