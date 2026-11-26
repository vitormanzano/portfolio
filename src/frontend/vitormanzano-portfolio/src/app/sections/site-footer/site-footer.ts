import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    footer {
      padding-block: 32px;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 14px;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
    }
    a {
      color: var(--ink-2);
      text-underline-offset: 3px;
    }
    a:hover {
      color: var(--accent);
    }
  `,
  template: `
    <footer>
      <div class="container row">
        <p>© {{ year }} {{ profile.name }}</p>
        <p>
          Feito com Angular ·
          <a
            href="https://github.com/vitormanzano/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            >código-fonte</a
          >
        </p>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
}
