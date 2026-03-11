import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class QuickbaseService {
  private tokenCache: Map<string, { token: string; expires: number }> = new Map();
  
  readonly config = {
    version: '1.0.0',
    appId: 'bvvpht7z6',
    tables: {
      orders: 'bvvpht73m',
      orderLineItems: 'bvvpht749',
      quotes3D: 'bvvpht76j',
      lineItems3D: 'bvvpht773',
      properties: 'bvvpht79i',
      products: 'bvdjrfrja',
      companies: 'bvdjrk2qq',
      yardiCodes: 'bvkv6qbt9',
      propertiesMaster: 'bvdjrndec'
    },
    fields: {
      orders: {
        recordId: 3, dateCreated: 1, dateModified: 2, quoteDate: 6, expirationDate: 7,
        salesRepEmail: 8, historyNotes: 9, orderStatus: 10, orderName: 11,
        relatedCompany: 18, companyYcrmId: 19, companyYcrmName: 20, companyName: 21,
        billingContactName: 22, billingContactEmail: 23, billingContactPhone: 24
      },
      orderLineItems: {
        recordId: 3, quantity: 6, total: 7, description: 8, notes: 9, relatedOrder: 10,
        relatedCode: 13, codeId: 14, codeName: 15, codeRetailPrice: 16, codeBillingFrequency: 17, codeUnitOfMeasure: 18
      },
      quotes3D: {
        recordId: 3, dateCreated: 1, dateModified: 2, quoteDate: 6, expirationDate: 7,
        salesRepEmail: 8, historyNotes: 9, quoteStatus: 10, quoteName: 11,
        relatedCompany: 17, companyYcrmId: 18, companyYcrmName: 19, companyName: 20
      },
      lineItems3D: {
        recordId: 3, quantity: 6, total: 7, description: 8, notes: 9, relatedQuote: 10,
        quoteDate: 11, quoteExpirationDate: 12, relatedProduct: 13, productName: 14, productRetailPrice: 15,
        stills: 16, panos: 17
      },
      propertiesMaster: {
        recordId: 3, propertyName: 12, address: 13, street1: 14, street2: 15,
        city: 16, state: 17, postalCode: 18, country: 19, streetAddress: 20,
        billingContact: 21, billingEmail: 22, billingPhone: 23
      },
      companies: { recordId: 3, name: 8, ycrmId: 9, ycrmName: 13 },
      yardiCodes: {
        recordId: 3, code: 6, productDescription: 7, unitOfMeasure: 8,
        retailPrice: 9, billingFrequency: 10, pipelineAssetType: 18
      },
      products3D: { recordId: 3, productType: 12, productName: 13, retailPrice: 16 }
    }
  };

  getRealmHostname(): string {
    if (typeof window !== 'undefined' && window.location.hostname.includes('quickbase.com')) {
      return window.location.hostname;
    }
    return 'lcp360-5583.quickbase.com';
  }

  private async getTempToken(tableId: string): Promise<string> {
    const cached = this.tokenCache.get(tableId);
    if (cached && Date.now() < cached.expires) {
      return cached.token;
    }

    const response = await fetch(`https://api.quickbase.com/v1/auth/temporary/${tableId}`, {
      method: 'GET',
      headers: { 'QB-Realm-Hostname': 'lcpmedia.quickbase.com', 'Content-Type': 'application/json' },
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Auth failed');
    const data = await response.json();
    
    this.tokenCache.set(tableId, { token: data.temporaryAuthorization, expires: Date.now() + 4 * 60 * 1000 });
    return data.temporaryAuthorization;
  }

  async queryRecords(tableId: string, select: number[], where?: string | null, sortBy?: any[], crossApp = false): Promise<any> {
    const token = await this.getTempToken(crossApp ? tableId : this.config.tables.orders);
    const hostname = crossApp ? 'lcpmedia.quickbase.com' : this.getRealmHostname();
    
    const body: any = { from: tableId, select };
    if (where) body.where = where;
    if (sortBy) body.sortBy = sortBy;

    const response = await fetch('https://api.quickbase.com/v1/records/query', {
      method: 'POST',
      headers: {
        'QB-Realm-Hostname': hostname,
        'Authorization': `QB-TEMP-TOKEN ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    return response.json();
  }

  async createRecord(tableId: string, data: Record<number, any>): Promise<any> {
    const token = await this.getTempToken(tableId);
    
    const response = await fetch('https://api.quickbase.com/v1/records', {
      method: 'POST',
      headers: {
        'QB-Realm-Hostname': this.getRealmHostname(),
        'Authorization': `QB-TEMP-TOKEN ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ to: tableId, data: [data] })
    });

    return response.json();
  }
}
