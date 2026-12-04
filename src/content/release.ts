export const formsEnabled =
  import.meta.env.MODE !== 'launch' || import.meta.env.PUBLIC_PAWSENSE_FORMS === 'enabled';

export const promotion = {
  tr: {
    status: 'Ürün durumu',
    shortStatus: 'Durum',
    statusHeading: 'PawSense geliştirme aşamasında.',
    statusBody: 'Henüz satış tarihi belirlenmedi. Çıkış duyurusunu bu sayfada paylaşacağız.',
    contact: 'Ürün hakkında bize yazın',
    privacyTitle: 'Gizlilik ve iletişim',
    privacyIntro: 'Bu tanıtım sitesinde haber listesi veya iletişim formu bulunmuyor. PawSense ekibine doğrudan e-postayla ulaşabilirsiniz.',
    emailHeading: 'E-posta ile iletişim',
    emailBody: 'Bize yazdığınızda e-posta adresiniz ve mesajınız PawSense ekibine Gmail üzerinden ulaşır. Bu bilgileri mesajınıza yanıt vermek için kullanırız. Gizlilikle ilgili sorularınızı da aynı adrese iletebilirsiniz.',
  },
  en: {
    status: 'Product status',
    shortStatus: 'Status',
    statusHeading: 'PawSense is in development.',
    statusBody: 'A release date has yet to be set. We’ll announce it here when it’s confirmed.',
    contact: 'Email us about PawSense',
    privacyTitle: 'Privacy and contact',
    privacyIntro: 'This product site has no mailing list or contact forms. You can email the PawSense team directly.',
    emailHeading: 'Contact by email',
    emailBody: 'When you email us, the PawSense team receives your email address and message through Gmail. We use them to reply to you. You can send privacy questions to the same address.',
  },
};
