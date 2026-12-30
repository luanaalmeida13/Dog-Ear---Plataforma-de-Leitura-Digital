import { Component, OnInit, effect, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Publication } from '../../Models/publication';
import { PublicationListing } from '../../Models/publication-listing';
import { PublicationService } from '../../Services/publication.service';
import { PublisherMenu } from '../publisher-menu/publisher-menu';
import { errorMessage } from '../../Utils/error-message';

// estados das publicações no CATALOGO_BE e o nome que a editora vê
const STATUS_LABELS: Record<string, string> = {
  Submitted: 'SUBMETIDA',
  Published: 'PUBLICADA',
  Rejected: 'REJEITADA',
  Withdrawn: 'RETIRADA',
};

// US050 - listar as publicações da editora por estado, ver o motivo das rejeições, corrigir e voltar a submeter
// as rejeitadas, pedir alterações às publicadas e retirá-las do catálogo
@Component({
  imports: [PublisherMenu, RouterLink, DatePipe],
  selector: 'app-publisher-publications',
  styleUrl: './publisher-publications.css',
  templateUrl: './publisher-publications.html',
})
export class PublisherPublications implements OnInit {
  private readonly service = inject(PublicationService);

  publisherId = input.required<string>();     // vem do URL: /editora/:publisherId/publicacoes

  protected readonly statuses = Object.keys(STATUS_LABELS);
  protected readonly allPublications = signal<PublicationListing[] | undefined>(undefined);
  protected readonly status = signal('');
  protected readonly changing = signal<Publication | undefined>(undefined);    // publicada com o pedido de alteração aberto
  protected readonly message = signal('', { equal: () => false });   // repetir o mesmo aviso também volta a subir a página

  constructor() {
    // sempre que aparece um aviso, sobe ao topo da página para o utilizador o ver
    effect(() => {
      if (this.message()) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  ngOnInit(): void {
    this.loadPublications();
  }

  statusLabel(status: string): string {
    return STATUS_LABELS[status] ?? status;
  }

  setStatus(status: string): void {
    this.status.set(status);
    this.loadPublications();
  }

  loadPublications(): void {
    this.service.getPublications(this.publisherId(), this.status()).subscribe({
      next: response => this.allPublications.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // abre o pedido de alteração com o título e a sinopse atuais (a lista não traz a sinopse, por isso vai buscar o detalhe)
  openChangeRequest(p: PublicationListing): void {
    this.service.getPublication(p.publicationId).subscribe({
      next: response => this.changing.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  closeChangeRequest(): void {
    this.changing.set(undefined);
  }

  // só o título e a sinopse podem ser alterados; os dois são obrigatórios e pelo menos um tem de mudar
  requestChange(title: string, synopsis: string): void {
    const p = this.changing();
    if (!p) {
      return;
    }
    const proposedTitle = title.trim();
    const proposedSynopsis = synopsis.trim();

    if (!proposedTitle || !proposedSynopsis) {
      this.message.set('O título e a sinopse são obrigatórios.');
      return;
    }
    if (proposedTitle === p.title && proposedSynopsis === p.synopsis) {
      this.message.set('Altere o título ou a sinopse antes de enviar o pedido.');
      return;
    }

    this.service.requestChange(p.publicationId, { proposedTitle, proposedSynopsis }).subscribe({
      next: response => {
        this.message.set(`"${p.title}": ${response.message} Fica a aguardar a decisão do curador.`);
        this.changing.set(undefined);
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  // pede confirmação; o CATALOGO_BE recusa se a publicação estiver na biblioteca de algum leitor
  retirePublication(p: PublicationListing): void {
    if (!confirm(`Retirar "${p.title}" do catálogo?\n\nA publicação deixa de estar disponível para os leitores e não pode voltar a ser publicada.`)) {
      return;
    }
    this.service.retirePublication(p.publicationId).subscribe({
      next: response => {
        this.message.set(`"${p.title}": ${response.message}`);
        if (this.changing()?.publicationId === p.publicationId) {
          this.changing.set(undefined);
        }
        this.loadPublications();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
