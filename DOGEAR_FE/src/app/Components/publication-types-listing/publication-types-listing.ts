import { Component, OnInit, inject, signal } from '@angular/core';
import { PublicationType } from '../../Models/publication-type';
import { PublicationTypeDetail } from '../../Models/publication-type-detail';
import { NewPublicationType } from '../../Models/new-publication-type';
import { PublicationTypeService } from '../../Services/publication-type.service';
import { AdminMenu } from '../admin-menu/admin-menu';
import { PublicationTypeForm } from '../publication-type-form/publication-type-form';
import { errorMessage } from '../../Utils/error-message';

// US054 - o administrador gere os tipos de publicação (registar, alterar, ativar e inativar)
@Component({
  imports: [AdminMenu, PublicationTypeForm],
  selector: 'app-publication-types-listing',
  styleUrl: './publication-types-listing.css',
  templateUrl: './publication-types-listing.html',
})
export class PublicationTypesListing implements OnInit {
  private readonly service = inject(PublicationTypeService);

  protected readonly allTypes = signal<PublicationType[] | undefined>(undefined);
  // undefined -> formulário fechado; null -> novo tipo; objeto -> tipo a alterar
  protected readonly theSelectedType = signal<PublicationTypeDetail | null | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadTypes();
  }

  loadTypes(): void {
    this.service.getAllPublicationTypes().subscribe({
      next: response => this.allTypes.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  newType(): void {
    this.theSelectedType.set(null);
  }

  setSelectedType(t: PublicationType): void {
    this.service.getPublicationTypeById(t.publicationTypeId).subscribe({
      next: response => this.theSelectedType.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  saveType(data: NewPublicationType): void {
    const selected = this.theSelectedType();
    const request = selected
      ? this.service.updatePublicationType(selected.publicationTypeId, data)
      : this.service.createPublicationType(data);
    request.subscribe({
      next: t => this.done(`Tipo "${t.designation}" ${selected ? 'alterado' : 'registado'}.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  toggleStatus(t: PublicationType): void {
    this.service.setPublicationTypeStatus(t.publicationTypeId, !t.isActive).subscribe({
      next: r => this.done(`Tipo "${r.designation}" ${r.isActive ? 'ativado' : 'inativado'}.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  private done(text: string): void {
    this.message.set(text);
    this.theSelectedType.set(undefined);
    this.loadTypes();
  }
}
