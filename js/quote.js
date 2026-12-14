// Citation de l'intro : stockée encodée (pas en clair dans le code), version cryptée générée en « leet »
const QUOTES = {
  fr: 'TOKAmWludGVsbGlnZW5jZSwgY+KAmWVzdCBsYSBjYXBhY2l0w6kgZGUgc+KAmWFkYXB0ZXIgYXUgY2hhbmdlbWVudC4=',
  en: 'SW50ZWxsaWdlbmNlIGlzIHRoZSBhYmlsaXR5IHRvIGFkYXB0IHRvIGNoYW5nZS4=',
};
const decode = b => new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0)));
const quoteText = () => decode(QUOTES[LANG] || QUOTES.fr);
const LEETMAP = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7' };
const leet = s =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[aeiost]/gi, c => LEETMAP[c.toLowerCase()]);
