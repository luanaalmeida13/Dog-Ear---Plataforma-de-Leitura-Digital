import { Component, input, linkedSignal, output } from '@angular/core';
import { SubscriptionPlanData, SubscriptionPlanDetail } from '../../Models/subscription-plan';
import { PublicationType } from '../../Models/publication-type';

// US054 - formulário para registar (plan = null) ou alterar um plano de subscrição
@Component({
  imports: [],
  selector: 'app-subscription-plan-form',
  styleUrl: './subscription-plan-form.css',
  templateUrl: './subscription-plan-form.html',
})
export class SubscriptionPlanForm {
  plan = input<SubscriptionPlanDetail | null>(null);
  activeTypes = input<PublicationType[]>([]);     // só os tipos ativos podem ser incluídos num plano

  readonly saved = output<SubscriptionPlanData>();
  readonly cancelled = output<void>();

  // tipos escolhidos; recomeçam com os do plano sempre que se escolhe outro plano
  protected readonly selectedTypeIds = linkedSignal(() => this.plan()?.publicationTypes.map(t => t.publicationTypeId) ?? []);

  toggleType(id: number, checked: boolean): void {
    this.selectedTypeIds.update(ids => checked ? [...ids, id] : ids.filter(i => i !== id));
  }

  submit(code: string, designation: string, price: string, duration: string, maxPublications: string): void {
    this.saved.emit({
      code: code.trim(),
      designation: designation.trim(),
      price: Number(price),
      duration,
      maxPublications: maxPublications.trim() === '' ? null : Number(maxPublications),   // vazio -> ilimitado
      publicationTypeIds: this.selectedTypeIds()
    });
  }
}
