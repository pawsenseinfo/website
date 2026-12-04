const tr = {
  title: 'Yatırımcılar ve iş ortakları | PawSense',
  description: 'PawSense oda koruyucusunun kart ve kasa tasarımını, planlanan prototip testlerini ve yatırım veya üretim iş birliği için ekibe nasıl ulaşabileceğinizi öğrenin.',
  heading: 'Yatırımcılar ve iş ortakları',
  intro: 'Kapısını açık bırakmak isteyen evcil hayvan sahipleri için bir oda koruyucu geliştiriyoruz. PawSense’in kamerasıyla eşiğe yaklaşan kedi veya köpeği tanımasını ve kısa bir ultrasonik uyarıyla yönlendirmesini hedefliyoruz.',
  contactLink: 'Ekiple iletişime geçin',
  contactId: 'iletisim',
  photoAlt: 'Dik duran fildişi kasanın ön yüzünde kamera açıklığı ve mavi halkalı tek ultrasonik verici.',
  photoCaption: 'PawSense kasa tasarımının 3B görselleştirmesi.',
  project: [
    {
      heading: 'Kimin için geliştiriyoruz?',
      body: 'Evden çalışan biri, odasını havalandırmak için kapıyı açık bırakmak ve toplantı sırasında kedisini odanın dışında tutmak isteyebilir. Bugünkü seçenekleri arasında kapıyı kapatmak, girişe bariyer koymak veya kediyi her gelişinde kendisi yönlendirmek var.',
    },
    {
      heading: 'Bugün geldiğimiz nokta',
      body: 'PawSense ekibi taşıyıcı kartın yerleşimini ve kasanın üç boyutlu modelini hazırladı. Tasarımda kamera ve tek ultrasonik verici aynı yöne bakıyor. İlk donanımda kartın kasaya uyumunu, USB-C bağlantısını ve vericinin çıkışını ölçeceğiz.',
    },
  ],
  testHeading: 'İlk prototipte neyi ölçeceğiz?',
  tests: [
    { title: 'Kapıdaki geçişler', body: 'İnsan, kedi ve köpek geçişlerini gündüz ve düşük ışıkta ayrı değerlendireceğiz. Deneme sayısıyla birlikte kaçırılan geçişleri ve yanlış uyarıları kaydedeceğiz.' },
    { title: 'Sese verilen tepki', body: 'Önce sesin seviyesini ve süresini ölçeceğiz. Hayvanın yön değiştirip değiştirmediğini ve olası rahatsızlık belirtilerini bir davranış uzmanıyla değerlendirmeyi hedefliyoruz.' },
    { title: 'Evde kullanım', body: 'Kurulumun farklı kapılarda ne kadar sürdüğünü, kameranın eşiği görüp görmediğini ve güç kablosunun geçiş yolundan uzak kalıp kalmadığını inceleyeceğiz.' },
  ],
  contactHeading: 'PawSense ekibine yazın',
  contactBody: 'Prototip üretimi, hayvan davranışının değerlendirilmesi veya yatırım üzerine görüşmek için bize ulaşabilirsiniz.',
};

const en: typeof tr = {
  title: 'Investors and partners | PawSense',
  description: 'Explore the electronics and housing design for the PawSense room guard, see what the team plans to test and get in touch about investment or manufacturing.',
  heading: 'Investors and partners',
  intro: 'We’re developing a room guard for people who want to leave a door open. PawSense is designed to recognise a cat or dog approaching the threshold and give a brief ultrasonic cue to guide it away.',
  contactLink: 'Contact the team',
  contactId: 'contact',
  photoAlt: 'The upright ivory housing has a camera aperture and a single blue-ringed ultrasonic emitter on its front face.',
  photoCaption: '3D rendering of the PawSense housing design.',
  project: [
    {
      heading: 'Who we’re designing for',
      body: 'Someone working from home might want to leave their office door open for fresh air and keep their cat outside during a meeting. Today they can close the door, put up a gate or redirect the cat each time it approaches.',
    },
    {
      heading: 'Where we are today',
      body: 'The PawSense team has laid out the carrier board and modelled the enclosure in 3D. The camera and single ultrasonic emitter face the same direction. On the first assembled unit, we plan to check the board fit and USB-C connection and measure the emitter output.',
    },
  ],
  testHeading: 'What will we test first?',
  tests: [
    { title: 'Doorway detection', body: 'We plan to observe people, cats and dogs passing through a doorway in daylight and in low light. For each condition, we’ll record the number of trials, missed passages and false triggers.' },
    { title: 'The animal’s response', body: 'We’ll first measure the sound level and duration. We then aim to work with an animal behaviour specialist to assess whether the animal changes direction and whether it shows signs of discomfort.' },
    { title: 'Setting up at home', body: 'We plan to measure setup time at different doors and check whether the camera has a clear view of the threshold and the power cable stays out of the walkway.' },
  ],
  contactHeading: 'Get in touch with PawSense',
  contactBody: 'Contact the team to discuss prototype manufacturing, animal behaviour assessment or investment.',
};

export const investors = { tr, en };
