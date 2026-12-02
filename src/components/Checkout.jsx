import React, { useRef, useState } from 'react';
import { money } from '../data/games.js';
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, Label, Select, Separator } from './ui.jsx';

const phoneFormats = {
  Congo: { code: '242', placeholder: '+242 06 123 45 67', groups: [2, 3, 2, 2], min: 9, max: 9 },
  France: { code: '33', placeholder: '+33 6 12 34 56 78', groups: [1, 2, 2, 2, 2], min: 9, max: 9 },
  Belgique: { code: '32', placeholder: '+32 470 12 34 56', groups: [3, 2, 2, 2], min: 9, max: 9 },
  Canada: { code: '1', placeholder: '+1 416 555 0123', groups: [3, 3, 4], min: 10, max: 10 },
  'États-Unis': { code: '1', placeholder: '+1 212 555 0123', groups: [3, 3, 4], min: 10, max: 10 },
  'Royaume-Uni': { code: '44', placeholder: '+44 7700 900123', groups: [4, 6], min: 10, max: 10 },
  Autre: { code: '', placeholder: '+00 123 456 789', groups: [], min: 7, max: 15 },
};

function formatPhone(value, country) {
  const format = phoneFormats[country] || phoneFormats.Autre;
  if (!format.code) return value;

  let digits = value.replace(/\D/g, '');
  if (digits.startsWith(format.code)) digits = digits.slice(format.code.length);
  digits = digits.slice(0, format.max);

  const parts = [];
  let offset = 0;
  format.groups.forEach((length) => {
    const part = digits.slice(offset, offset + length);
    if (part) parts.push(part);
    offset += length;
  });
  return `+${format.code}${parts.length ? ` ${parts.join(' ')}` : ' '}`;
}

function changePhoneCountry(value, previousCountry, nextCountry) {
  if (!hasPhoneNumber(value, previousCountry)) return '';
  const previousFormat = phoneFormats[previousCountry] || phoneFormats.Autre;
  let digits = value.replace(/\D/g, '');
  if (previousFormat.code && digits.startsWith(previousFormat.code)) digits = digits.slice(previousFormat.code.length);
  return formatPhone(digits, nextCountry);
}

function hasPhoneNumber(value, country) {
  const format = phoneFormats[country] || phoneFormats.Autre;
  const digits = value.replace(/\D/g, '');
  return format.code ? digits !== format.code : Boolean(digits);
}

function Field({ label, name, error, children, ...props }) {
  return <div className="space-y-2">
    <Label htmlFor={name}>{label} <span className="text-destructive" aria-hidden="true">*</span></Label>
    {children || <Input id={name} name={name} required aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className={error ? 'border-destructive' : ''} {...props} />}
    {error && <p id={`${name}-error`} className="text-xs text-destructive">{error}</p>}
  </div>;
}

function validate(key, value, country) {
  const text = value.trim();
  if (!text) return '';
  if (key === 'email' && !/^\S+@\S+\.\S+$/.test(text)) return 'Saisissez une adresse e-mail valide.';
  if (key === 'phone') {
    if (!hasPhoneNumber(text, country)) return '';
    const format = phoneFormats[country] || phoneFormats.Autre;
    const digits = text.replace(/\D/g, '').replace(new RegExp(`^${format.code}`), '').length;
    if (digits < format.min || digits > format.max) return 'Saisissez un numéro de téléphone valide pour le pays sélectionné.';
  }
  if (key === 'name' && text.length < 2) return 'Saisissez votre nom complet.';
  if (key === 'address' && text.length < 4) return 'Saisissez votre adresse de facturation.';
  if (key === 'city' && text.length < 2) return 'Saisissez votre ville.';
  if (key === 'zip' && text.length < 3) return 'Saisissez un code postal.';
  if (key === 'card' && text.replace(/\s/g, '').length !== 16) return 'Le numéro de carte doit comporter 16 chiffres.';
  if (key === 'cvc' && (text.length < 3 || text.length > 4)) return 'Saisissez 3 ou 4 chiffres.';
  return '';
}

