import { Component } from '@angular/core';
@Component({
  selector: 'app-new-quote',
  standalone: true,
  template: `
    <div class="page-header">
      <h1 class="page-title">Create New 3D Quote</h1>
      <p class="page-subtitle">Build a 3D product quote for your client</p>
    </div>
    <div class="page-content">
      <div class="card"><div class="card-header"><h2 class="card-title">Quote Details</h2></div>
        <p style="padding: 40px; text-align: center; color: var(--text-muted);">Quote form coming soon...</p>
      </div>
    </div>
  `
})
export class NewQuoteComponent {}
