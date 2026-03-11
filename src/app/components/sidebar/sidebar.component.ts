import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../../services/state.service';
import { ThemeService } from '../../services/theme.service';
import { QuickbaseService } from '../../services/quickbase.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo">
          <div class="logo-mark">LCP</div>
          <span class="logo-text">Sales Portal</span>
        </div>
        <button class="theme-toggle" (click)="theme.toggle()" [title]="theme.theme() === 'dark' ? 'Light mode' : 'Dark mode'">
          @if (theme.theme() === 'dark') {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
              <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
          } @else {
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          }
        </button>
      </div>
      
      <nav class="sidebar-nav">
        <div class="nav-section">
          <div class="nav-section-title">Orders</div>
          <a class="nav-item" [class.active]="state.activeTab() === 'tab-new-order'" (click)="state.activeTab.set('tab-new-order')">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            <span>New Order</span>
          </a>
          <a class="nav-item" [class.active]="state.activeTab() === 'tab-order-history'" (click)="state.activeTab.set('tab-order-history')">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            <span>Order History</span>
          </a>
        </div>
        
        <div class="nav-section">
          <div class="nav-section-title">3D Quotes</div>
          <a class="nav-item" [class.active]="state.activeTab() === 'tab-new-quote'" (click)="state.activeTab.set('tab-new-quote')">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
            <span>New 3D Quote</span>
          </a>
          <a class="nav-item" [class.active]="state.activeTab() === 'tab-quote-history'" (click)="state.activeTab.set('tab-quote-history')">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>Quote History</span>
          </a>
        </div>
        
        <div class="nav-section">
          <div class="nav-section-title">Reference</div>
          <a class="nav-item" [class.active]="state.activeTab() === 'tab-price-list'" (click)="state.activeTab.set('tab-price-list')">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span>Price List</span>
          </a>
        </div>
      </nav>
      
      <div class="sidebar-footer">
        <div class="version-badge">v{{ qb.config.version }}</div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  state = inject(StateService);
  theme = inject(ThemeService);
  qb = inject(QuickbaseService);
}
