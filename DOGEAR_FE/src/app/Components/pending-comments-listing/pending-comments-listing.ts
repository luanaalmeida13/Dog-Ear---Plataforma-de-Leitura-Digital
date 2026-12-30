import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { PendingComment } from '../../Models/pending-comment';
import { CommentModerationService } from '../../Services/comment-moderation.service';
import { CuratorMenu } from '../curator-menu/curator-menu';
import { errorMessage } from '../../Utils/error-message';

// US053 - moderar os comentários pendentes, aprovando-os ou rejeitando-os com indicação do motivo
@Component({
  imports: [DatePipe, CuratorMenu],
  selector: 'app-pending-comments-listing',
  styleUrl: './pending-comments-listing.css',
  templateUrl: './pending-comments-listing.html',
})
export class PendingCommentsListing implements OnInit {
  private readonly service = inject(CommentModerationService);

  curatorId = input.required<string>();     // vem do URL: /curador/:curatorId/comentarios

  protected readonly allComments = signal<PendingComment[] | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.loadComments();
  }

  loadComments(): void {
    this.service.getPendingComments().subscribe({
      next: response => this.allComments.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  readerName(c: PendingComment): string {
    return typeof c.reader === 'string' ? c.reader : c.reader.name;
  }

  approveComment(c: PendingComment): void {
    this.service.approveComment(c.id).subscribe({
      next: () => this.done(`Comentário de ${this.readerName(c)} aprovado.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  rejectComment(c: PendingComment, reason: string): void {
    if (!reason.trim()) {
      this.message.set('Indique o motivo da rejeição.');
      return;
    }
    this.service.rejectComment(c.id, reason.trim()).subscribe({
      next: () => this.done(`Comentário de ${this.readerName(c)} rejeitado.`),
      error: e => this.message.set(errorMessage(e))
    });
  }

  private done(text: string): void {
    this.message.set(text);
    this.loadComments();
  }
}
