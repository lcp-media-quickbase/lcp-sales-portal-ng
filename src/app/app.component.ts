import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NewOrderComponent } from './components/new-order/new-order.component';
import { NewQuoteComponent } from './components/new-quote/new-quote.component';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { QuoteHistoryComponent } from './components/quote-history/quote-history.component';
import { PriceListComponent } from './components/price-list/price-list.component';
import { QuickbaseService } from './services/quickbase.service';
import { StateService } from './services/state.service';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NewOrderComponent,
    NewQuoteComponent,
    OrderHistoryComponent,
    QuoteHistoryComponent,
    PriceListComponent
  ],
  template: `
    <div class="app-container">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        @switch (state.activeTab()) {
          @case ('tab-new-order') { <app-new-order /> }
          @case ('tab-order-history') { <app-order-history /> }
          @case ('tab-new-quote') { <app-new-quote /> }
          @case ('tab-quote-history') { <app-quote-history /> }
          @case ('tab-price-list') { <app-price-list /> }
        }
      </main>
    </div>
  `
})
export class AppComponent implements OnInit {
  qb = inject(QuickbaseService);
  state = inject(StateService);
  theme = inject(ThemeService);

  async ngOnInit() {
    await Promise.all([
      this.loadClients(),
      this.loadProperties(),
      this.loadProducts(),
      this.loadProducts3D()
    ]);
  }

  async loadClients() {
    try {
      const f = this.qb.config.fields.companies;
      const r = await this.qb.queryRecords(
        this.qb.config.tables.companies,
        [f.recordId, f.name, f.ycrmId, f.ycrmName],
        null,
        [{ fieldId: f.ycrmId, order: 'ASC' }],
        true
      );
      this.state.clients.set(r.data.map((rec: any) => ({
        id: rec[f.recordId].value,
        name: rec[f.name]?.value || '',
        ycrmId: rec[f.ycrmId]?.value || '',
        ycrmName: rec[f.ycrmName]?.value || ''
      })));
    } catch (e) {
      console.error('Load clients failed:', e);
    }
  }

  async loadProperties() {
    try {
      const f = this.qb.config.fields.propertiesMaster;
      const r = await this.qb.queryRecords(
        this.qb.config.tables.propertiesMaster,
        [f.recordId, f.propertyName, f.address, f.billingContact, f.billingEmail, f.billingPhone],
        "{12.XEX.''}",
        [{ fieldId: f.propertyName, order: 'ASC' }],
        true
      );
      this.state.properties.set(r.data.map((rec: any) => ({
        id: rec[f.recordId].value,
        name: rec[f.propertyName]?.value || 'Unnamed',
        address: rec[f.address]?.value || '',
        billingContact: rec[f.billingContact]?.value || '',
        billingEmail: rec[f.billingEmail]?.value || '',
        billingPhone: rec[f.billingPhone]?.value || ''
      })));
    } catch (e) {
      console.error('Load properties failed:', e);
    }
  }

  async loadProducts() {
    try {
      const f = this.qb.config.fields.yardiCodes;
      const r = await this.qb.queryRecords(
        this.qb.config.tables.yardiCodes,
        [f.recordId, f.code, f.productDescription, f.retailPrice, f.unitOfMeasure, f.billingFrequency, f.pipelineAssetType],
        null,
        [{ fieldId: f.productDescription, order: 'ASC' }]
      );
      this.state.products.set(r.data.map((rec: any) => ({
        id: rec[f.recordId].value,
        code: rec[f.code]?.value || '',
        name: rec[f.productDescription]?.value || 'Unnamed',
        price: rec[f.retailPrice]?.value || 0,
        unit: rec[f.unitOfMeasure]?.value || 'Each',
        frequency: rec[f.billingFrequency]?.value || 'One-Time',
        assetType: rec[f.pipelineAssetType]?.value || ''
      })));
    } catch (e) {
      console.error('Load products failed:', e);
    }
  }

  async loadProducts3D() {
    try {
      const f = this.qb.config.fields.products3D;
      const r = await this.qb.queryRecords(
        this.qb.config.tables.products,
        [f.recordId, f.productName, f.retailPrice],
        "{12.EX.'3D Services'}",
        [{ fieldId: f.productName, order: 'ASC' }],
        true
      );
      this.state.products3D.set(r.data.map((rec: any) => ({
        id: rec[f.recordId].value,
        name: rec[f.productName]?.value || 'Unnamed',
        price: rec[f.retailPrice]?.value || 0
      })));
    } catch (e) {
      console.error('Load 3D products failed:', e);
    }
  }
}
