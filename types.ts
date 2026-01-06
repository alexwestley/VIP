
export interface NavItem {
  label: string;
  href: string;
}

export interface SectorInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
  stats: {
    label: string;
    value: string;
  }[];
}

export interface MarketDataPoint {
  year: number;
  solar: number;
  ai: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: { title: string; uri: string }[];
}
