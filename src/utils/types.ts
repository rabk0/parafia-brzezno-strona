interface HarmonogramDnia {
  dzienMiesiaca: string;
  patronDnia: string;
  msze: Msza[];
}

interface Msza {
  godzina: string;
  intencje: IntencjaDB[];
}

interface IntencjaDB {
  intencja: string;
  zmarly?: boolean;
}

export type Harmonogram = HarmonogramDnia[];

export interface GalleryDimensions {
  src: string;
  width: number;
  height: number;
}
