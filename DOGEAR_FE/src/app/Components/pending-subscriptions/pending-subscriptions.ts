import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { PendingSubscription } from '../../Models/pending-subscription';
import { SubscriptionService } from '../../Services/subscription.service';
import { AdminMenu } from '../admin-menu/admin-menu';
import { errorMessage } from '../../Utils/error-message';

// US055 - consultar os pedidos de subscrição pendentes e ativá-los após confirmação do pagamento
@Component({
  imports: [DatePipe, AdminMenu],
  selector: 'app-pending-subscriptions',
  styleUrl: './pending-subscriptions.css',
  templateUrl: './pending-subscriptions.html',
})
export class PendingSubscriptions implements OnInit {
  private readonly service = inject(SubscriptionService);

  protected readonly allPending = signal<PendingSubscription[] | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadPending();
  }

  loadPending(): void {
    this.service.getPendingSubscriptions().subscribe({
      next: response => this.allPending.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // o administrador confirma que recebeu o pagamento antes de ativar
  activate(s: PendingSubscription): void {
    if (!confirm(`Confirma que o pagamento do plano "${s.planDesignation ?? s.planId}" de ${s.readerName} foi recebido?\n\nA subscrição passa a ATIVA.`)) {
      return;
    }
    this.service.activateSubscription(s.readerId, s.id).subscribe({
      next: () => {
        this.message.set(`A subscrição de ${s.readerName} foi ativada.`);
        this.loadPending();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
