import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { WeddingService } from '../../../../core/services/wedding.service';
import { GuestMessage } from '../../../../core/models/wedding-info.model';

@Component({
  selector: 'app-messages-manager',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './messages-manager.component.html',
  styleUrl: './messages-manager.component.scss'
})
export class MessagesManagerComponent implements OnInit {
  private weddingService = inject(WeddingService);

  messages = signal<GuestMessage[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.weddingService.getMessages().subscribe({
      next: (messages) => {
        this.messages.set(messages);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  delete(msg: GuestMessage): void {
    this.weddingService.deleteMessage(msg.id).subscribe(() => {
      this.messages.update((list) => list.filter((m) => m.id !== msg.id));
    });
  }
}
