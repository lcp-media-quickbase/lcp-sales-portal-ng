import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StateService } from '../../services/state.service';
import { QuickbaseService } from '../../services/quickbase.service';

@Component({
  selector: 'app-new-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <h1 class="page-title">Create New Order</h1>
      <p class="page-subtitle">Build an order with products and property details</p>
    </div>
    <div class="page-content">
      <div class="card">
        <div class="card-header"><h2 class="card-title">Order Details</h2></div>
        <div class="form-row">
          <div class="form-col-left">
            <div class="form-group">
              <label class="form-label required">Client / Company</label>
              <div class="client-selector" (click)="toggleDropdown()">
                <div class="client-selector-input">
                  <span>{{ state.selectedClient()?.name || 'Select a client...' }}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
                @if (dropdownOpen) {
                  <div class="client-selector-dropdown open">
                    <div class="client-search">
                      <input type="text" placeholder="Search clients..." [(ngModel)]="searchTerm" (input)="filterClients()">
                    </div>
                    <div class="client-list">
                      @for (client of filteredClients; track client.id) {
                        <div class="client-option" (click)="selectClient(client); $event.stopPropagation()">
                          <div class="client-name">{{ client.name }}</div>
                          <div class="client-id">{{ client.ycrmId }}</div>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>
            <div class="form-group">
              <label class="form-label required">Sales Rep Email</label>
              <input type="email" class="form-input" [(ngModel)]="salesEmail" placeholder="you@lcpmedia.com">
            </div>
          </div>
          <div class="form-col-right">
            <div class="form-group" style="flex: 1; display: flex; flex-direction: column;">
              <label class="form-label">Notes</label>
              <div class="rich-text-container">
                <div class="rich-text-toolbar">
                  <button type="button" class="rich-text-btn" (click)="execCommand('bold')" title="Bold"><b>B</b></button>
                  <button type="button" class="rich-text-btn" (click)="execCommand('italic')" title="Italic"><i>I</i></button>
                  <button type="button" class="rich-text-btn" (click)="execCommand('underline')" title="Underline"><u>U</u></button>
                </div>
                <div class="rich-text-editor" contenteditable="true" #notesEditor></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Properties & Line Items</h2>
          <button class="btn btn-secondary btn-sm" (click)="addProperty()">+ Add Property</button>
        </div>
        <div class="properties-container">
          @if (state.orderProperties().length === 0) {
            <div class="empty-state">
              <p>No properties added yet</p>
              <p class="text-muted">Click "Add Property" to get started</p>
            </div>
          } @else {
            @for (op of state.orderProperties(); track op.propertyId) {
              <div class="property-group">
                <div class="property-group-header">
                  <div class="property-group-info">
                    <div class="property-group-name">{{ op.property.name }}</div>
                    <div class="property-group-address">{{ op.property.address }}</div>
                  </div>
                  <button class="btn btn-ghost btn-sm" (click)="removeProperty(op.propertyId)">×</button>
                </div>
                <div class="property-group-body">
                  <p class="text-muted">Line items coming soon...</p>
                </div>
              </div>
            }
          }
        </div>
      </div>
      
      <div class="form-actions">
        <button class="btn btn-secondary" (click)="reset()">Reset</button>
        <button class="btn btn-primary" (click)="save()">Save Order</button>
      </div>
    </div>
  `
})
export class NewOrderComponent {
  state = inject(StateService);
  qb = inject(QuickbaseService);
  
  dropdownOpen = false;
  searchTerm = '';
  salesEmail = '';
  filteredClients: any[] = [];

  ngOnInit() {
    this.filteredClients = this.state.clients();
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
    this.filteredClients = this.state.clients();
  }

  filterClients() {
    const term = this.searchTerm.toLowerCase();
    this.filteredClients = this.state.clients().filter(c => 
      c.name.toLowerCase().includes(term) || c.ycrmId.toLowerCase().includes(term)
    );
  }

  selectClient(client: any) {
    this.state.selectedClient.set(client);
    this.dropdownOpen = false;
  }

  execCommand(cmd: string) {
    document.execCommand(cmd, false);
  }

  addProperty() {
    // TODO: Open property selector modal
  }

  removeProperty(id: number) {
    this.state.orderProperties.update(props => props.filter(p => p.propertyId !== id));
  }

  reset() {
    this.state.selectedClient.set(null);
    this.state.orderProperties.set([]);
    this.salesEmail = '';
  }

  save() {
    // TODO: Implement save
    alert('Save order - coming soon');
  }
}
