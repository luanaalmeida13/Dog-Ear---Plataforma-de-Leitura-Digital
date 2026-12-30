import { Component, OnInit, inject, input, signal } from '@angular/core';
import { LibraryItem } from '../../Models/library-item';
import { Shelf } from '../../Models/shelf';
import { LibraryService } from '../../Services/library.service';
import { ShelfService } from '../../Services/shelf.service';
import { ReaderMenu } from '../reader-menu/reader-menu';
import { errorMessage } from '../../Utils/error-message';
import { RouterLink } from '@angular/router';

// US044 - consultar a biblioteca pessoal com o progresso, filtrar por estado de leitura ou estante e remover publicações
@Component({
  imports: [ReaderMenu, RouterLink],
  selector: 'app-library-listing',
  styleUrl: './library-listing.css',
  templateUrl: './library-listing.html',
})
export class LibraryListing implements OnInit {
  private readonly service = inject(LibraryService);
  private readonly shelfService = inject(ShelfService);

  readerId = input.required<string>();      // vem do URL: /leitor/:readerId/biblioteca

  protected readonly readingStatuses = ['POR LER', 'EM LEITURA', 'CONCLUÍDA'];
  protected readonly allItems = signal<LibraryItem[] | undefined>(undefined);
  protected readonly allShelves = signal<Shelf[]>([]);
  protected readonly readingStatus = signal('');
  protected readonly shelfId = signal('');
  protected readonly message = signal('');

  ngOnInit(): void {
    this.shelfService.getShelves(this.readerId()).subscribe(response => this.allShelves.set(response));
    this.loadLibrary();
  }

  setReadingStatus(readingStatus: string): void {
    this.readingStatus.set(readingStatus);
    this.loadLibrary();
  }

  setShelf(shelfId: string): void {
    this.shelfId.set(shelfId);
    this.loadLibrary();
  }

  loadLibrary(): void {
    this.service.getLibrary(this.readerId(), this.readingStatus(), this.shelfId()).subscribe({
      next: response => this.allItems.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // pede confirmação e avisa que as anotações da publicação também são eliminadas
  removePublication(i: LibraryItem): void {
    if (!confirm(`Remover "${i.title}" da biblioteca?\n\nAtenção: os marcadores, destaques e notas desta publicação serão eliminados e ela será retirada das estantes.`)) {
      return;
    }
    this.service.removePublication(this.readerId(), i.publicationId).subscribe({
      next: () => {
        this.message.set(`"${i.title}" foi removida da biblioteca.`);
        this.loadLibrary();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
