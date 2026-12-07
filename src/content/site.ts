export type Locale = 'tr' | 'en';

export const site = {
  tr: {
    title: 'PawSense | Kedi ve köpekler için ultrasonik oda koruyucu',
    description: 'Açık kapıdan giren kedi veya köpeği kısa bir ultrasonik sesle yönlendirmek için geliştirilen PawSense’i tanıyın. Cihaz tasarımını ve evde yerleşim örneklerini inceleyin.',
    navLabel: 'Ana menü', menu: 'Menü', close: 'Kapat', home: 'Ana sayfa',
    why: 'Neden?', how: 'Nasıl çalışır?', placement: 'Odalar', design: 'Tasarım', questions: 'Sorular', registration: 'Çıkıştan haberdar ol', language: 'İngilizceye geç',
    headline: ['Kapı açık.', 'Oda size ait.'],
    intro: 'PawSense, kapıya yaklaşan kedi ve köpekleri tanıyıp kısa bir ultrasonik sesle yönlendirmek için geliştiriliyor.',
    explore: 'PawSense’i keşfet', film: 'Tanıtım videosu', filmTitle: 'PawSense tanıtım videosu', dismiss: 'Videoyu kapat',
    filmLabel: 'Konsept canlandırması', filmNote: 'Bu film, geliştirme aşamasındaki PawSense’in kullanım senaryosunu canlandırır.',
    alt: 'Kapı yanındaki alçak ahşap sekinin üzerinde dik duran PawSense. Mavi halkalı verici kapıdaki geçiş yoluna bakıyor.',
    filmAlt: 'Bir tekir kapıya yaklaşır. Eşiğe dönük, dik duran PawSense ve mavi halkalı ultrasonik vericisi görünür. Kedi dönüp avluya çıkar.',
    backToTop: 'Başa dön', concept: 'Ürün konsepti',
    footer: {
      nav: 'Alt menü', explore: 'Keşfet', whyLong: 'Neden PawSense?', help: 'Yardım', about: 'Hakkında',
      investors: 'Yatırımcı ve iş birlikleri', privacy: 'Gizlilik', email: 'E-posta gönder', languageShort: 'EN',
      rights: 'Tüm hakları saklıdır.',
    },
  },
  en: {
    title: 'PawSense | Ultrasonic room guard for cats and dogs',
    description: 'PawSense is being developed to guide cats and dogs away from an open doorway with a brief ultrasonic cue. Explore the device design and see where it fits at home.',
    navLabel: 'Main menu', menu: 'Menu', close: 'Close', home: 'Home',
    why: 'Why?', how: 'How it works', placement: 'Rooms', design: 'Design', questions: 'Questions', registration: 'Get launch updates', language: 'Switch to Turkish',
    headline: ['Open doors.', 'A room of your own.'],
    intro: 'We’re developing PawSense to recognise cats and dogs approaching an open doorway and guide them away with a brief ultrasonic cue.',
    explore: 'Explore PawSense', film: 'Product video', filmTitle: 'PawSense product video', dismiss: 'Close the video',
    filmLabel: 'Concept film', filmNote: 'This film illustrates how PawSense is designed to be used. The product is in development.',
    alt: 'PawSense stands upright on a low wooden bench by the door. Its blue-ringed emitter faces across the path through the doorway.',
    filmAlt: 'A tabby approaches the doorway. PawSense stands upright facing the threshold. A close-up shows its blue-ringed ultrasonic emitter before the cat turns back into the courtyard.',
    backToTop: 'Back to top', concept: 'Product concept',
    footer: {
      nav: 'Footer', explore: 'Explore', whyLong: 'Why PawSense?', help: 'Help', about: 'About',
      investors: 'Investors and partnerships', privacy: 'Privacy', email: 'Send an email', languageShort: 'TR',
      rights: 'All rights reserved.',
    },
  },
} as const;
