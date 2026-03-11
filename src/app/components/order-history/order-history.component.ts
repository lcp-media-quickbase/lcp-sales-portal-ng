import { Component } from '@angular/core';
@Component({
  selector: 'app-order-history',
  standalone: true,
  template: `
    <div class="page-header">
      <h1 class="page-title">Order History</h1>
      <p class="page-subtitle">View and manage previous orders</p>
    </div>
    <div class="page-content">
      <div class="card"><div class="card-header"><h2 class="card-title">All Orders</h2></div>
        <p style="padding: 40px; text-align: center; color: var(--text-muted);">Order history coming soon...</p>
      </div>
    </div>
  `
})
export class OrderHistoryComponent {}
