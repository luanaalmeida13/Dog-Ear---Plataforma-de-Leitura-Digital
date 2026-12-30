import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PublisherListItem } from '../../Models/publisher';
import { PublisherService } from '../../Services/publisher.service';
import { PublicMenu } from '../public-menu/public-menu';
import { errorMessage } from '../../Utils/error-message';

// entrada na área da editora (ainda não há login de editora): escolhe-se a editora registada
@Component({
  imports: [PublicMenu],
  selector: 'app-publisher-access',
  styleUrl: './publisher-access.css',
  templateUrl: './publisher-access.html',
})
export class PublisherAccess implements OnInit {
  private readonly service = inject(PublisherService);
  private readonly router = inject(Router);

  protected readonly allPublishers = signal<PublisherListItem[] | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.service.getAllPublishers().subscribe({
      next: response => this.allPublishers.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  enter(publisherId: number): void {
    this.router.navigate(['/editora', publisherId, 'publicacoes']);
  }
}
