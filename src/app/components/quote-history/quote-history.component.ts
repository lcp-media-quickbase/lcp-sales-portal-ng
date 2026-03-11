import { Component } from '@angular/core';
@Component({
  selector: 'app-quote-history',
  standalone: true,
  template: `
    <div class="page-header">
      <h1 class="page-title">3D Quote History</h1>
      <p class="page-subtitle">View and manage previous 3D quotes</p>
    </div>
    <div class="page-content">
      <div class="card"><div class="card-header"><h2 class="card-title">All Quotes</h2></div>
        <p style="padding: 40px; text-align: center; color: var(--text-muted);">Quote history coming soon...</p>
      </div>
    </div>
  `
})
export class QuoteHistoryComponent {}
