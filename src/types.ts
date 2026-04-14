import React from 'react';

export interface PhilosophyNode {
  id: string;
  title: string;
  quote: string;
  summary: string;
  pageNumber: number;
  sourceUrl: string;
}

export interface Faction {
  id: 'idealism' | 'materialism';
  name: string;
  title: string;
  description: string;
  color: string;
  accentColor: string;
  bgColor: string;
  nodes: PhilosophyNode[];
}
