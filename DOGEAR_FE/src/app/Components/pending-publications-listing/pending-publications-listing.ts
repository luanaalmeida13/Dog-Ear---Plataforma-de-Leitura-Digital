import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { PendingChangeRequest, PendingPublication, PendingTasks } from '../../Models/pending-tasks';
import { Publication } from '../../Models/publication';
import { CuratorService } from '../../Services/curator.service';
import { CuratorMenu } from '../curator-menu/curator-menu';
import { PublicationReview } from '../publication-review/publication-review';
import { ChangeRequestComparison } from '../change-request-comparison/change-request-comparison';
import { errorMessage } from '../../Utils/error-message';

// US052 - consultar as publicações e os pedidos de alteração pendentes e aprová-los ou rejeitá-los com indicação do motivo;
// nos pedidos de alteração, a versão atual e a versão proposta são apresentadas lado a lado
@Component({
  imports: [DatePipe, CuratorMenu, PublicationReview, ChangeRequestComparison],
  selector: 'app-pending-publications-listing',
  styleUrl: './pending-publications-listing.css',
  templateUrl: './pending-publications-listing.html',
})
export class PendingPublicationsListing implements OnInit {
  private readonly service = inject(CuratorService);

  curatorId = input.required<string>();     // vem do URL: /curador/:curatorId/publicacoes

  protected readonly pendingTasks = signal<PendingTasks | undefined>(undefined);
  protected readonly theSelectedPublication = signal<Publication | undefined>(undefined);
  protected readonly theSelectedRequest = signal<PendingChangeRequest | undefined>(undefined);
  protected readonly theCurrentVersion = signal<Publication | undefined>(undefined);   // versão atual da publicação do pedido
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadPendingTasks();
  }

  loadPendingTasks(): void {
    this.service.getPendingTasks().subscribe({
      next: response => this.pendingTasks.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  setSelectedPublication(p: PendingPublication): void {
    this.theSelectedRequest.set(undefined);
    this.service.getPublicationById(p.publicationId).subscribe({
      next: response => this.theSelectedPublication.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  setSelectedRequest(r: PendingChangeRequest): void {
    this.theSelectedPublication.set(undefined);
    this.service.getPublicationById(r.publicationId).subscribe({
      next: response => {
        this.theCurrentVersion.set(response);
        this.theSelectedRequest.set(r);
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  approvePublication(p: Publication): void {
    this.service.approvePublication(p.publicationId, Number(this.curatorId())).subscribe({
      next: () => this.done(`Publicação "${p.title}" aprovada e publicada no catálogo.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  rejectPublication(p: Publication, reason: string): void {
    if (!reason.trim()) {
      this.message.set('Indique o motivo da rejeição.');
      return;
    }
    this.service.rejectPublication(p.publicationId, reason.trim()).subscribe({
      next: () => this.done(`Publicação "${p.title}" rejeitada.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  approveRequest(r: PendingChangeRequest): void {
    this.service.approveChangeRequest(r.requestId, Number(this.curatorId())).subscribe({
      next: () => this.done(`Pedido de alteração de "${r.originalTitle}" aprovado.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  rejectRequest(r: PendingChangeRequest, reason: string): void {
    if (!reason.trim()) {
      this.message.set('Indique o motivo da rejeição.');
      return;
    }
    this.service.rejectChangeRequest(r.requestId, reason.trim()).subscribe({
      next: () => this.done(`Pedido de alteração de "${r.originalTitle}" rejeitado.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  private done(text: string): void {
    this.message.set(text);
    this.theSelectedPublication.set(undefined);
    this.theSelectedRequest.set(undefined);
    this.theCurrentVersion.set(undefined);
    this.loadPendingTasks();
  }
}
