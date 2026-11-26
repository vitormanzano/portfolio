import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_GROUPS } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .section {
      background: var(--surface);
      border-block: 1px solid var(--border);
    }
    .groups {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 32px;
    }
    h3 {
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 2px solid var(--ink);
      font-size: 17px;
    }
    @media (max-width: 900px) {
      .groups {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 520px) {
      .groups {
        grid-template-columns: 1fr;
      }
    }
  `,
  template: `
    <section id="habilidades" class="section">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">// habilidades</p>
          <h2 class="section-title">Stack e ferramentas</h2>
          <p class="section-lead">Tecnologias que usei em projetos reais, agrupadas por área.</p>
        </header>

        <div class="groups">
          @for (group of groups; track group.title) {
            <div>
              <h3>{{ group.title }}</h3>
              <ul class="chips">
                @for (skill of group.skills; track skill) {
                  <li class="chip">{{ skill }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
}