export default function Checkout({ game, onSuccess }) {
  const expiryPickerRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', phoneCountry: 'Congo', address: '', city: '', zip: '', card: '', exp: '', cvc: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const phoneFormat = phoneFormats[form.phoneCountry] || phoneFormats.Autre;
  const update = (key, raw) => {
    let value = raw;
    if (key === 'phone') value = formatPhone(raw, form.phoneCountry);
    if (key === 'card') value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (key === 'cvc') value = value.replace(/\D/g, '').slice(0, 4);
    if (key === 'exp') { value = value.replace(/\D/g, '').slice(0, 8); if (value.length > 4) value = `${value.slice(0, 2)}/${value.slice(2, 4)}/${value.slice(4)}`; else if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`; }
    const phoneForCountry = key === 'phoneCountry' ? changePhoneCountry(form.phone, form.phoneCountry, value) : form.phone;
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === 'phoneCountry') next.phone = changePhoneCountry(current.phone, current.phoneCountry, value);
      return next;
    });
    if (touched[key]) setErrors((current) => ({ ...current, [key]: validate(key, value, form.phoneCountry) }));
    if (key === 'phoneCountry' && touched.phone) setErrors((current) => ({ ...current, phone: validate('phone', phoneForCountry, value) }));
  };
  const props = (key) => ({
    value: form[key],
    onChange: (e) => update(key, e.target.value),
    onFocus: key === 'phone' ? () => {
      if (!form.phone.trim()) update('phone', '');
    } : undefined,
    onBlur: () => {
      const value = key === 'phone' && !hasPhoneNumber(form.phone, form.phoneCountry) ? '' : form[key];
      if (key === 'phone' && !value) setForm((current) => ({ ...current, phone: '' }));
      setTouched((current) => ({ ...current, [key]: true }));
      setErrors((current) => ({ ...current, [key]: validate(key, value, form.phoneCountry) }));
    },
  });
  const submit = (event) => {
    event.preventDefault(); const next = {};
    ['name', 'email', 'address', 'city', 'zip', 'card', 'cvc'].forEach((key) => { const error = validate(key, form[key], form.phoneCountry); if (error || !form[key].trim()) next[key] = error || 'Ce champ est obligatoire.'; });
    const phoneError = validate('phone', form.phone, form.phoneCountry);
    if (phoneError || !hasPhoneNumber(form.phone, form.phoneCountry)) next.phone = phoneError || 'Ce champ est obligatoire.';
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(form.exp); const date = match && new Date(Date.UTC(+match[3], +match[2] - 1, +match[1]));
    const validDate = match && date && date.getUTCFullYear() === +match[3] && date.getUTCMonth() === +match[2] - 1 && date.getUTCDate() === +match[1];
    if (!form.exp.trim()) next.exp = 'Ce champ est obligatoire.'; else if (!validDate || `${match[3]}-${match[2]}-${match[1]}` < new Date().toISOString().slice(0, 10)) next.exp = 'Choisissez une date valide qui n’est pas déjà passée.';
    setErrors(next); setTouched(Object.fromEntries(Object.keys(form).map((key) => [key, true])));
    if (!Object.keys(next).length) onSuccess({ game, name: form.name, email: form.email, last4: form.card.slice(-4) });
  };
  return <div>
    <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Fil d’Ariane"><a href="#" className="hover:text-foreground">Bibliothèque</a><span>/</span><span className="text-foreground">{game.title}</span><span>/</span><span className="text-foreground">Commande</span></nav>
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]"><Card className="checkout-panel"><CardHeader><CardTitle className="text-2xl">Commande</CardTitle><CardDescription>Saisissez vos coordonnées pour finaliser l’achat.</CardDescription></CardHeader><form onSubmit={submit} noValidate><CardContent className="space-y-6">
      <section className="space-y-4"><h4 className="text-sm font-semibold">Coordonnées</h4><div className="grid gap-4 sm:grid-cols-2"><Field label="Nom complet" name="name" error={errors.name} placeholder="Jean Dupont" autoComplete="name" {...props('name')} /><Field label="E-mail" name="email" type="email" error={errors.email} placeholder="jean.dupont@exemple.fr" autoComplete="email" {...props('email')} /><Field label="Téléphone" name="phone" error={errors.phone}><div className="flex flex-col gap-2 sm:flex-row"><Select id="phoneCountry" aria-label="Indicatif téléphonique" value={form.phoneCountry} className="w-full shrink-0 sm:w-32" onChange={(e) => update('phoneCountry', e.target.value)}>{Object.entries(phoneFormats).map(([country, format]) => <option key={country} value={country}>{format.code ? `${country} (+${format.code})` : country}</option>)}</Select><Input id="phone" name="phone" type="tel" inputMode="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} className={`min-w-0 flex-1 ${errors.phone ? 'border-destructive' : ''}`} autoComplete="tel" placeholder={phoneFormat.placeholder} {...props('phone')} /></div></Field></div></section><Separator />
      <section className="space-y-4"><h4 className="text-sm font-semibold">Adresse de facturation</h4><Field label="Adresse" name="address" error={errors.address} placeholder="12 rue de la Paix" autoComplete="street-address" {...props('address')} /><div className="grid gap-4 sm:grid-cols-2"><Field label="Ville" name="city" error={errors.city} placeholder="Paris" {...props('city')} /><Field label="Code postal" name="zip" error={errors.zip} placeholder="75002" {...props('zip')} /></div></section><Separator />
      <section className="space-y-4"><h4 className="text-sm font-semibold">Paiement</h4><Field label="Numéro de carte" name="card" error={errors.card} placeholder="1234 5678 9012 3456" inputMode="numeric" autoComplete="cc-number" {...props('card')} /><div className="grid gap-4 sm:grid-cols-2"><Field label="Date d’expiration" name="exp" error={errors.exp}><div className="relative"><Input id="exp" name="exp" type="text" inputMode="numeric" autoComplete="cc-exp" placeholder="JJ/MM/AAAA" required {...props('exp')} aria-invalid={Boolean(errors.exp)} className={`pr-11 ${errors.exp ? 'border-destructive' : ''}`} /><input ref={expiryPickerRef} type="date" tabIndex={-1} aria-hidden="true" className="expiry-picker-native" min={new Date().toISOString().slice(0, 10)} value={/^\d{2}\/\d{2}\/\d{4}$/.test(form.exp) ? `${form.exp.slice(6)}-${form.exp.slice(3, 5)}-${form.exp.slice(0, 2)}` : ''} onChange={(e) => { const [y, m, d] = e.target.value.split('-'); if (y && m && d) update('exp', `${d}/${m}/${y}`); }} /><button type="button" className="expiry-picker-button" aria-label="Choisir la date d’expiration" onClick={() => expiryPickerRef.current?.showPicker?.()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" strokeLinecap="round" /></svg></button></div></Field><Field label="CVC" name="cvc" error={errors.cvc} placeholder="123" inputMode="numeric" autoComplete="cc-csc" {...props('cvc')} /></div></section>
    </CardContent><CardFooter className="flex-col items-stretch gap-3"><Button type="submit" size="lg">Payer {money(game.price)}</Button><p className="text-center text-xs text-muted-foreground">Commande de démonstration : aucun paiement réel n’est effectué et aucune donnée n’est enregistrée.</p></CardFooter></form></Card>
    <Card className="checkout-panel h-fit overflow-hidden"><img src={game.img} alt={game.title} className="aspect-video w-full object-cover" /><CardHeader><Badge variant="secondary" className="w-fit">{game.genre}</Badge><CardTitle>{game.title}</CardTitle><CardDescription>{game.desc}</CardDescription></CardHeader><CardContent className="space-y-3 text-sm"><Separator /><div className="flex justify-between"><span className="text-muted-foreground">Sous-total</span><span>{money(game.price)}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Taxes</span><span>$0.00</span></div><div className="flex justify-between text-base font-semibold"><span>Total</span><span>{money(game.price)}</span></div></CardContent></Card></div>
  </div>;
}
