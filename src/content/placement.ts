export const rooms = ['bedroom', 'study', 'kitchen'] as const;
export const lighting = ['day', 'night'] as const;

const tr = {
  title: 'Hangi oda size kalsın?',
  placeLabel: 'Nereye konur?',
  chooseRoom: 'Odayı seçin',
  chooseLight: 'Odanın ışığı',
  day: 'Gündüz',
  night: 'Akşam',
  lowLight: 'Eşiği akşamları da aydınlatan bir yer seçin. Kameranın düşük ışık performansı prototipte ölçülecek.',
  rooms: {
    bedroom: {
      name: 'Yatak odası',
      heading: 'Uykunuz bölünmesin.',
      story: 'Kapıyı kapatınca oda havasız kalır, kapı da tırmalanır. PawSense ile kapı açık durur. Evcil dostunuz eşiğe yaklaştığında kısa bir uyarıyla yön değiştirmesi hedefleniyor.',
      tip: 'Geçiş yolunu açık bırakın. PawSense’i kapıya yakın, alçak bir rafta uzun kenarı üzerinde dik konuma getirin. Mavi halkalı vericiyi evcil dostunuzun geçeceği yöne çevirin.',
      alt: 'Kapıdan bakıldığında PawSense, komodinin alt rafında dik duruyor. Vericinin önünde açık geçiş yolu, üst rafta kitap ve seramik lamba var.',
    },
    study: {
      name: 'Çalışma odası',
      heading: 'Toplantınız bölünmesin.',
      story: 'Klavye, şarj kabloları, masadaki kahve. Çalışırken kapıyı kapatmak istemiyorsanız eşiği PawSense izlesin.',
      tip: 'Kabloyu geçiş yolundan uzak tutun. Kitaplığın alçak rafında vericiyi eşiğe yöneltin. Alt kenardaki USB-C fişine yer bırakın ve kabloyu rafın arkasından geçirin.',
      alt: 'PawSense, kapının yanındaki kitaplığın alt rafında kitapların sağında dik duruyor. Mavi halkalı vericisi açık kapıya dönük.',
    },
    kitchen: {
      name: 'Mutfak',
      heading: 'Tezgâh size kalsın.',
      story: 'Soğumaya bırakılan yemek, sıcak fırın, yerdeki cam kırığı. PawSense, mutfağa girilmesini istemediğiniz anlarda eşiği sizin yerinize izlemek üzere tasarlanıyor.',
      tip: 'Kuru bir yüzey seçin. Lavabodan ve ocaktan uzakta, kuru bir dolap yanı seçin. Kutuyu alt rafın biraz üstüne asıp ön yüzünü geçiş yoluna çevirebilirsiniz.',
      alt: 'PawSense, mutfak dolabının ahşap panelinde rafın biraz üstüne asılı. Mavi halkalı verici girişe dönük, ince güç kablosu alttan arkaya uzanıyor.',
    },
  },
};

const en: typeof tr = {
  title: 'Which room stays yours?',
  placeLabel: 'Where it goes',
  chooseRoom: 'Choose a room',
  chooseLight: 'Room lighting',
  day: 'Day',
  night: 'Evening',
  lowLight: 'Choose a doorway that stays lit in the evening. Low-light camera performance will be measured on the prototype.',
  rooms: {
    bedroom: {
      name: 'Bedroom',
      heading: 'Sleep through the morning.',
      story: 'A shut door means a stuffy room and scratching outside it. With PawSense the door stays open, and a brief cue is meant to turn your pet around at the threshold.',
      tip: 'Keep the doorway clear. Stand PawSense on its long edge on a low shelf near the door. Aim the blue-ringed emitter along the path your pet takes.',
      alt: 'Seen from the doorway, PawSense stands upright on the bottom shelf of a bedside table facing the open path. A book and a ceramic lamp sit above it.',
    },
    study: {
      name: 'Study',
      heading: 'Keep your calls uninterrupted.',
      story: 'Keyboard, charging cables, the coffee on your desk. If you would rather not shut yourself in while you work, let PawSense watch the doorway.',
      tip: 'Keep the cable off the walkway. Aim the emitter towards the threshold from a low bookshelf. Leave clearance for the USB-C plug on the bottom edge and route the cable behind the shelf.',
      alt: 'PawSense stands upright to the right of two books on a low shelf beside the study door. The blue-ringed emitter faces the open doorway.',
    },
    kitchen: {
      name: 'Kitchen',
      heading: 'Keep the counter to yourself.',
      story: 'Food left to cool, a hot oven, broken glass on the floor. PawSense is being designed to watch the doorway for you when the kitchen should be off limits.',
      tip: 'Choose a dry surface. Choose a dry cabinet end away from the sink and hob. You can hang the device just above the lower shelf with its front facing the walkway.',
      alt: 'PawSense hangs from the wood panel just above the lower kitchen shelf. The blue-ringed emitter faces the entrance, with a slim power lead running behind the shelf.',
    },
  },
};

export const placement = { tr, en };
