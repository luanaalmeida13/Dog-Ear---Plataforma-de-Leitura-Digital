import { Component, OnInit, inject, signal } from '@angular/core';
import { PublicationType } from '../../Models/publication-type';
import { PublicationTypeDetail } from '../../Models/publication-type-detail';
import { PublicationTypeService } from '../../Services/publication-type.service';
import { AdminMenu } from '../admin-menu/admin-menu';
import { errorMessage } from '../../Utils/error-message';

// US056 (acresce à US001) - o administrador autenticado regista um tipo de publicação
// (o token vai no pedido; o CATALOGO_BE recusa com 401 sem sessão e 403 se não for administrador)
@Component({
  imports: [AdminMenu],
  selector: 'app-publication-type-registration',
  styleUrl: './publication-type-registration.css',
  templateUrl: './publication-type-registration.html',
})
export class PublicationTypeRegistration implements OnInit {
  private readonly service = inject(PublicationTypeService);

  protected readonly allTypes = signal<PublicationType[]>([]);
  protected readonly theNewType = signal<PublicationTypeDetail | undefined>(undefined);
  protected readonly extensionUnitSelected = signal('Page');
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadTypes();
  }

  loadTypes(): void {
    this.service.getAllPublicationTypes().subscribe(response => this.allTypes.set(response));
  }

  // os formatos são escritos separados por vírgulas: "EPUB, PDF" -> ["EPUB", "PDF"]
  register(designation: string, extensionUnit: string, allowsHighlights: boolean, acceptedFormats: string): void {
    const formats = acceptedFormats.split(',').map(f => f.trim()).filter(f => f);

    this.service.createPublicationType({
      designation,
      extensionUnit,
      allowsHighlights: extensionUnit === 'Minute' ? false : allowsHighlights,
      acceptedFormats: formats
    }).subscribe({
      next: response => {
        this.theNewType.set(response);
        this.message.set(`O tipo de publicação "${response.designation}" foi registado.`);
        this.loadTypes();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  newRegistration(): void {
    this.theNewType.set(undefined);
    this.extensionUnitSelected.set('Page');
    this.message.set('');
  }
}
