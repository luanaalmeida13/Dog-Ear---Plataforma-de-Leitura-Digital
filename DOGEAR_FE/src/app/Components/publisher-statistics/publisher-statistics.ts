import { Component, OnInit, effect, inject, input, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
// o model tem o mesmo nome do componente, por isso é importado com outro nome
import { PublicationStatistics, PublisherStatistics as Statistics } from '../../Models/publisher-statistics';
import { StatisticsService } from '../../Services/statistics.service';
import { PublisherMenu } from '../publisher-menu/publisher-menu';
import { errorMessage } from '../../Utils/error-message';

// indicador que aparece num gráfico: o campo da publicação, o texto da legenda, a cor (classe do CSS) e a escala
// - 'percent': o valor já é uma percentagem (0–100), a barra cheia é 100 %
// - 'max': valor absoluto, a barra cheia é o maior valor entre as publicações da editora
interface Indicator {
  key: 'readers' | 'averagePercentRead' | 'completionRate';
  label: string;
  cssClass: string;
  scale: 'percent' | 'max';
}

interface Chart {
  title: string;
  indicators: Indicator[];
}

// para acrescentar um indicador a um gráfico basta acrescentar uma linha aqui (e a cor no CSS);
// para um gráfico novo, um elemento novo nesta lista (o HTML percorre-a)
const CHARTS: Chart[] = [
  {
    title: 'Leitores por publicação',
    indicators: [
      { key: 'readers', label: 'Nº de leitores', cssClass: 'readers', scale: 'max' },
    ],
  },
  {
    title: 'Progresso de leitura por publicação',
    indicators: [
      { key: 'averagePercentRead', label: 'Percentagem média lida', cssClass: 'percent-read', scale: 'percent' },
      { key: 'completionRate', label: 'Taxa de conclusão', cssClass: 'completion', scale: 'percent' },
    ],
  },
];

// US051 - estatísticas de leitura das publicações da editora, apresentadas em gráficos
// (só entram as PUBLICADAS e as RETIRADAS, as únicas que podem estar em bibliotecas de leitores)
@Component({
  imports: [PublisherMenu, DecimalPipe],
  selector: 'app-publisher-statistics',
  styleUrl: './publisher-statistics.css',
  templateUrl: './publisher-statistics.html',
})
export class PublisherStatistics implements OnInit {
  private readonly service = inject(StatisticsService);

  publisherId = input.required<string>();     // vem do URL: /editora/:publisherId/estatisticas

  protected readonly charts = CHARTS;
  protected readonly statistics = signal<Statistics | undefined>(undefined);
  protected readonly message = signal('', { equal: () => false });   // repetir o mesmo aviso também volta a subir a página

  constructor() {
    // sempre que aparece um aviso, sobe ao topo da página para o utilizador o ver
    effect(() => {
      if (this.message()) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.service.getPublisherStatistics(this.publisherId()).subscribe({
      next: response => this.statistics.set(response),
      error: e => this.message.set(errorMessage(e))
    });
  }

  // texto do valor ao lado da barra: "42,5 %" nas percentagens, "3" nos valores absolutos
  isPercent(indicator: Indicator): boolean {
    return indicator.scale === 'percent';
  }

  // largura da barra em % (0–100) conforme a escala do indicador
  barWidth(p: PublicationStatistics, indicator: Indicator): number {
    const value = p[indicator.key];
    if (indicator.scale === 'percent') {
      return Math.min(value, 100);
    }
    const max = Math.max(...(this.statistics()?.publications ?? []).map(x => x[indicator.key]));
    return max > 0 ? value / max * 100 : 0;
  }
}
