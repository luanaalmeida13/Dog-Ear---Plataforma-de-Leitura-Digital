import { Component, OnInit, inject, input, output, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Bookmark } from '../../Models/bookmark';
import { Highlight } from '../../Models/highlight';
import { Note } from '../../Models/note';
import { BookmarkService } from '../../Services/bookmark.service';
import { HighlightService } from '../../Services/highlight.service';
import { NoteService } from '../../Services/note.service';
import { errorMessage } from '../../Utils/error-message';

// US047 - no ecrã de leitura: criar, consultar e eliminar marcadores, destaques e notas e ir para a posição de cada um
@Component({
  imports: [],
  selector: 'app-reading-annotations',
  styleUrl: './reading-annotations.css',
  templateUrl: './reading-annotations.html',
})
export class ReadingAnnotations implements OnInit {
  private readonly bookmarkService = inject(BookmarkService);
  private readonly highlightService = inject(HighlightService);
  private readonly noteService = inject(NoteService);

  readerId = input.required<string>();
  publicationId = input.required<number>();
  currentPosition = input.required<number>();     // página que está a ser lida: é aí que se criam as anotações
  allowsHighlights = input.required<boolean>();   // false -> a secção de destaques não aparece
  isAudio = input(false);                         // audiolivro: as posições são minutos e não páginas

  // nome da unidade da posição, para os textos do ecrã
  protected unit(): string {
    return this.isAudio() ? 'minuto' : 'página';
  }
  goTo = output<number>();                        // pede ao ecrã de leitura para saltar para uma posição

  protected readonly highlightColors = ['AMARELO', 'VERDE', 'AZUL', 'ROSA', 'LARANJA'];
  protected readonly allBookmarks = signal<Bookmark[]>([]);
  protected readonly allHighlights = signal<Highlight[]>([]);
  protected readonly allNotes = signal<Note[]>([]);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadBookmarks();
    this.loadHighlights();
    this.loadNotes();
  }

  // ---------- marcadores ----------
  loadBookmarks(): void {
    this.bookmarkService.getBookmarks(this.readerId(), this.publicationId()).subscribe({
      next: response => this.allBookmarks.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  createBookmark(label: string): void {
    this.save(this.bookmarkService.createBookmark(this.readerId(), this.publicationId(), this.currentPosition(), label),
      'Marcador criado.', () => this.loadBookmarks());
  }

  deleteBookmark(b: Bookmark): void {
    this.save(this.bookmarkService.deleteBookmark(this.readerId(), this.publicationId(), b.id),
      'Marcador eliminado.', () => this.loadBookmarks());
  }

  // ---------- destaques ----------
  loadHighlights(): void {
    this.highlightService.getHighlights(this.readerId(), this.publicationId()).subscribe({
      next: response => this.allHighlights.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  createHighlight(text: string, color: string): void {
    this.save(this.highlightService.createHighlight(this.readerId(), this.publicationId(), this.currentPosition(), text, color),
      'Destaque criado.', () => this.loadHighlights());
  }

  // as notas do destaque também são eliminadas, por isso pede confirmação e recarrega as notas
  deleteHighlight(h: Highlight): void {
    if (!confirm(`Eliminar o destaque «${h.text}»?\n\nAs notas associadas a este destaque também serão eliminadas.`)) {
      return;
    }
    this.save(this.highlightService.deleteHighlight(this.readerId(), this.publicationId(), h.id),
      'Destaque eliminado.', () => { this.loadHighlights(); this.loadNotes(); });
  }

  // cor do destaque em CSS: os nomes da lista são convertidos; um código #RRGGBB é usado tal como está
  cssColor(color: string): string {
    const colors: Record<string, string> = {
      AMARELO: '#fff59d', VERDE: '#c5e1a5', AZUL: '#b3e5fc', ROSA: '#f8bbd0', LARANJA: '#ffcc80'
    };
    return colors[color] ?? color;
  }

  // ---------- notas ----------
  loadNotes(): void {
    this.noteService.getNotes(this.readerId(), this.publicationId()).subscribe({
      next: response => this.allNotes.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // highlightId vazio -> a nota fica associada à página atual
  createNote(text: string, highlightId: string): void {
    this.save(this.noteService.createNote(this.readerId(), this.publicationId(), text, highlightId, this.currentPosition()),
      'Nota criada.', () => this.loadNotes());
  }

  deleteNote(n: Note): void {
    this.save(this.noteService.deleteNote(this.readerId(), this.publicationId(), n.id),
      'Nota eliminada.', () => this.loadNotes());
  }

  // texto do destaque a que uma nota está associada
  highlightText(highlightId: string): string {
    return this.allHighlights().find(h => h.id === highlightId)?.text ?? '';
  }

  // faz o pedido; se correr bem mostra a mensagem e volta a carregar a lista, se não mostra o erro
  private save(request: Observable<unknown>, success: string, reload: () => void): void {
    request.subscribe({
      next: () => {
        this.message.set(success);
        reload();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}