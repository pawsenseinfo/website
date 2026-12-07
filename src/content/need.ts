const tr = {
  moments: {
    title: 'Evi paylaşıyorsunuz. Her odayı değil.',
    lead: 'Kedinizi ya da köpeğinizi seviyorsunuz. Yine de bazı odaların size kalmasını istiyorsunuz. Sıradan bir gün şöyle geçiyor.',
    items: [
      { time: '05:40', room: 'Yatak odası', text: 'Kapı aralık. Kediniz yastığınıza yerleşiyor ve gün sizin için de başlıyor.' },
      { time: '10:15', room: 'Çalışma odası', text: 'Görüntülü toplantıdasınız. Klavyenin üzerinden bir kuyruk geçiyor.' },
      { time: '13:30', room: 'Mutfak', text: 'Yemeği soğuması için tezgâha bıraktınız. Telefon çaldı ve tezgâh artık yalnız değil.' },
      { time: '20:00', room: 'Misafir odası', text: 'Kedi tüyüne alerjisi olan arkadaşınız bu gece sizde kalıyor. Temiz çarşafı serdiniz; kapı sabaha kadar kapalı durmalı.' },
      { time: '23:30', room: 'Yatak odası', text: 'Bu gece kapıyı kapatıyorsunuz. Birkaç dakika sonra tırmalama başlıyor.' },
    ],
  },
  remedies: {
    title: 'Bugünkü çareler sizi de kısıtlıyor.',
    items: [
      { id: 'closed', name: 'Kapıyı kapatmak', text: 'Oda havasız ve karanlık kalır. Kapı tırmalanır, sonunda kalkıp açarsınız.' },
      { id: 'gate', name: 'Bebek kapısı', text: 'Çoğu kedi üstünden atlar. Siz de her geçişte açıp kapatırsınız.' },
      { id: 'spray', name: 'Sprey ve bant', text: 'Kokusu ve izi odada kalır. Etkisi hayvandan hayvana değişir.' },
      { id: 'pawsense', name: 'PawSense', text: 'Kapı açık kalır; hava, ışık ve siz serbestçe geçersiniz. Cihaz, yalnızca bir kedi ya da köpek yaklaştığında kısa bir ultrasonik uyarı vermek üzere tasarlanıyor.' },
    ],
  },
};

const en: typeof tr = {
  moments: {
    title: 'You share the house. Not every room.',
    lead: 'You love your cat or dog. You would still like a few rooms to stay yours. An ordinary day goes like this.',
    items: [
      { time: '05:40', room: 'Bedroom', text: 'The door is ajar. Your cat settles on your pillow, and your day starts too.' },
      { time: '10:15', room: 'Study', text: 'You’re on a video call. A tail crosses the keyboard.' },
      { time: '13:30', room: 'Kitchen', text: 'You left lunch on the counter to cool. The phone rang, and the counter now has company.' },
      { time: '20:00', room: 'Guest room', text: 'A friend with a cat allergy is staying tonight. The sheets are fresh, and the door has to stay shut until morning.' },
      { time: '23:30', room: 'Bedroom', text: 'Tonight you shut the door. A few minutes later the scratching starts.' },
    ],
  },
  remedies: {
    title: 'Today’s fixes get in your way too.',
    items: [
      { id: 'closed', name: 'Shutting the door', text: 'The room turns stuffy and dark. The door gets scratched, and in the end you get up and open it.' },
      { id: 'gate', name: 'A baby gate', text: 'Most cats jump straight over it. You open and close it every time you pass.' },
      { id: 'spray', name: 'Sprays and tape', text: 'The smell and the marks stay in the room. Results vary from one animal to the next.' },
      { id: 'pawsense', name: 'PawSense', text: 'The door stays open, so air, light and you pass freely. The device is being designed to give a brief ultrasonic cue only when a cat or dog approaches.' },
    ],
  },
};

export const need = { tr, en };
