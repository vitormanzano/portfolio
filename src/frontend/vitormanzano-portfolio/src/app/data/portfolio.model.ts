export interface Link {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  github: Link;
  linkedin: Link;
  resumeUrl: string;
  highlights: string[];
}

/** Uma camada do diagrama de arquitetura exibido quando o projeto não tem screenshot. */
export interface DiagramLayer {
  label: string;
  items: string[];
}

export interface CaseStudy {
  id: string;
  name: string;
  /** Ex.: "Projeto pessoal", "Projeto Integrador · PUC-Campinas". */
  context: string;
  status?: string;
  summary: string;
  role: string;
  team: string;
  period: string;
  stack: string[];
  problem: string;
  decisions: string[];
  challenges: string[];
  results: string[];
  repoUrl: string;
  /** Deixe vazio enquanto não houver deploy: o botão "Ver demo" só aparece quando existir. */
  demoUrl?: string;
  /** Screenshot ou GIF (caminho em /public). Sem ele, o card mostra o diagrama de arquitetura. */
  media?: { src: string; alt: string };
  diagram: DiagramLayer[];
}

export interface SideProject {
  name: string;
  description: string;
  stack: string[];
  url: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}
