import i18next from '../../i18n';

const {t} = i18next;

const display = [
  // ... (pełną zawartość pliku konfiguracyjnego z ustawieniami wyświetlania, rozdzielczością, proporcjami 19.5:9 dla Honor 600 Pro, dekoderem i wydajnością znajdziesz w repozytorium źródłowym)
  {
    name: 'video_format',
    type: 'radio',
    title: t('Video stream format'),
    description: t('Select video stream format, if you want video fullscreen, please select Stretch or Zoom'),
    data: [
      {value: '', text: t('Aspect ratio')},
      {value: '19.5:9', text: '19.5:9 (Honor 600 Pro)'},
      {value: 'Stretch', text: t('Stretch')},
      {value: 'Zoom', text: t('Zoom')},
      // ... pozostałe proporcje obrazu
    ],
  },
  // ... pozostałe opcje wyświetlania i wydajności
];

export default display;
