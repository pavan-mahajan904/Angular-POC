import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  quickActions = [
    { label: 'Create Air Tags', route: '/domestic-air-tags/create', icon: '✈️' },
    { label: 'View Air Tags', route: '/domestic-air-tags/view', icon: '📋' },
    { label: 'Despatch Summary', route: '/domestic-air-tags/summary', icon: '📊' },
  ];
}
