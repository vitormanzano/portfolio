import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CASE_STUDIES, SIDE_PROJECTS } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon';
import { CaseStudyCard } from './case-study';

@Component({
  selector: 'app-projects',
  imports: [CaseStudyCard, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .cases {
      display: grid;
      gap: 32px;
    }
    .more {
      margin-top: 64px;
    }
    .more h3 {
      font-size: 20px;
      margin-bottom: 20px;
    }
    .side {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
      list-style: none;
    }
    .side a {
      display: grid;
      gap: 10px;
      height: 100%;
      padding: 20px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
      text-decoration: none;
      transition: border-color 0.15s ease;
    }
    .side a:hover {
      border-color: var(--accent);
    }
    .side-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 600;
    }
    .side-head app-icon {
      color: var(--muted);
    }
    .side p {
      color: var(--ink-2);
      font-size: 15px;
    }
  `,
  template: `
    <section id="projetos" class="section">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">// projetos em destaque</p>
          <h2 class="section-title">O que eu construí</h2>
          <p class="section-lead">
            Cada projeto com o problema, o meu papel, as decisões técnicas e o resultado.
          </p>
        </header>

        <div class="cases">
          @for (project of caseStudies; track project.id; let i = $index) {
            <app-case-study [project]="project" [index]="i" />
          }
        </div>

        <div class="more">
          <h3>Outros projetos</h3>
          <ul class="side">
            @for (project of sideProjects; track project.name) {
              <li>
                <a [href]="project.url" target="_blank" rel="noopener noreferrer">
                  <span class="side-head">
                    {{ project.name }}
                    <app-icon name="external" />
                  </span>
                  <p>{{ project.description }}</p>
                  <ul class="chips">
                    @for (tech of project.stack; track tech) {
                      <li class="chip">{{ tech }}</li>
                    }
                  </ul>
                </a>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly caseStudies = CASE_STUDIES;
  protected readonly sideProjects = SIDE_PROJECTS;
}
