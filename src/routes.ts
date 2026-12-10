export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Start', pageFile: 'HomePage' },
  { path: '/hausmeister-reinigung', label: 'Hausmeister & Reinigung', pageFile: 'HausmeisterReinigungPage' },
  { path: '/garten-winterdienst', label: 'Garten & Winterdienst', pageFile: 'GartenWinterdienstPage' },
  { path: '/erd-pflasterarbeiten', label: 'Erd- & Pflasterarbeiten', pageFile: 'ErdPflasterarbeitenPage' },
  { path: '/bau-montage', label: 'Bau & Montage', pageFile: 'BauMontagePage' },
  { path: '/kontakt', label: 'Kontakt', pageFile: 'KontaktPage' },
  { path: '/impressum', label: 'Impressum', pageFile: 'ImpressumPage' },
  { path: '/datenschutz', label: 'Datenschutz', pageFile: 'DatenschutzPage' },
];
