import { Injectable, signal } from '@angular/core';

export interface Client {
  id: number;
  name: string;
  ycrmId: string;
  ycrmName: string;
}

export interface Product {
  id: number;
  code?: string;
  name: string;
  price: number;
  unit?: string;
  frequency?: string;
  assetType?: string;
}

export interface Property {
  id: number;
  name: string;
  address: string;
  billingContact?: string;
  billingEmail?: string;
  billingPhone?: string;
}

export interface LineItem {
  id: number;
  productId: number | null;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
  description?: string;
  stills?: number;
  panos?: number;
}

export interface OrderProperty {
  propertyId: number;
  property: Property;
  lineItems: LineItem[];
  billingContact: string;
  billingEmail: string;
  billingPhone: string;
}

@Injectable({ providedIn: 'root' })
export class StateService {
  clients = signal<Client[]>([]);
  products = signal<Product[]>([]);
  products3D = signal<Product[]>([]);
  properties = signal<Property[]>([]);
  
  selectedClient = signal<Client | null>(null);
  orderProperties = signal<OrderProperty[]>([]);
  quoteProperties = signal<OrderProperty[]>([]);
  
  activeTab = signal<string>('tab-new-order');
  
  private lineItemCounter = 0;

  nextLineItemId(): number {
    return ++this.lineItemCounter;
  }

  resetLineItemCounter(): void {
    this.lineItemCounter = 0;
  }
}
