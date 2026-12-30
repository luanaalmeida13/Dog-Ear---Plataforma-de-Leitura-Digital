import { Component, input, output } from '@angular/core';
import { PublicationTypeDetail } from '../../Models/publication-type-detail';
import { NewPublicationType } from '../../Models/new-publication-type';

// US054 - formulário para registar (publicationType = null) ou alterar um tipo de publicação
@Component({
  imports: [],
  selector: 'app-publication-type-form',
  styleUrl: './publication-type-form.css',
  templateUrl: './publication-type-form.html',
})
export class PublicationTypeForm {
  publicationType = input<PublicationTypeDetail | null>(null);

  readonly saved = output<NewPublicationType>();
  readonly cancelled = output<void>();

  submit(designation: string, extensionUnit: string, allowsHighlights: boolean, formats: string): void {
    this.saved.emit({
      designation: designation.trim(),
      extensionUnit,
      allowsHighlights: extensionUnit === 'Minute' ? false : allowsHighlights,   // os tipos medidos em minutos não admitem destaques
      acceptedFormats: formats.split(',').map(f => f.trim().toUpperCase()).filter(f => f.length > 0)
    });
  }
}
