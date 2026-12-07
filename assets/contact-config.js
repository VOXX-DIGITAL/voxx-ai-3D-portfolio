window.VOXX_CONTACTS=Object.freeze({website:'https://voxx.in',github:'https://github.com/VOXX-DIGITAL',instagram:'https://www.instagram.com/voxx_site/',whatsapp:'https://wa.me/918485800930',telegram:'https://t.me/voxxsite',email:'mailto:voxxdigital12@gmail.com'});
document.querySelectorAll('a[href*="instagram.com"]').forEach(a=>a.href=VOXX_CONTACTS.instagram);
document.querySelectorAll('a[href*="t.me/"]').forEach(a=>a.href=VOXX_CONTACTS.telegram);
document.querySelectorAll('a[href^="mailto:"]').forEach(a=>a.href=VOXX_CONTACTS.email);
document.querySelectorAll('a[href*="github.com/VOXX-DIGITAL"]').forEach(a=>a.href=VOXX_CONTACTS.github);