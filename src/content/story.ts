const tr = {
  how: {
    label: 'Nasıl çalışır',
    title: 'PawSense kapı eşiğinde nasıl çalışır?',
    detailsLink: 'Ultrasonik vericiyi inceleyin',
    steps: [
      { title: 'Kapı eşiğini izler', description: 'PawSense’i dik yerleştirin. Kamera ve mavi halkalı verici, evcil dostunuzun kapıdan geçtiği yöne baksın.' },
      { title: 'Yaklaşanı tanır', description: 'PawSense, kamera görüntüsünü cihaz üzerinde işleyerek kedi ve köpekleri kapıdan geçen insanlardan ayırmak üzere tasarlanıyor.' },
      { title: 'Kısa bir uyarı verir', description: 'Tasarımda, bir kedi ya da köpek algılandığında verici kısa bir ultrasonik uyarı gönderir.', details: true },
    ],
  },
  design: {
    label: 'Ürün tasarımı',
    title: 'Kapının yanında, evin bir parçası.',
    description: 'Ultrasonik verici, fildişi ön yüzün konik yuvasına oturuyor. Pati izi ve PawSense yazısı aynı yüzeye işlenmiş.',
    viewsLabel: 'Bakış açısı',
    views: [
      { file: 'studio', name: 'Çaprazdan', alt: 'PawSense ahşap konsolda dik duruyor. Sağdaki mavi halkalı verici kapı eşiğine dönük.' },
      { file: 'top', name: 'Önden', alt: 'Dik duran PawSense’in ön yüzünde sağda verici, solda kamera ve sol altta kapağa işlenmiş pati ile PawSense yazısı görülüyor.' },
      { file: 't40', name: 'Verici', alt: 'Dik duran ön panelde konik yuva, mavi çeper ve metal örgülü verici yüzeyi.' },
    ],
    film: 'Kasayı farklı açılardan gör',
    close: 'Kapat',
    specs: [
      { term: 'Besleme', value: '5 V / USB-C' },
      { term: 'Görüntü', value: 'Cihaz üzerinde işleme' },
      { term: 'Uyarı sesi', value: 'İnsan kulağının duymadığı ultrasonik ses' },
      { term: 'Yüzey', value: 'Mat plastik' },
    ],
  },
  faq: {
    label: 'Sık sorulan sorular',
    title: 'Merak edilenler.',
    placementLink: 'Oda yerleşimlerini görün',
    items: [
      { question: 'PawSense nereye yerleştirilir?', answer: 'Cihazı kapının yanında dik konumlandırıp ön yüzünü evcil dostunuzun geçiş yoluna çevirin. Güç fişi alt kenardan takılır. Rafta kablo geçişi olan bir yer seçebilir veya cihazı arkasındaki iki askı yuvasından asıp fişe altta yer bırakabilirsiniz.', placement: true },
      { question: 'Kedim veya köpeğim bu sese nasıl tepki verebilir?', answer: 'Amaç, kapıya yaklaşan hayvanı kısa bir sesle yönlendirmek. Henüz paylaşabileceğimiz davranış testi sonuçları yok. Prototip değerlendirmesinde hem yön değiştirme hem de olası rahatsızlık belirtileri gözlemlenecek.' },
      { question: 'Kamera görüntü kaydediyor mu?', answer: 'Tasarımda görüntünün cihaz üzerinde işlenmesi ve buluta gönderilmemesi hedefleniyor. Görüntü kaydı ve saklama davranışı fiziksel prototipte doğrulandığında ayrıntıları burada paylaşacağız.' },
      { question: 'Cihaz sürekli ses mi verir?', answer: 'Uyarının yalnızca bir kedi ya da köpek tanındığında kısa süreyle verilmesi hedefleniyor.' },
      { question: 'Düşük ışıkta çalışır mı?', answer: 'Kameranın hangi ışık koşullarında güvenilir tanıma yapabildiği prototip testlerinde değerlendirilecek.' },
    ],
  },
  availability: {
    title: 'Çıkıştan haberdar ol',
    text: 'PawSense geliştirme aşamasında. Geliştirme haberleri ve satış duyurusu için listeye katılabilirsiniz.',
  },
};

const en: typeof tr = {
  how: {
    label: 'How it works',
    title: 'How does PawSense work at the doorway?',
    detailsLink: 'See the ultrasonic emitter',
    steps: [
      { title: 'Watches the doorway', description: 'Place PawSense upright. Face the camera and blue-ringed emitter towards the path your pet takes through the doorway.' },
      { title: 'Recognises who is there', description: 'PawSense is being designed to process camera images on the device and distinguish cats and dogs from people passing through the doorway.' },
      { title: 'Gives a brief cue', description: 'The emitter is designed to give a short ultrasonic cue when a cat or dog is detected.', details: true },
    ],
  },
  design: {
    label: 'Product design',
    title: 'At the doorway. At home.',
    description: 'The ultrasonic emitter sits in a tapered recess in the ivory front panel. A paw print and the PawSense name are engraved in the same surface.',
    viewsLabel: 'Viewing angle',
    views: [
      { file: 'studio', name: 'Three-quarter', alt: 'PawSense standing upright on the wooden console, with the blue-ringed emitter aimed towards the doorway.' },
      { file: 'top', name: 'Front', alt: 'The upright front face of PawSense, with the emitter on the right, the camera on the left and the engraved paw and name below.' },
      { file: 't40', name: 'Emitter', alt: 'The upright front panel with a tapered recess, blue ring and woven metal emitter face.' },
    ],
    film: 'View the housing from different angles',
    close: 'Close',
    specs: [
      { term: 'Power', value: '5 V / USB-C' },
      { term: 'Vision', value: 'On-device processing' },
      { term: 'Cue', value: 'Ultrasonic sound people can’t hear' },
      { term: 'Finish', value: 'Matte plastic' },
    ],
  },
  faq: {
    label: 'Frequently asked questions',
    title: 'A few more details.',
    placementLink: 'See the room setups',
    items: [
      { question: 'Where does PawSense go?', answer: 'Place it upright beside the door, facing the path your pet takes. Power connects at the lower edge. Choose a shelf with a cable opening, or hang the unit from its two rear mounting slots and leave room underneath for the plug.', placement: true },
      { question: 'How might my cat or dog respond to the sound?', answer: 'The aim is to guide an animal at the doorway with a brief sound. We have no behavioural test results to share yet. The prototype evaluation will look at whether animals change direction and whether they show signs of discomfort.' },
      { question: 'Does the camera record images?', answer: 'The design calls for on-device image processing without sending footage to the cloud. We will publish details about recording and retention once they have been verified on the physical prototype.' },
      { question: 'Does it emit sound continuously?', answer: 'The design calls for a brief ultrasonic cue only when a cat or dog is recognised.' },
      { question: 'Will it work in low light?', answer: 'Prototype testing will establish the lighting conditions in which the camera can recognise an animal reliably.' },
    ],
  },
  availability: {
    title: 'Get launch updates',
    text: 'PawSense is in development. Join the list for product updates and news of its release.',
  },
};

export const story = { tr, en };
