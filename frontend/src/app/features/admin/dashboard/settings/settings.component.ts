import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);

  form = this.fb.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  });

  saving = signal(false);
  successMsg = signal(false);
  errorMsg = signal<string | null>(null);

  submit(): void {
    if (this.form.invalid) return;
    const { currentPassword, newPassword, confirmPassword } = this.form.value;
    if (newPassword !== confirmPassword) {
      this.errorMsg.set('كلمة المرور الجديدة غير متطابقة');
      return;
    }
    this.saving.set(true);
    this.errorMsg.set(null);
    this.successMsg.set(false);
    this.auth.changePassword(currentPassword!, newPassword!).subscribe({
      next: () => {
        this.saving.set(false);
        this.successMsg.set(true);
        this.form.reset();
      },
      error: (err) => {
        this.saving.set(false);
        this.errorMsg.set(err?.error?.message || 'حدث خطأ، حاول تاني');
      }
    });
  }
}
