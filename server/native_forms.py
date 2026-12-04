"""Native HTML form responses for visitors who browse without JavaScript."""
from html import escape


COPY = {
    "tr": {
        "subscribed": "Çıkış haberleri için talebiniz alındı.",
        "survey": "PawSense’i hangi odada kullanmak isterdiniz? (İsteğe bağlı)",
        "rooms": ["Yatak odası", "Çalışma odası", "Mutfak", "Başka bir oda"],
        "send": "Yanıtımı gönder", "skip": "Atla ve siteye dön", "back": "Siteye dön",
        "survey_done": "Yanıtınız için teşekkür ederiz.",
        "contact": "Mesajınız PawSense ekibinin gelen kutusuna ulaştı.",
        "invalid_email": "Geçerli bir e-posta adresi girin.",
        "invalid_message": "Mesajınız 5 ile 3000 karakter arasında olmalı.",
        "consent_required": "Ürün haberleri almak için ilgili kutuyu işaretleyin.",
        "invalid_room": "Listeden bir oda seçin.",
        "invalid_receipt": "Yanıtlama süresi doldu. Haber listesi kaydınız bu durumdan etkilenmez.",
        "rate_limited": "Çok fazla deneme yapıldı. Birkaç dakika sonra yeniden deneyin.",
        "unavailable": "Kayıt şu anda tamamlanamadı. Biraz sonra yeniden deneyin.",
        "invalid_request": "İstek tamamlanamadı. Lütfen formu siteden yeniden açın.",
    },
    "en": {
        "subscribed": "Your request for launch updates has been received.",
        "survey": "Which room would you use PawSense in? (Optional)",
        "rooms": ["Bedroom", "Study", "Kitchen", "Another room"],
        "send": "Send my answer", "skip": "Skip and return to the site", "back": "Return to the site",
        "survey_done": "Thank you for your feedback.",
        "contact": "Your message has reached the PawSense team’s inbox.",
        "invalid_email": "Enter a valid email address.",
        "invalid_message": "Your message must be between 5 and 3000 characters.",
        "consent_required": "Select the checkbox to receive product updates.",
        "invalid_room": "Choose a room from the list.",
        "invalid_receipt": "Your time to answer has expired. This does not affect your launch updates.",
        "rate_limited": "There have been too many attempts. Try again in a few minutes.",
        "unavailable": "We could not complete your submission. Please try again later.",
        "invalid_request": "We could not complete this request. Please reopen the form on the site.",
    },
}

ROOMS = ("bedroom", "study", "kitchen", "other")


def render(lang, path, result, purpose="partnership"):
    text = COPY[lang]
    is_signup = path == "/api/subscribe"
    is_contact = path == "/api/contact"
    home = "/en/" if lang == "en" else "/"
    back = home + "#kayit"
    if is_contact:
        back = "/en/investors/#contact" if lang == "en" else "/yatirimci/#iletisim"
        if purpose == "privacy":
            back = "/en/privacy/#basvuru" if lang == "en" else "/gizlilik/#basvuru"
    key = "contact" if is_contact else ("subscribed" if is_signup else "survey_done")
    message = text[key] if result["ok"] else text.get(result["error"], text["invalid_request"])
    next_step = ""
    link_text = text["back"]
    if result["ok"] and is_signup:
        receipt = escape(result["receipt"], quote=True)
        options = "".join(f'<option value="{slug}">{name}</option>' for slug, name in zip(ROOMS, text["rooms"]))
        next_step = (
            '<form action="/api/subscribe/room" method="post">'
            f'<input type="hidden" name="receipt" value="{receipt}">'
            f'<input type="hidden" name="lang" value="{lang}">'
            f'<label for="room">{text["survey"]}</label><select id="room" name="room" required>'
            f'<option value="">—</option>{options}</select><button>{text["send"]}</button></form>'
        )
        link_text = text["skip"]
    html = (
        f'<!doctype html><html lang="{lang}"><meta charset="utf-8"><meta name="viewport" '
        'content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">'
        '<title>PawSense</title><style>html{font:100%/1.55 system-ui;background:#f7f5ed;color:#193c30}'
        'main{max-width:38rem;margin:12vh auto;padding:1.5rem}h1{line-height:1.15;font-size:clamp(1.6rem,5vw,2.5rem)}'
        'form{margin:2rem 0}label{display:block}button,select{font:inherit;margin:.6rem .5rem .5rem 0;'
        'padding:.45rem .75rem;border:1px solid #6d8073;border-radius:.4rem}button{background:#214638;color:white}'
        'a{color:inherit}</style><main><b>PawSense</b>'
        f'<h1>{message}</h1>{next_step}<a href="{back}">{link_text}</a></main></html>'
    )
    return html.encode("utf-8")

