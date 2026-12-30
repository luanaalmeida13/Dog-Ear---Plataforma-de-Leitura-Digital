import { Component, input } from '@angular/core';
import { PendingChangeRequest } from '../../Models/pending-tasks';
import { Publication } from '../../Models/publication';

// US052 - versão atual (publicação no catálogo) e versão proposta (pedido de alteração), lado a lado
@Component({
  imports: [],
  selector: 'app-change-request-comparison',
  styleUrl: './change-request-comparison.css',
  templateUrl: './change-request-comparison.html',
})
export class ChangeRequestComparison {
  request = input<PendingChangeRequest>();
  currentPublication = input<Publication>();
}
