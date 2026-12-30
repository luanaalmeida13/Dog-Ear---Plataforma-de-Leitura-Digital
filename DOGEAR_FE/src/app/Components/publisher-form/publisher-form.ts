import { Component, output } from '@angular/core';
import { PublisherData } from '../../Models/publisher';

// US054 - formulário para registar uma editora
@Component({
  imports: [],
  selector: 'app-publisher-form',
  styleUrl: './publisher-form.css',
  templateUrl: './publisher-form.html',
})
export class PublisherForm {
  readonly saved = output<PublisherData>();
  readonly cancelled = output<void>();

  submit(name: string, nipc: string, email: string, address: string): void {
    this.saved.emit({ name: name.trim(), nipc: nipc.trim(), email: email.trim(), address: address.trim() });
  }
}
