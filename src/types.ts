
export interface PhilosophyNode {
  id: string;
  title: string;
  summary: string;
  quote: string;
  pageNumber: number;
  sourceUrl: string;
}

export interface Faction {
  id: string;
  name: string;
  title: string;
  description: string;
  color: string;
  accentColor: string;
  bgColor: string;
  nodes: PhilosophyNode[];
}