import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogPage } from '../../Models/catalog-page';
import { CatalogFilters } from '../../Models/catalog-filters';
import { CatalogService } from '../../Services/catalog.service';
import { PublicMenu } from '../public-menu/public-menu';
import { errorMessage } from '../../Utils/error-message';

// US038 - pesquisar o catálogo por título, autor, género, tipo de publicação e idioma, com resultados paginados
@Component({
  imports: [RouterLink, PublicMenu],
  selector: 'app-catalog-listing',
  styleUrl: './catalog-listing.css',
  templateUrl: './catalog-listing.html',
})
export class CatalogListing implements OnInit {
  private readonly service = inject(CatalogService);

  protected readonly thePage = signal<CatalogPage | undefined>(undefined);
  protected readonly filters = signal<CatalogFilters>({ title: '', author: '', genre: '', publicationType: '', language: '' });
  protected readonly message = signal('');

  ngOnInit(): void {
    this.search(this.filters(), 1);
  }

  // nova pesquisa com os filtros escritos pelo utilizador: volta à primeira página
  newSearch(title: string, author: string, genre: string, publicationType: string, language: string): void {
    this.search({ title, author, genre, publicationType, language }, 1);
  }

  search(filters: CatalogFilters, page: number): void {
    this.filters.set(filters);
    this.message.set('');
    this.service.search(filters, page).subscribe({
      next: response => this.thePage.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }
}
