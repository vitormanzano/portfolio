import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .panel {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 48px;
      align-items: center;
      padding: 48px;
      border-radius: var(--radius);
      background: var(--ink);
      color: var(--bg);
    }
    .panel .eyebrow {
      color: color-mix(in srgb, var(--bg) 65%, transparent);
    }
    h2 {
      margin-top: 12px;
      font-size: clamp(28px, 4vw, 40px);
    }
    .lead {
      margin-top: 16px;
      color: color-mix(in srgb, var(--bg) 75%, transparent);
      font-size: 17px;
    }
    .where {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 20px;
      font-weight: 600;
    }
    .links {
      display: grid;
      gap: 12px;
      list-style: none;
    }
    .links a {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 16px 18px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--bg) 8%, transparent);
      border: 1px solid color-mix(in srgb, var(--bg) 14%, transparent);
      text-decoration: none;
      transition: background-color 0.15s ease;
      --icon-size: 20px;
    }
    .links a:hover {
      background: color-mix(in srgb, var(--bg) 16%, transparent);
    }
    .label {
      display: grid;
      line-height: 1.35;
      min-width: 0;
    }
    .label small {
      color: color-mix(in srgb, var(--bg) 65%, transparent);
      font-size: 13px;
    }
    .label span {
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .arrow {
      margin-left: auto;
      opacity: 0.6;
    }
    @media (max-width: 900px) {
      .panel {
        grid-template-columns: 1fr;
        padding: 32px 24px;
        gap: 32px;
      }
    }
  `,
  template: `
    <section id="contato" class="section">
      <div class="container">
        <div class="panel">
          <div>
            <p class="eyebrow">// contato</p>
            <h2>Vamos conversar?</h2>
            <p class="lead">
              Estou disponível para estágio em desenvolvimento .NET e Angular. O jeito mais rápido
              de falar comigo é por e-mail ou LinkedIn.
            </p>
            <p class="where">
              <app-icon name="pin" />
              {{ profile.availability }}
            </p>
          </div>

          <ul class="links">
            <li>
              <a [href]="'mailto:' + profile.email">
                <app-icon name="mail" />
                <span class="label"
                  ><small>E-mail</small><span>{{ profile.email }}</span></span
                >
                <app-icon class="arrow" name="external" />
              </a>
            </li>
            <li>
              <a [href]="profile.linkedin.url" target="_blank" rel="noopener noreferrer">
                <app-icon name="linkedin" />
                <span class="label"
                  ><small>LinkedIn</small><span>{{ profile.linkedin.label }}</span></span
                >
                <app-icon class="arrow" name="external" />
              </a>
            </li>
            <li>
              <a [href]="profile.github.url" target="_blank" rel="noopener noreferrer">
                <app-icon name="github" />
                <span class="label"
                  ><small>GitHub</small><span>{{ profile.github.label }}</span></span
                >
                <app-icon class="arrow" name="external" />
              </a>
            </li>
            <li>
              <a [href]="profile.resumeUrl" download>
                <app-icon name="download" />
                <span class="label"><small>Currículo</small><span>Baixar PDF</span></span>
                <app-icon class="arrow" name="external" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly profile = PROFILE;
}
