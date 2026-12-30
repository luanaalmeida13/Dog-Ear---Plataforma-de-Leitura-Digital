import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Shelf } from '../../Models/shelf';
import { LibraryItem } from '../../Models/library-item';
import { ShelfService } from '../../Services/shelf.service';
import { LibraryService } from '../../Services/library.service';
import { ReaderMenu } from '../reader-menu/reader-menu';
import { errorMessage } from '../../Utils/error-message';

// US045 - criar, renomear e eliminar estantes pessoais e organizar nelas as publicações da biblioteca
@Component({
  imports: [ReaderMenu],
  selector: 'app-shelves-listing',
  styleUrl: './shelves-listing.css',
  templateUrl: './shelves-listing.html',
})
export class ShelvesListing implements OnInit {
  private readonly service = inject(ShelfService);
  private readonly libraryService = inject(LibraryService);

  readerId = input.required<string>();      // vem do URL: /leitor/:readerId/estantes

  protected readonly allShelves = signal<Shelf[] | undefined>(undefined);
  protected readonly libraryItems = signal<LibraryItem[]>([]);     // para escolher as publicações a pôr nas estantes
  protected readonly message = signal('');

  ngOnInit(): void {
    this.libraryService.getLibrary(this.readerId(), '', '').subscribe(response => this.libraryItems.set(response));
    this.loadShelves();
  }

  loadShelves(): void {
    this.service.getShelves(this.readerId()).subscribe({
      next: response => this.allShelves.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  titleOf(publicationId: number): string {
    return this.libraryItems().find(i => i.publicationId === publicationId)?.title ?? `Publicação ${publicationId}`;
  }

  createShelf(name: string): void {
    this.service.createShelf(this.readerId(), name).subscribe({
      next: s => this.done(`Estante "${s.name}" criada.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  renameShelf(s: Shelf, name: string): void {
    this.service.renameShelf(this.readerId(), s.id, name).subscribe({
      next: r => this.done(`Estante "${s.name}" renomeada para "${r.name}".`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  deleteShelf(s: Shelf): void {
    if (!confirm(`Eliminar a estante "${s.name}"? As publicações continuam na biblioteca.`)) {
      return;
    }
    this.service.deleteShelf(this.readerId(), s.id).subscribe({
      next: () => this.done(`Estante "${s.name}" eliminada.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  addPublication(s: Shelf, publicationId: string): void {
    if (!publicationId) {
      return;
    }
    this.service.addPublication(this.readerId(), s.id, Number(publicationId)).subscribe({
      next: () => this.done(`"${this.titleOf(Number(publicationId))}" adicionada à estante "${s.name}".`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  removePublication(s: Shelf, publicationId: number): void {
    this.service.removePublication(this.readerId(), s.id, publicationId).subscribe({
      next: () => this.done(`"${this.titleOf(publicationId)}" retirada da estante "${s.name}".`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  private done(text: string): void {
    this.message.set(text);
    this.loadShelves();
  }
}
