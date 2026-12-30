import { Component, OnInit, inject, signal } from '@angular/core';
import { Genre } from '../../Models/genre';
import { GenreService } from '../../Services/genre.service';
import { AdminMenu } from '../admin-menu/admin-menu';
import { errorMessage } from '../../Utils/error-message';

// US054 - o administrador gere os géneros (registar, renomear, ativar/inativar e eliminar os que não têm publicações)
@Component({
  imports: [AdminMenu],
  selector: 'app-genres-listing',
  styleUrl: './genres-listing.css',
  templateUrl: './genres-listing.html',
})
export class GenresListing implements OnInit {
  private readonly service = inject(GenreService);

  protected readonly allGenres = signal<Genre[] | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadGenres();
  }

  loadGenres(): void {
    this.service.getAllGenres().subscribe({
      next: response => this.allGenres.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  createGenre(designation: string): void {
    this.service.createGenre(designation.trim()).subscribe({
      next: g => this.done(`Género "${g.designation}" registado.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  renameGenre(g: Genre, designation: string): void {
    this.service.renameGenre(g.genreId, designation.trim()).subscribe({
      next: r => this.done(`Género "${g.designation}" renomeado para "${r.designation}".`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  toggleStatus(g: Genre): void {
    this.service.setGenreStatus(g.genreId, !g.isActive).subscribe({
      next: r => this.done(`Género "${r.designation}" ${r.isActive ? 'ativado' : 'inativado'}.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  deleteGenre(g: Genre): void {
    if (!confirm(`Eliminar o género "${g.designation}"? Só é possível se não estiver associado a publicações.`)) {
      return;
    }
    this.service.deleteGenre(g.genreId).subscribe({
      next: () => this.done(`Género "${g.designation}" eliminado.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  private done(text: string): void {
    this.message.set(text);
    this.loadGenres();
  }
}
