export const productDetails = {
  tr: {
    title: 'PawSense’e yakından bakın',
    choose: 'Görünüm seçin',
    views: [
      { id: 't40', name: 'Ultrasonik verici', description: 'Kasa dik durduğunda ön yüzdeki tek verici kapı eşiğine doğru bakar.', alt: 'Dik duran ön panelde konik yuva, mavi çeper ve metal örgülü verici yüzeyi.' },
      { id: 'mark', name: 'Pati izi', description: 'Pati ve PawSense yazısı doğrudan fildişi kapağa işlenmiş.', alt: 'Kapağa işlenmiş dört parmaklı pati ve PawSense yazısının yakın görünümü.' },
      { id: 'side', name: 'Yan profil', description: 'Kasa, geniş alt kenarı üzerinde dik durur. İnce koyu çizgi arka kapağın gövdeyle birleştiği yeri gösterir.', alt: 'Ahşaba oturan fildişi gövdenin yan yüzü, yuvarlatılmış alt köşesi ve arkadaki ince koyu birleşim çizgisi.' },
    ],
  },
  en: {
    title: 'Explore PawSense in close-up',
    choose: 'Choose a view',
    views: [
      { id: 't40', name: 'Ultrasonic emitter', description: 'With the case standing upright, the single emitter on the front faces the doorway.', alt: 'The upright front panel with a tapered recess, blue ring and woven metal emitter face.' },
      { id: 'mark', name: 'Paw print', description: 'The paw print and PawSense name are engraved directly into the ivory lid.', alt: 'Close-up of the four-toed paw print and the PawSense name engraved in the lid.' },
      { id: 'side', name: 'Side profile', description: 'The case stands on its broad lower edge. A slim dark seam follows the joint between the body and the rear cover.', alt: 'The ivory side wall on the wooden surface, with a rounded lower corner and a slim dark seam at the rear.' },
    ],
  },
} as const;
