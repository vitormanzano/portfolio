import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
      gap: 56px;
      align-items: start;
    }
    .text {
      display: grid;
      gap: 16px;
      color: var(--ink-2);
      font-size: 17px;
    }
    .text strong {
      color: var(--ink);
    }
    .timeline {
      display: grid;
      gap: 20px;
      list-style: none;
      padding-left: 20px;
      border-left: 2px solid var(--border);
    }
    .timeline li {
      position: relative;
      display: grid;
      gap: 2px;
    }
    .timeline li::before {
      content: '';
      position: absolute;
      left: -27px;
      top: 7px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--bg);
      border: 2px solid var(--accent);
    }
    .when {
      color: var(--muted);
      font: 500 13px/1.4 var(--font-mono);
    }
    .what {
      font-weight: 600;
    }
    .where {
      color: var(--ink-2);
      font-size: 15px;
    }
    @media (max-width: 900px) {
      .grid {
        grid-template-columns: 1fr;
        gap: 40px;
      }
    }
  `,
  template: `
    <section id="sobre" class="section">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">// sobre mim</p>
          <h2 class="section-title">Quem está por trás do código</h2>
        </header>

        <div class="grid">
          <div class="text">
            <p>
              Estudo <strong>Engenharia de Software na PUC-Campinas</strong> (2024–2027) e concluí o
              <strong>CS50x de Harvard</strong>, onde aprendi fundamentos de computação em C, Python
              e SQL.
            </p>
            <p>
              Meu foco é o back-end em <strong>C# e .NET</strong>, com Angular no front-end. Gosto
              de entender o porquê das decisões: escrevo requisitos antes do código, registro as
              escolhas em ADRs e deixo os testes garantirem as regras.
            </p>
            <p>
              Como monitor de Python e Álgebra Linear, aprendi a explicar problemas técnicos com
              clareza. Agora busco um estágio para aplicar isso em um time de verdade.
            </p>
          </div>

          <ol class="timeline" aria-label="Formação e experiência">
            <li>
              <span class="when">2024 – 2027</span>
              <span class="what">Bacharelado em Engenharia de Software</span>
              <span class="where">PUC-Campinas</span>
            </li>
            <li>
              <span class="when">2025</span>
              <span class="what">Monitor de Python e Álgebra Linear</span>
              <span class="where">PUC-Campinas</span>
            </li>
            <li>
              <span class="when">Concluído</span>
              <span class="what">CS50x: Introduction to Computer Science</span>
              <span class="where">Harvard University</span>
            </li>
            <li>
              <span class="when">2025</span>
              <span class="what">Foundational C#: C# Developer</span>
              <span class="where">Microsoft</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  `,
})
export class About {}
