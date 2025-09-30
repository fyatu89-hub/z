// FIX: Provided full content for the file to resolve module errors.

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
}

export interface CreditCard {
  name: string;
  number: string;
  expiry: string;
  cvc: string;
}

export interface ShippingInfo {
  fullName: string;
  address: string;
  city: string;
  phone: string;
}

export enum OrderStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled',
}

export interface Order {
  id: number;
  product: Product;
  cardDetails: CreditCard;
  shippingInfo: ShippingInfo;
  date: Date;
  status: OrderStatus;
}

export enum StorefrontView {
  HOME = 'HOME',
  PAGE = 'PAGE',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
}

export enum DashboardView {
  OVERVIEW = 'OVERVIEW',
  ALL_ORDERS = 'ALL_ORDERS',
  PAYMENT_REVIEW = 'PAYMENT_REVIEW',
  PRODUCTS = 'PRODUCTS',
  PAGES = 'PAGES',
  HEADER_MANAGEMENT = 'HEADER_MANAGEMENT',
  FOOTER_MANAGEMENT = 'FOOTER_MANAGEMENT',
  DISCOUNTS = 'DISCOUNTS',
  ADMINS = 'ADMINS',
  SETTINGS = 'SETTINGS',
}

export interface Page {
  id: number;
  title: string;
  slug: string;
  content: string;
}

export interface NavLink {
  id: number;
  text: string;
  pageSlug?: string;
}

export interface FooterLink {
  id: number;
  text: string;
  pageSlug: string;
}

export interface SocialLinks {
  facebook: string;
  twitter: string;
  instagram: string;
}

export interface FooterContent {
  description: string;
  copyright: string;
  socialLinks: SocialLinks;
  quickLinks: FooterLink[];
}

export interface Admin {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Super Admin';
  lastLogin: Date;
}

export interface StoreSettings {
  name: string;
  logoUrl: string;
  faviconUrl: string;
  description: string;
  apiKey: string;
}