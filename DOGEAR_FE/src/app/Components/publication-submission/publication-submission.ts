import { Component, OnInit, computed, effect, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Author } from '../../Models/author';
import { Genre } from '../../Models/genre';
import { IsbnMetadata } from '../../Models/isbn-metadata';
import { NewPublication } from '../../Models/new-publication';
import { Publication } from '../../Models/publication';
import { PublicationType } from '../../Models/publication-type';
import { PublicationTypeDetail } from '../../Models/publication-type-detail';
import { AuthorService } from '../../Services/author.service';
import { GenreService } from '../../Services/genre.service';
import { IsbnService } from '../../Services/isbn.service';
import { PublicationService } from '../../Services/publication.service';
import { PublicationTypeService } from '../../Services/publication-type.service';
import { PublisherMenu } from '../publisher-menu/publisher-menu';
import { errorMessage } from '../../Utils/error-message';

// valores escritos nos campos do formulário (vêm das variáveis de template, por isso são todos texto)
interface SubmissionForm {
  title: string;
  language: string;
  editionDate: string;
  synopsis: string;
  cover: string;
  file: string;
  extension: string;
  isbn: string;
  issn: string;
  issueNumber: string;
}

// tipos periódicos: usam ISSN + número de edição em vez de ISBN (mesma regra do CATALOGO_BE)
const PERIODIC_TYPES = ['revista', 'jornal'];

// US049 - submeter uma publicação com pré-preenchimento a partir do ISBN, pesquisa e criação de autores,
// escolha de tipo e géneros ativos e pré-visualização antes de confirmar
// US050 - o mesmo formulário serve para corrigir e voltar a submeter uma publicação rejeitada
//         (rota /editora/:publisherId/publicacoes/:publicationId/corrigir: vem pré-preenchido e o "Confirmar" ressubmete)
@Component({
  imports: [PublisherMenu, DatePipe, RouterLink],
  selector: 'app-publication-submission',
  styleUrl: './publication-submission.css',
  templateUrl: './publication-submission.html',
})
export class PublicationSubmission implements OnInit {
  private readonly service = inject(PublicationService);
  private readonly isbnService = inject(IsbnService);
  private readonly authorService = inject(AuthorService);
  private readonly typeService = inject(PublicationTypeService);
  private readonly genreService = inject(GenreService);

  publisherId = input.required<string>();     // vem do URL: /editora/:publisherId/submeter
  publicationId = input<string>();            // US050: só existe ao corrigir (/editora/:publisherId/publicacoes/:publicationId/corrigir)

  protected readonly allTypes = signal<PublicationType[]>([]);
  protected readonly allGenres = signal<Genre[]>([]);
  protected readonly selectedType = signal<PublicationTypeDetail | undefined>(undefined);
  protected readonly selectedAuthors = signal<Author[]>([]);
  protected readonly selectedGenreIds = signal<number[]>([]);
  protected readonly authorResults = signal<Author[] | undefined>(undefined);
  protected readonly missingAuthors = signal<string[]>([]);                    // autores do ISBN que ainda não existem
  protected readonly prefill = signal<IsbnMetadata | undefined>(undefined);
  protected readonly theDraft = signal<NewPublication | undefined>(undefined);  // publicação em pré-visualização
  protected readonly theNewPublication = signal<Publication | undefined>(undefined);
  protected readonly message = signal('', { equal: () => false });   // repetir o mesmo aviso também volta a subir a página
  protected readonly theRejected = signal<Publication | undefined>(undefined);  // US050: publicação rejeitada a corrigir

  // US050: a corrigir uma publicação (em vez de submeter uma nova)
  protected readonly isResubmission = computed(() => !!this.publicationId());

  // US050: só se mostra o formulário de correção depois de carregar a publicação e se ela estiver rejeitada
  protected readonly canEdit = computed(() => !this.isResubmission() || this.theRejected()?.status === 'Rejected');

  // o tipo escolhido decide se o formulário pede ISBN ou ISSN + número de edição
  protected readonly isPeriodic = computed(() => {
    const type = this.selectedType();
    return type !== undefined && PERIODIC_TYPES.includes(this.normalize(type.designation));
  });

  // US050: ao corrigir, géneros da publicação que entretanto ficaram inativos (não aparecem nas caixas, mas continuam escolhidos)
  protected readonly inactiveGenres = computed(() => {
    const p = this.theRejected();
    if (!p || this.allGenres().length === 0) {
      return [];
    }
    return this.selectedGenreIds()
      .filter(id => !this.allGenres().some(g => g.genreId === id))
      .map(id => ({ genreId: id, designation: p.genres[p.genreIds.indexOf(id)] ?? `nº ${id}` }));
  });

