import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LangService } from '../../../core/services/lang.service';
import { InfoFormComponent } from './info-form/info-form.component';
import { PhotosManagerComponent } from './photos-manager/photos-manager.component';
import { MessagesManagerComponent } from './messages-manager/messages-manager.component';
import { SettingsComponent } from './settings/settings.component';

type Tab = 'info' | 'photos' | 'messages' | 'settings';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    InfoFormComponent,
    PhotosManagerComponent,
    MessagesManagerComponent,
    SettingsComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  activeTab = signal<Tab>('info');

  constructor(public auth: AuthService, private router: Router, public lang: LangService) {}

  setTab(tab: Tab): void {
    this.activeTab.set(tab);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
