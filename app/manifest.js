export default function manifest() {
  return {
    name: 'DRA PHARMACEUTICAL - A Division Starzac Formulation',
    short_name: 'DRA Pharma',
    description: 'Manufacturer of certified pharmaceutical formulations including Dranac-Forte TC, Lactaloss-DSF, and D-P.',
    start_url: '/',
    display: 'standalone',
    background_color: '#091e3a',
    theme_color: '#091e3a',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
