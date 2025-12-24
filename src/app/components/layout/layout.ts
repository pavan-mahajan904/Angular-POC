import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule, FormsModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  originFacility = 'HOA1A1-Name';
  userName = 'User Name';
  language = 'EN';
  breadcrumb = 'Dashboard';
  
  menuItems = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: 'dashboard',
      children: []
    },
    {
      label: 'Domestic Air Tags',
      route: '/domestic-air-tags',
      icon: 'flight',
      expanded: true,
      children: [
        { label: 'Create Air Tags', route: '/domestic-air-tags/create', breadcrumb: '2-Create Air Tags' },
        { label: 'View Air Tags', route: '/domestic-air-tags/view', breadcrumb: 'View Air Tags' },
        { label: 'Despatch Summary', route: '/domestic-air-tags/summary', breadcrumb: 'Despatch Summary' }
      ]
    },
    {
      label: 'Flight Despatch Bill (FDB)',
      route: '/fdb',
      icon: 'description',
      expanded: false,
      children: []
    },
    {
      label: 'Administration',
      route: '/administration',
      icon: 'settings',
      expanded: false,
      children: []
    }
  ];

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateBreadcrumb(event.url);
      });
  }

  updateBreadcrumb(url: string): void {
    if (url === '/dashboard' || url === '/') {
      this.breadcrumb = 'Dashboard';
      return;
    }

    // Check all menu items and their children for matching route
    for (const item of this.menuItems) {
      if (item.route === url) {
        this.breadcrumb = item.label;
        return;
      }
      if (item.children) {
        for (const child of item.children) {
          if (child.route === url) {
            this.breadcrumb = child.breadcrumb || child.label;
            return;
          }
        }
      }
    }
    this.breadcrumb = 'Dashboard';
  }

  toggleMenu(item: any): void {
    if (item.children && item.children.length > 0) {
      item.expanded = !item.expanded;
    }
  }

  toggleLanguage(): void {
    this.language = this.language === 'EN' ? 'FR' : 'EN';
  }
}
