export enum FormType {
  RECEPTION = 'RECEPTION',
  FIXATION = 'FIXATION',
  RESERVES = 'RESERVES',
  HOME = 'HOME'
}

export interface ReceptionData {
  zone: string;
  date: string;
  supportType: 'BETON' | 'METAL' | 'BOIS' | 'MACONNERIE';
  etatSurface: 'CONFORME' | 'NON_CONFORME';
  planeite: 'CONFORME' | 'NON_CONFORME';
  humidite: 'SEC' | 'HUMIDE';
  observations: string;
}

export interface FixationData {
  element: string; // e.g., Grille, Garde-corps
  typeFixation: 'CHIMIQUE' | 'MECANIQUE' | 'SOUDURE';
  coupleSerrage: boolean; // Checked
  verticalite: boolean; // Checked
  visuel: boolean; // Checked
  observations: string;
}

export interface Reserve {
  id: string;
  description: string;
  location: string;
  photoUrl?: string;
  status: 'OUVERTE' | 'LEVEE';
  date: string;
}

export interface ReportState {
  generatedText: string | null;
  isLoading: boolean;
  error: string | null;
}