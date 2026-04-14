import React from "react";

export interface PhilosophyNode {
  id: string;
  title: string;
  quote: string;
  summary: string;
  details?: string[];
  evidence?: string[];
  note?: string;
  pageNumber: number;
  sourceUrl: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface Faction {
  id: "idealism" | "materialism";
  name: string;
  title: string;
  description: string;
  color: string;
  accentColor: string;
  bgColor: string;
  nodes: PhilosophyNode[];
}