  // US050: ao corrigir, o tipo da publicação entretanto ficou inativo (não aparece na lista de tipos)
  protected readonly isTypeInactive = computed(() => {
    const type = this.selectedType();
    return type !== undefined && this.allTypes().length > 0
      && !this.allTypes().some(t => t.publicationTypeId === type.publicationTypeId);
  });

  // nomes dos géneros escolhidos, para a pré-visualização
  protected readonly selectedGenreNames = computed(() =>
    this.allGenres().filter(g => this.selectedGenreIds().includes(g.genreId)).map(g => g.designation));

  constructor() {
    // sempre que aparece um aviso, sobe ao topo da página para o utilizador o ver (o aviso fica por baixo do título)
    effect(() => {
      if (this.message()) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  ngOnInit(): void {
    this.typeService.getActivePublicationTypes().subscribe({
      next: response => this.allTypes.set(response),
      error: e => this.message.set(errorMessage(e))
    });
    this.genreService.getActiveGenres().subscribe({
      next: response => this.allGenres.set(response),
      error: e => this.message.set(errorMessage(e))
    });
    const id = this.publicationId();
    if (id) {
      this.loadRejectedPublication(Number(id));
    }
  }

  // ---------- US050: corrigir uma publicação rejeitada ----------

  // pré-preenche o formulário com a publicação; os campos de texto vão buscar os valores ao theRejected no html
  private loadRejectedPublication(id: number): void {
    this.service.getPublication(id).subscribe({
      next: response => {
        this.theRejected.set(response);
        if (response.status !== 'Rejected') {
          this.message.set('Só as publicações rejeitadas podem ser corrigidas e voltar a ser submetidas.');
          return;
        }
        // os ids e os nomes vêm na mesma ordem do CATALOGO_BE
        this.selectedAuthors.set(response.authorIds.map((authorId, i) => ({ authorId, name: response.authors[i] })));
        this.selectedGenreIds.set(response.genreIds);
        this.selectType(String(response.publicationTypeId));
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  // ---------- ISBN ----------

  // preenche título, capa e ISBN; a data fica vazia (a OpenLibrary só dá o ano, que aparece como dica)
  prefillFromIsbn(isbn: string): void {
    if (!isbn.trim()) {
      this.message.set('Indique o ISBN para pré-preencher o formulário.');
      return;
    }
    this.isbnService.getMetadataByIsbn(isbn).subscribe({
      next: response => {
        this.prefill.set(response);
        this.missingAuthors.set([]);
        response.authors.forEach(name => this.findAuthorFromIsbn(name));
        this.message.set('Formulário pré-preenchido a partir do ISBN. Confirme os dados antes de pré-visualizar.');
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  // se já existir um autor com exatamente este nome é adicionado; senão fica na lista com o botão "Criar autor"
  private findAuthorFromIsbn(name: string): void {
    this.authorService.searchAuthorsByName(name).subscribe({
      next: response => {
        const theAuthor = response.find(a => a.name.toLowerCase() === name.trim().toLowerCase());
        if (theAuthor) {
          this.addAuthor(theAuthor);
        } else {
          this.missingAuthors.update(list => [...list, name]);
        }
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  // ---------- autores ----------

  searchAuthors(name: string): void {
    if (!name.trim()) {
      this.message.set('Indique parte do nome do autor a pesquisar.');
      return;
    }
    this.authorService.searchAuthorsByName(name).subscribe({
      next: response => this.authorResults.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  addAuthor(a: Author): void {
    if (!this.selectedAuthors().some(s => s.authorId === a.authorId)) {
      this.selectedAuthors.update(list => [...list, a]);
    }
  }

  removeAuthor(a: Author): void {
    this.selectedAuthors.update(list => list.filter(s => s.authorId !== a.authorId));
  }

  // cria o autor no CATALOGO_BE e adiciona-o logo à publicação
  createAuthor(name: string): void {
    if (!name.trim()) {
      this.message.set('Indique o nome do autor a criar.');
      return;
    }
    this.authorService.createAuthor(name).subscribe({
      next: response => {
        this.addAuthor(response);
        this.missingAuthors.update(list => list.filter(n => n !== name));
        this.message.set(`O autor "${response.name}" foi criado e adicionado à publicação.`);
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  // ---------- tipo e géneros ----------

  selectType(id: string): void {
    if (!id) {
      this.selectedType.set(undefined);
      return;
    }
    this.typeService.getPublicationTypeById(Number(id)).subscribe({
      next: response => this.selectedType.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  toggleGenre(genreId: number, checked: boolean): void {
    this.selectedGenreIds.update(list => checked ? [...list, genreId] : list.filter(id => id !== genreId));
  }

  // ---------- pré-visualização e submissão ----------

  // só verifica os campos obrigatórios; as restantes regras são validadas pelo CATALOGO_BE ao confirmar
  preview(form: SubmissionForm): void {
    const type = this.selectedType();
    const missing = [
      form.title.trim() ? '' : 'título',
      this.selectedAuthors().length > 0 ? '' : 'autores',
      type ? '' : 'tipo de publicação',
      this.selectedGenreIds().length > 0 ? '' : 'géneros',
      form.language.trim() ? '' : 'idioma',
      form.editionDate ? '' : 'data de edição',
      form.synopsis.trim() ? '' : 'sinopse',
      form.cover.trim() ? '' : 'capa',
      form.file.trim() ? '' : 'ficheiro',
      form.extension ? '' : 'extensão'
    ].filter(field => field);

    if (missing.length > 0 || !type) {
      this.message.set(`Preencha os campos obrigatórios: ${missing.join(', ')}.`);
      return;
    }

    // US050: ao corrigir, não deixa avançar com um tipo ou géneros que entretanto ficaram inativos
    if (this.isTypeInactive()) {
      this.message.set(`O tipo de publicação '${type.designation}' está inativo. Escolha outro tipo.`);
      return;
    }
    if (this.inactiveGenres().length > 0) {
      this.message.set(`Remova os géneros inativos: ${this.inactiveGenres().map(g => g.designation).join(', ')}.`);
      return;
    }

    // o formato é a extensão do nome do ficheiro ("livro.epub" -> "EPUB") e tem de ser aceite pelo tipo (mesma regra do CATALOGO_BE)
    const file = form.file.trim();
    const fileFormat = file.includes('.') ? file.substring(file.lastIndexOf('.') + 1).toUpperCase() : '';
    if (!fileFormat) {
      this.message.set('O ficheiro deve ter uma extensão que indique o seu formato (ex.: livro.epub).');
      return;
    }
    if (!type.acceptedFormats.includes(fileFormat)) {
      this.message.set(`O formato de ficheiro '${fileFormat}' não é aceite pelo tipo de publicação '${type.designation}' (aceites: ${type.acceptedFormats.join(', ')}).`);
      return;
    }

    this.theDraft.set({
      publisherId: Number(this.publisherId()),
      title: form.title.trim(),
      authorIds: this.selectedAuthors().map(a => a.authorId),
      publicationTypeId: type.publicationTypeId,
      genreIds: this.selectedGenreIds(),
      language: form.language.trim(),
      editionDate: form.editionDate,
      synopsis: form.synopsis.trim(),
      cover: form.cover.trim(),
      file: file,
      extension: Number(form.extension),
      isbn: !this.isPeriodic() && form.isbn.trim() ? form.isbn.trim() : null,
      issn: this.isPeriodic() && form.issn.trim() ? form.issn.trim() : null,
      issueNumber: this.isPeriodic() && form.issueNumber ? Number(form.issueNumber) : null
    });
    this.message.set('');
  }

  backToEdit(): void {
    this.theDraft.set(undefined);
  }

  // só aqui é que a publicação é enviada para o CATALOGO_BE (US050: ao corrigir, é ressubmetida em vez de criada)
  confirmSubmission(): void {
    const draft = this.theDraft();
    if (!draft) {
      return;
    }
    const id = this.publicationId();
    const request = id ? this.service.resubmitPublication(Number(id), draft) : this.service.createPublication(draft);
    request.subscribe({
      next: response => {
        this.theNewPublication.set(response);
        this.theDraft.set(undefined);
        this.message.set(`A publicação "${response.title}" foi ${id ? 'corrigida e voltou a ser submetida' : 'submetida'} e aguarda a validação do curador.`);
      },
      error: e => {
        this.theDraft.set(undefined);       // volta ao formulário, com os dados escritos, para corrigir
        this.message.set(errorMessage(e));
      }
    });
  }

  // limpa tudo para submeter outra publicação
  newSubmission(): void {
    this.selectedType.set(undefined);
    this.selectedAuthors.set([]);
    this.selectedGenreIds.set([]);
    this.authorResults.set(undefined);
    this.missingAuthors.set([]);
    this.prefill.set(undefined);
    this.theNewPublication.set(undefined);
    this.message.set('');
  }

  // minúsculas e sem acentos, para comparar designações: "Banda Desenhada" -> "banda desenhada"
  private normalize(text: string): string {
    return text.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
}
