import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-price-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <h1 class="page-title">Price List</h1>
      <p class="page-subtitle">yCRM product codes and pricing</p>
    </div>
    <div class="page-content">
      <div class="card">
        <div class="card-header"><h2 class="card-title">Products & Pricing</h2></div>
        <table class="data-table">
          <thead>
            <tr><th>Code</th><th>Product</th><th>Price</th><th>Unit</th><th>Type</th></tr>
          </thead>
          <tbody>
            @for (p of state.products(); track p.id) {
              <tr>
                <td>{{ p.code }}</td>
                <td>{{ p.name }}</td>
                <td class="text-accent">{{ p.price | currency }}</td>
                <td>{{ p.unit }}</td>
                <td><span class="badge">{{ p.assetType || '-' }}</span></td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class PriceListComponent {
  state = inject(StateService);
}
