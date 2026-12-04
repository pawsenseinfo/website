export const rooms = ['bedroom', 'study', 'kitchen'] as const;
export const lighting = ['day', 'night'] as const;

const tr = {
  title: 'Evinizde nereye konur?',
  chooseRoom: 'Odayı seçin',
  chooseLight: 'Odanın ışığı',
  day: 'Gündüz',
  night: 'Akşam',
  lowLight: 'Eşiği akşamları da aydınlatan bir yer seçin. Kameranın düşük ışık performansı prototipte ölçülecek.',
  rooms: {
    bedroom: {
      name: 'Yatak odası',
      heading: 'Geçiş yolunu açık bırakın.',
      tip: 'PawSense’i kapıya yakın, alçak bir rafta uzun kenarı üzerinde dik konuma getirin. Mavi halkalı vericiyi evcil dostunuzun geçeceği yöne çevirin.',
      alt: 'Kapıdan bakıldığında PawSense, komodinin alt rafında dik duruyor. Vericinin önünde açık geçiş yolu, üst rafta kitap ve seramik lamba var.',
    },
    study: {
      name: 'Çalışma odası',
      heading: 'Kabloyu geçiş yolundan uzak tutun.',
      tip: 'Kitaplığın alçak rafında vericiyi eşiğe yöneltin. Alt kenardaki USB-C fişine yer bırakın ve kabloyu rafın arkasından geçirin.',
      alt: 'PawSense, kapının yanındaki kitaplığın alt rafında kitapların sağında dik duruyor. Mavi halkalı vericisi açık kapıya dönük.',
    },
    kitchen: {
      name: 'Mutfak',
      heading: 'Kuru bir yüzey seçin.',
      tip: 'Lavabodan ve ocaktan uzakta, kuru bir dolap yanı seçin. Kutuyu alt rafın biraz üstüne asıp ön yüzünü geçiş yoluna çevirebilirsiniz.',
      alt: 'PawSense, mutfak dolabının ahşap panelinde rafın biraz üstüne asılı. Mavi halkalı verici girişe dönük, ince güç kablosu alttan arkaya uzanıyor.',
    },
  },
};

const en: typeof tr = {
  title: 'Where would it go in your home?',
  chooseRoom: 'Choose a room',
  chooseLight: 'Room lighting',
  day: 'Day',
  night: 'Evening',
  lowLight: 'Choose a doorway that stays lit in the evening. Low-light camera performance will be measured on the prototype.',
  rooms: {
    bedroom: {
      name: 'Bedroom',
      heading: 'Keep the doorway clear.',
      tip: 'Stand PawSense on its long edge on a low shelf near the door. Aim the blue-ringed emitter along the path your pet takes.',
      alt: 'Seen from the doorway, PawSense stands upright on the bottom shelf of a bedside table facing the open path. A book and a ceramic lamp sit above it.',
    },
    study: {
      name: 'Study',
      heading: 'Keep the cable off the walkway.',
      tip: 'Aim the emitter towards the threshold from a low bookshelf. Leave clearance for the USB-C plug on the bottom edge and route the cable behind the shelf.',
      alt: 'PawSense stands upright to the right of two books on a low shelf beside the study door. The blue-ringed emitter faces the open doorway.',
    },
    kitchen: {
      name: 'Kitchen',
      heading: 'Choose a dry surface.',
      tip: 'Choose a dry cabinet end away from the sink and hob. You can hang the device just above the lower shelf with its front facing the walkway.',
      alt: 'PawSense hangs from the wood panel just above the lower kitchen shelf. The blue-ringed emitter faces the entrance, with a slim power lead running behind the shelf.',
    },
  },
};

export const placement = { tr, en };
