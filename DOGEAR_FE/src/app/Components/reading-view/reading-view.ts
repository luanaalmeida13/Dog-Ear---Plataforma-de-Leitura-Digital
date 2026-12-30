import { Component, OnInit, inject, input, numberAttribute, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Page } from '../../Models/page';
import { ReadingService } from '../../Services/reading.service';
import { CatalogService } from '../../Services/catalog.service';
import { ReaderMenu } from '../reader-menu/reader-menu';
import { ReadingAnnotations } from '../reading-annotations/reading-annotations';
import { errorMessage } from '../../Utils/error-message';
import { ReaderReview } from '../reader-review/reader-review';

// US046 - ler uma página de uma publicação e navegar para a página seguinte ou anterior
// US047 - anotações (marcadores, destaques e notas) por baixo da página, e ir para a posição de cada uma
// US048 - quando a leitura está CONCLUÍDA, aparece a avaliação do leitor
@Component({
  imports: [ReaderMenu, RouterLink, ReadingAnnotations, ReaderReview],
  selector: 'app-reading-view',
  styleUrl: './reading-view.css',
  templateUrl: './reading-view.html',
})
export class ReadingView implements OnInit {
  private readonly service = inject(ReadingService);
  private readonly catalogService = inject(CatalogService);

  readerId = input.required<string>();                                    // vem do URL: /leitor/:readerId/...
  publicationId = input.required({ transform: numberAttribute });         // vem do URL: .../biblioteca/:publicationId/ler

  protected readonly thePage = signal<Page | undefined>(undefined);
  protected readonly message = signal('');
  protected readonly allowsHighlights = signal(false);   // US047 - o tipo da publicação admite destaques?
  protected readonly isAudio = signal(false);            // audiolivro: a posição é em minutos e não em páginas

  // ao abrir o ecrã, mostra a página onde o leitor ficou (sem avançar)
  ngOnInit(): void {
    this.showPage(this.service.getCurrentPage(this.readerId(), this.publicationId()));

    // US047 - o detalhe do catálogo diz se o tipo da publicação admite destaques;
    // se não for possível saber, a opção de destaques fica escondida
    this.catalogService.getPublicationById(this.publicationId()).subscribe({
      next: response => {
        this.allowsHighlights.set(response.allowsHighlights);
        this.isAudio.set(response.extensionUnit === 'Minute');
      },
      error: () => this.allowsHighlights.set(false)
    });
  }

  nextPage(): void {
    this.showPage(this.service.readNextPage(this.readerId(), this.publicationId()));
  }

  previousPage(): void {
    this.showPage(this.service.readPreviousPage(this.readerId(), this.publicationId()));
  }

  // US047 - ir para a posição de um marcador, destaque ou nota (pedido feito pelas anotações)
  goToPosition(position: number): void {
    this.showPage(this.service.readPageAt(this.readerId(), this.publicationId(), position));
  }

  // faz o pedido e mostra a página devolvida (ou a mensagem de erro)
  private showPage(request: Observable<Page>): void {
    this.message.set('');
    request.subscribe({
      next: response => this.thePage.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }
}