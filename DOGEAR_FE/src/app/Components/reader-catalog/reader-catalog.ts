import { Component, OnInit, inject, input, signal } from '@angular/core';
import { CatalogPage } from '../../Models/catalog-page';
import { CatalogItem } from '../../Models/catalog-item';
import { CatalogService } from '../../Services/catalog.service';
import { LibraryService } from '../../Services/library.service';
import { SubscriptionService } from '../../Services/subscription.service';
import { ReaderMenu } from '../reader-menu/reader-menu';
import { errorMessage } from '../../Utils/error-message';

// US043 - ver no catálogo quais as publicações incluídas no plano do leitor e adicioná-las à biblioteca pessoal
@Component({
  imports: [ReaderMenu],
  selector: 'app-reader-catalog',
  styleUrl: './reader-catalog.css',
  templateUrl: './reader-catalog.html',
})
export class ReaderCatalog implements OnInit {
  private readonly service = inject(CatalogService);
  private readonly libraryService = inject(LibraryService);
  private readonly subscriptionService = inject(SubscriptionService);

  readerId = input.required<string>();      // vem do URL: /leitor/:readerId/catalogo

  protected readonly thePage = signal<CatalogPage | undefined>(undefined);
  protected readonly hasActiveSubscription = signal(false);
  protected readonly libraryIds = signal<number[]>([]);    // publicações que já estão na biblioteca
  protected readonly title = signal('');
  protected readonly message = signal('');

  ngOnInit(): void {
    this.subscriptionService.getActiveSubscription(this.readerId()).subscribe(response => this.hasActiveSubscription.set(response !== null));
    this.search('', 1);
    this.loadLibraryIds();
  }

  search(title: string, page: number): void {
    this.title.set(title);
    this.service.searchForReader(this.readerId(), title, page).subscribe({
      next: response => this.thePage.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  loadLibraryIds(): void {
    this.libraryService.getLibrary(this.readerId(), '', '').subscribe({
      next: response => this.libraryIds.set(response.map(i => i.publicationId)),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // quando não é possível adicionar, o motivo vem da LEITURA_BE (tipo não incluído, limite atingido, subscrição inativa)
  addToLibrary(p: CatalogItem): void {
    this.libraryService.addPublication(this.readerId(), p.publicationId).subscribe({
      next: () => {
        this.message.set(`"${p.title}" foi adicionada à sua biblioteca.`);
        this.loadLibraryIds();
      },
      error: e => this.message.set(`Não foi possível adicionar "${p.title}": ${errorMessage(e)}`)
    });
  }
}
