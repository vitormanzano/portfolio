import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { SiteFooter } from './sections/site-footer/site-footer';
import { SiteHeader } from './sections/site-header/site-header';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, Hero, Projects, Skills, About, Contact, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#projetos">Pular para os projetos</a>
    <app-site-header />
    <main>
      <app-hero />
      <app-projects />
      <app-skills />
      <app-about />
      <app-contact />
    </main>
    <app-site-footer />
  `,
  styles: `
    .skip-link {
      position: absolute;
      left: 16px;
      top: -48px;
      z-index: 20;
      padding: 8px 12px;
      border-radius: 6px;
      background: var(--ink);
      color: var(--bg);
    }
    .skip-link:focus {
      top: 12px;
    }
  `,
})
export class App {}
