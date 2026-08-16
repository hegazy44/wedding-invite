import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WeddingService } from '../../../core/services/wedding.service';
import { LangService } from '../../../core/services/lang.service';
import { GuestMessage } from '../../../core/models/wedding-info.model';

@Component({
  selector: 'app-guestbook',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './guestbook.component.html',
  styleUrl: './guestbook.component.scss'
})
export class GuestbookComponent implements OnInit {
  private fb = inject(FormBuilder);
  private weddingService = inject(WeddingService);
  lang = inject(LangService);

  form = this.fb.group({
    guestName: ['', [Validators.required, Validators.maxLength(100)]],
    message: ['', [Validators.required, Validators.maxLength(500)]]
  });

  messages = signal<GuestMessage[]>([]);
  loading = signal(true);
  submitting = signal(false);
  submitted = signal(false);
  errorMsg = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.weddingService.getMessages().subscribe({
      next: (messages) => {
        this.messages.set(messages);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.submitting.set(true);
    this.errorMsg.set(null);
    const { guestName, message } = this.form.value;
    this.weddingService.postMessage(guestName!, message!).subscribe({
      next: (created) => {
        this.messages.update((list) => [created, ...list]);
        this.form.reset();
        this.submitting.set(false);
        this.submitted.set(true);
        setTimeout(() => this.submitted.set(false), 3000);
      },
      error: () => {
        this.submitting.set(false);
        this.errorMsg.set(
          this.lang.isAr() ? 'حصل خطأ، حاول تاني' : 'Something went wrong, please try again'
        );
      }
    });
  }
}
