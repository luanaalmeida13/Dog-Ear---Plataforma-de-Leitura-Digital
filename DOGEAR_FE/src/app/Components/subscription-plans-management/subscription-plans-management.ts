import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { SubscriptionPlanData, SubscriptionPlanDetail, SubscriptionPlanListItem } from '../../Models/subscription-plan';
import { PublicationType } from '../../Models/publication-type';
import { SubscriptionPlanService } from '../../Services/subscription-plan.service';
import { PublicationTypeService } from '../../Services/publication-type.service';
import { AdminMenu } from '../admin-menu/admin-menu';
import { SubscriptionPlanForm } from '../subscription-plan-form/subscription-plan-form';
import { errorMessage } from '../../Utils/error-message';

// US054 - o administrador gere os planos de subscrição (registar, alterar, ativar e inativar)
@Component({
  imports: [AdminMenu, SubscriptionPlanForm],
  selector: 'app-subscription-plans-management',
  styleUrl: './subscription-plans-management.css',
  templateUrl: './subscription-plans-management.html',
})
export class SubscriptionPlansManagement implements OnInit {
  private readonly service = inject(SubscriptionPlanService);
  private readonly typeService = inject(PublicationTypeService);

  protected readonly allPlans = signal<SubscriptionPlanListItem[] | undefined>(undefined);
  protected readonly allTypes = signal<PublicationType[]>([]);
  protected readonly activeTypes = computed(() => this.allTypes().filter(t => t.isActive));
  // undefined -> formulário fechado; null -> novo plano; objeto -> plano a alterar
  protected readonly theSelectedPlan = signal<SubscriptionPlanDetail | null | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.typeService.getAllPublicationTypes().subscribe(response => this.allTypes.set(response));
    this.loadPlans();
  }

  loadPlans(): void {
    this.service.getAllPlans().subscribe({
      next: response => this.allPlans.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  newPlan(): void {
    this.theSelectedPlan.set(null);
  }

  setSelectedPlan(p: SubscriptionPlanListItem): void {
    this.service.getPlanById(p.subscriptionPlanId).subscribe({
      next: response => this.theSelectedPlan.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  savePlan(data: SubscriptionPlanData): void {
    const selected = this.theSelectedPlan();
    const request = selected
      ? this.service.updatePlan(selected.subscriptionPlanId, data)
      : this.service.createPlan(data);
    request.subscribe({
      next: p => this.done(`Plano "${p.designation}" ${selected ? 'alterado' : 'registado'}.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  toggleStatus(p: SubscriptionPlanListItem): void {
    this.service.setPlanStatus(p.subscriptionPlanId, !p.isActive).subscribe({
      next: r => this.done(`Plano "${r.designation}" ${r.isActive ? 'ativado' : 'inativado'}.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  private done(text: string): void {
    this.message.set(text);
    this.theSelectedPlan.set(undefined);
    this.loadPlans();
  }
}
