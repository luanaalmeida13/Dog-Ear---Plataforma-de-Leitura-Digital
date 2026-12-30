import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Reader } from '../../Models/reader';
import { ReaderService } from '../../Services/reader.service';
import { ReaderMenu } from '../reader-menu/reader-menu';
import { errorMessage } from '../../Utils/error-message';

// US041 - consultar e alterar os dados pessoais do leitor
// US057 (acresce à US019) - só com sessão iniciada e só os próprios dados (guarda na rota + token validado pela LEITURA_BE)
@Component({
  imports: [DatePipe, ReaderMenu],
  selector: 'app-reader-profile',
  styleUrl: './reader-profile.css',
  templateUrl: './reader-profile.html',
})
export class ReaderProfile implements OnInit {
  private readonly service = inject(ReaderService);

  readerId = input.required<string>();      // vem do URL: /leitor/:readerId/dados

  protected readonly theReader = signal<Reader | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.service.getReaderById(this.readerId()).subscribe({
      next: response => this.theReader.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  save(name: string, email: string, birthDate: string, password: string): void {
    this.service.updateReader(this.readerId(), name, email, birthDate, password).subscribe({
      next: response => {
        this.theReader.set(response);
        this.message.set('Os seus dados foram alterados.');
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
