import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ReadingAnnotations } from './reading-annotations';

// as posições dos audiolivros são minutos e as dos restantes tipos são páginas
describe('ReadingAnnotations', () => {
  function render(isAudio: boolean): string {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(ReadingAnnotations);
    fixture.componentRef.setInput('readerId', 'r1');
    fixture.componentRef.setInput('publicationId', 1);
    fixture.componentRef.setInput('currentPosition', 5);
    fixture.componentRef.setInput('allowsHighlights', false);
    fixture.componentRef.setInput('isAudio', isAudio);
    fixture.detectChanges();
    return fixture.nativeElement.textContent;
  }

  it('usa páginas nas publicações de texto', () => {
    expect(render(false)).toContain('Marcar a página 5');
  });

  it('usa minutos nos audiolivros', () => {
    expect(render(true)).toContain('Marcar o minuto 5');
  });
});
