import { Component, OnInit, inject, signal } from '@angular/core';
import { Publisher, PublisherData, PublisherListItem } from '../../Models/publisher';
import { PublisherService } from '../../Services/publisher.service';
import { AdminMenu } from '../admin-menu/admin-menu';
import { PublisherForm } from '../publisher-form/publisher-form';
import { PublisherDetail } from '../publisher-detail/publisher-detail';
import { errorMessage } from '../../Utils/error-message';

// US054 - o administrador gere as editoras (listar, consultar e registar; o CATALOGO_BE não permite alterar)
@Component({
  imports: [AdminMenu, PublisherForm, PublisherDetail],
  selector: 'app-publishers-listing',
  styleUrl: './publishers-listing.css',
  templateUrl: './publishers-listing.html',
})
export class PublishersListing implements OnInit {
  private readonly service = inject(PublisherService);

  protected readonly allPublishers = signal<PublisherListItem[] | undefined>(undefined);
  protected readonly theSelectedPublisher = signal<Publisher | undefined>(undefined);
  protected readonly showForm = signal(false);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadPublishers();
  }

  loadPublishers(): void {
    this.service.getAllPublishers().subscribe({
      next: response => this.allPublishers.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  setSelectedPublisher(p: PublisherListItem): void {
    this.service.getPublisherById(p.publisherId).subscribe({
      next: response => this.theSelectedPublisher.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  createPublisher(data: PublisherData): void {
    this.service.createPublisher(data).subscribe({
      next: p => {
        this.message.set(`Editora "${p.name}" registada.`);
        this.showForm.set(false);
        this.theSelectedPublisher.set(p);
        this.loadPublishers();
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}
