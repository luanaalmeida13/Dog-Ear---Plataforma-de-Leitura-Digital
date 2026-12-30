import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Subscription } from '../../Models/subscription';
import { SubscriptionPlan } from '../../Models/subscription-plan';
import { SubscriptionService } from '../../Services/subscription.service';
import { SubscriptionPlanService } from '../../Services/subscription-plan.service';
import { ReaderMenu } from '../reader-menu/reader-menu';
import { errorMessage } from '../../Utils/error-message';

// US042 - pedir a subscrição de um plano, consultar o histórico e cancelar um pedido pendente ou a subscrição ativa
@Component({
  imports: [DatePipe, ReaderMenu],
  selector: 'app-subscriptions-listing',
  styleUrl: './subscriptions-listing.css',
  templateUrl: './subscriptions-listing.html',
})
export class SubscriptionsListing implements OnInit {
  private readonly service = inject(SubscriptionService);
  private readonly planService = inject(SubscriptionPlanService);

  readerId = input.required<string>();      // vem do URL: /leitor/:readerId/subscricoes

  protected readonly allPlans = signal<SubscriptionPlan[] | undefined>(undefined);
  protected readonly allSubscriptions = signal<Subscription[] | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.planService.getActivePlans().subscribe(response => this.allPlans.set(response));
    this.loadSubscriptions();
  }

  loadSubscriptions(): void {
    this.service.getSubscriptions(this.readerId()).subscribe({
      next: response => this.allSubscriptions.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  requestSubscription(plan: SubscriptionPlan): void {
    this.service.requestSubscription(this.readerId(), plan.subscriptionPlanId).subscribe({
      next: () => {
        this.message.set(`Pedido de subscrição do plano "${plan.designation}" registado. Fica pendente até o pagamento ser confirmado.`);
        this.loadSubscriptions();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  cancelSubscription(s: Subscription): void {
    if (!confirm(`Cancelar a subscrição "${s.planDesignation ?? s.planId}" (${s.status})?`)) {
      return;
    }
    this.service.cancelSubscription(this.readerId(), s.id).subscribe({
      next: () => {
        this.message.set('Subscrição cancelada.');
        this.loadSubscriptions();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
