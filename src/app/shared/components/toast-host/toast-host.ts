import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../icon/icon';

/** Fixed toast stack. Every user-facing message in the app appears here only. */
@Component({
  selector: 'app-toast-host',
  imports: [IconComponent],
  templateUrl: './toast-host.html',
  styleUrl: './toast-host.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastHostComponent {
  private readonly toastService = inject(ToastService);

  /** Live list of visible messages. */
  protected readonly toasts = this.toastService.toasts;

  /** Removes a message when its close button is pressed. */
  protected dismiss(id: number): void {
    this.toastService.dismiss(id);
  }
}
