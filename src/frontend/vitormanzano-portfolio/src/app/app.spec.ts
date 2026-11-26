import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CASE_STUDIES, PROFILE } from './data/portfolio.data';

describe('App', () => {
  async function render(): Promise<HTMLElement> {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the name and role in the hero', async () => {
    const el = await render();
    expect(el.querySelector('h1')?.textContent).toContain(PROFILE.name);
    expect(el.querySelector('.role')?.textContent).toContain('.NET & Angular');
  });

  it('renders every section the navigation links to', async () => {
    const el = await render();
    for (const id of ['inicio', 'projetos', 'habilidades', 'sobre', 'contato']) {
      expect(el.querySelector(`#${id}`), id).toBeTruthy();
    }
  });

  it('renders one case study per project, each with a link to its code', async () => {
    const el = await render();
    const cards = el.querySelectorAll('app-case-study');
    expect(cards.length).toBe(CASE_STUDIES.length);
    cards.forEach((card, i) => {
      const repoLink = card.querySelector<HTMLAnchorElement>('.actions a');
      expect(repoLink?.href).toBe(CASE_STUDIES[i].repoUrl);
    });
  });

  it('shows the demo button only for projects with a demo url', async () => {
    const el = await render();
    const withDemo = CASE_STUDIES.filter((p) => p.demoUrl).length;
    const demoButtons = [...el.querySelectorAll('app-case-study .actions a')].filter((a) =>
      a.textContent?.includes('Ver demo'),
    );
    expect(demoButtons.length).toBe(withDemo);
  });
});
