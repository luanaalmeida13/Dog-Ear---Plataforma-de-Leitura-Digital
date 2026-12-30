import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Curator } from '../../Models/curator';
import { CuratorService } from '../../Services/curator.service';
import { PublicMenu } from '../public-menu/public-menu';
import { errorMessage } from '../../Utils/error-message';

// entrada na área do curador (ainda não há login de curador): escolhe-se o curador registado
@Component({
  imports: [PublicMenu],
  selector: 'app-curator-access',
  styleUrl: './curator-access.css',
  templateUrl: './curator-access.html',
})
export class CuratorAccess implements OnInit {
  private readonly service = inject(CuratorService);
  private readonly router = inject(Router);

  protected readonly allCurators = signal<Curator[] | undefined>(undefined);
  protected readonly message = signal('');

  ngOnInit(): void {
    this.service.getAllCurators().subscribe({
      next: response => this.allCurators.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  enter(curatorId: number): void {
    this.router.navigate(['/curador', curatorId, 'publicacoes']);
  }
}
