import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reader } from '../../Models/reader';
import { SubscriptionPlan } from '../../Models/subscription-plan';
import { ReaderService } from '../../Services/reader.service';
import { SubscriptionPlanService } from '../../Services/subscription-plan.service';
import { PublicMenu } from '../public-menu/public-menu';
import { errorMessage } from '../../Utils/error-message';

// US040 - consultar os planos de subscrição ativos e registar-se como leitor
@Component({
  imports: [RouterLink, PublicMenu],
  selector: 'app-reader-registration',
  styleUrl: './reader-registration.css',
  templateUrl: './reader-registration.html',
})
export class ReaderRegistration implements OnInit {
  private readonly service = inject(ReaderService);
  private readonly planService = inject(SubscriptionPlanService);

  protected readonly allPlans = signal<SubscriptionPlan[] | undefined>(undefined);
  protected readonly theNewReader = signal<Reader | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.planService.getActivePlans().subscribe({
      next: response => this.allPlans.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // US057 - a palavra-passe serve depois para iniciar sessão
  register(name: string, email: string, birthDate: string, password: string): void {
    this.service.createReader(name, email, birthDate, password).subscribe({
      next: response => {
        this.theNewReader.set(response);
        this.message.set(`Bem-vindo(a), ${response.name}! O seu registo como leitor foi concluído.`);
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
