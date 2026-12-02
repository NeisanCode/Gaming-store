import React, { useRef, useState } from 'react';
import { money } from '../data/games.js';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  Separator,
} from './ui.jsx';

function Field({ label, name, error, className, children, ...props }) {
  return (
    <div className={`space-y-2 ${className || ''}`}>
      <Label htmlFor={name}>
        {label} <span className="text-destructive" aria-hidden="true">*</span>
      </Label>
      {children || (
        <Input
          id={name}
          name={name}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={error ? 'border-destructive' : ''}
          {...props}
        />
      )}
      {error && <p id={`${name}-error`} className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function validateContactField(key, value) {
  if (key === 'email' && !/^\S+@\S+\.\S+$/.test(value)) {
    return 'Saisissez une adresse e-mail valide.';
  }
  if (key === 'phone' && value) {
    const digits = value.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) return 'Saisissez un numéro de téléphone valide.';
  }
  if (key === 'phone' && !value) return 'Saisissez un numéro de téléphone valide.';
  return '';
}

export default function Checkout({ game, onSuccess }) {
  const expiryPickerRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    country: '',
    card: '',
    exp: '',
    cvc: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const updateField = (key, value) => {
    if (key === 'card') value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (key === 'exp') {
      value = value.replace(/\D/g, '').slice(0, 8);
      if (value.length > 4) value = `${value.slice(0, 2)}/${value.slice(2, 4)}/${value.slice(4)}`;
      else if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    if (key === 'cvc') value = value.replace(/\D/g, '').slice(0, 4);
    setForm((current) => ({ ...current, [key]: value }));
    if (touched[key] && (key === 'email' || key === 'phone')) {
      setErrors((current) => ({ ...current, [key]: validateContactField(key, value) }));
    }
  };

  const fieldProps = (key) => ({
    value: form[key],
    onChange: (event) => updateField(key, event.target.value),
    onBlur: () => {
      setTouched((current) => ({ ...current, [key]: true }));
      if (key === 'email' || key === 'phone') {
        setErrors((current) => ({ ...current, [key]: validateContactField(key, form[key]) }));
      }
    },
  });

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 2) nextErrors.name = 'Saisissez votre nom complet.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Saisissez une adresse e-mail valide.';
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) nextErrors.phone = 'Saisissez un numéro de téléphone valide.';
    if (form.address.trim().length < 4) nextErrors.address = 'Saisissez votre adresse de facturation.';
    if (form.city.trim().length < 2) nextErrors.city = 'Saisissez votre ville.';
    if (form.zip.trim().length < 3) nextErrors.zip = 'Saisissez un code postal.';
    if (!form.country) nextErrors.country = 'Sélectionnez un pays.';
    if (form.card.replace(/\s/g, '').length !== 16) {
      nextErrors.card = 'Le numéro de carte doit comporter 16 chiffres.';
    }
    const expiry = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(form.exp);
    const expiryDate = expiry ? new Date(Date.UTC(Number(expiry[3]), Number(expiry[2]) - 1, Number(expiry[1]))) : null;
    const validExpiry = expiry && expiryDate &&
      expiryDate.getUTCFullYear() === Number(expiry[3]) &&
      expiryDate.getUTCMonth() === Number(expiry[2]) - 1 &&
      expiryDate.getUTCDate() === Number(expiry[1]);
    const expiryIso = expiry ? `${expiry[3]}-${expiry[2]}-${expiry[1]}` : '';
    const today = new Date();
    const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    if (!validExpiry || expiryIso < todayIso) nextErrors.exp = 'Choisissez une date valide qui n’est pas déjà passée.';
    if (form.cvc.length < 3) nextErrors.cvc = '3 à 4 chiffres.';

    setErrors(nextErrors);
    setTouched(Object.fromEntries(Object.keys(form).map((key) => [key, true])));
    if (Object.keys(nextErrors).length === 0) {
      onSuccess({
        game,
        name: form.name,
        email: form.email,
        last4: form.card.slice(-4),
      });
    }
  };

  return (
    <div>
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Fil d’Ariane">
        <a href="#" className="hover:text-foreground">Bibliothèque</a>
        <span>/</span>
        <span className="text-foreground">{game.title}</span>
        <span>/</span>
        <span className="text-foreground">Commande</span>
      </nav>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="checkout-panel">
          <CardHeader>
            <CardTitle className="text-2xl">Commande</CardTitle>
            <CardDescription>Saisissez vos coordonnées pour finaliser l’achat.</CardDescription>
          </CardHeader>
          <form onSubmit={submit} noValidate>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Contact</h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Nom complet"
                    name="name"
                    error={errors.name}
                    placeholder="Jean Dupont"
                    autoComplete="name"
                    {...fieldProps('name')}
                  />
                  <Field
                    label="E-mail"
                    name="email"
                    type="email"
                    error={errors.email}
                    placeholder="jean.dupont@exemple.fr"
                    autoComplete="email"
                    {...fieldProps('email')}
                  />
                  <Field
                    label="Téléphone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    error={errors.phone}
                    autoComplete="tel"
                    placeholder="+33 6 12 34 56 78"
                    {...fieldProps('phone')}
                  />
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Adresse de facturation</h4>
                <Field
                  label="Adresse"
                  name="address"
                  error={errors.address}
                  placeholder="12 rue de la Paix"
                  autoComplete="street-address"
                  {...fieldProps('address')}
                />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field
                    label="Ville"
                    name="city"
                    error={errors.city}
                    placeholder="Paris"
                    {...fieldProps('city')}
                  />
                  <Field
                    label="Code postal"
                    name="zip"
                    error={errors.zip}
                    placeholder="75002"
                    {...fieldProps('zip')}
                  />
                  <Field label="Pays" name="country" error={errors.country}>
                    <Select
                      id="country"
                      value={form.country}
                      required
                      aria-invalid={Boolean(errors.country)}
                      aria-describedby={errors.country ? 'country-error' : undefined}
                      onChange={(event) => updateField('country', event.target.value)}
                      onBlur={() => setTouched((current) => ({ ...current, country: true }))}
                      className={errors.country ? 'border-destructive' : ''}
                    >
                      <option value="">Sélectionnez un pays…</option>
                      {['Congo', 'France', 'Belgique', 'Canada', 'États-Unis', 'Royaume-Uni', 'Autre'].map((country) => (
                        <option key={country}>{country}</option>
                      ))}
                    </Select>
                  </Field>
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Paiement</h4>
                <Field
                  label="Numéro de carte"
                  name="card"
                  error={errors.card}
                  placeholder="1234 5678 9012 3456"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  {...fieldProps('card')}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Date d’expiration"
                    name="exp"
                    error={errors.exp}
                  >
                    <div className="relative">
                      <Input
                        id="exp"
                        name="exp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        placeholder="JJ/MM/AAAA"
                        required
                        value={form.exp}
                        onChange={(event) => updateField('exp', event.target.value)}
                        onBlur={fieldProps('exp').onBlur}
                        aria-invalid={Boolean(errors.exp)}
                        aria-describedby={errors.exp ? 'exp-error' : undefined}
                        className={`pr-11 ${errors.exp ? 'border-destructive' : ''}`}
                      />
                      <input
                        ref={expiryPickerRef}
                        type="date"
                        tabIndex={-1}
                        aria-hidden="true"
                        className="expiry-picker-native"
                        min={new Date().toISOString().slice(0, 10)}
                        value={/^\d{2}\/\d{2}\/\d{4}$/.test(form.exp)
                          ? `${form.exp.slice(6)}-${form.exp.slice(3, 5)}-${form.exp.slice(0, 2)}`
                          : ''}
                        onChange={(event) => {
                          const [year, month, day] = event.target.value.split('-');
                          if (year && month && day) updateField('exp', `${day}/${month}/${year}`);
                        }}
                      />
                      <button
                        type="button"
                        className="expiry-picker-button"
                        aria-label="Choisir le mois d’expiration"
                        onClick={() => {
                          const picker = expiryPickerRef.current;
                          if (picker?.showPicker) picker.showPicker();
                          else picker?.focus();
                        }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
                          <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  </Field>
                  <Field
                    label="CVC"
                    name="cvc"
                    error={errors.cvc}
                    placeholder="123"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    {...fieldProps('cvc')}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-3">
              <Button type="submit" size="lg">Payer {money(game.price)}</Button>
              <p className="text-center text-xs text-muted-foreground">
                Commande de démonstration : aucun paiement réel n’est effectué et aucune donnée n’est
                enregistrée.
              </p>
            </CardFooter>
          </form>
        </Card>
        <Card className="checkout-panel h-fit overflow-hidden">
          <img src={game.img} alt={game.title} className="aspect-video w-full object-cover" />
          <CardHeader>
            <Badge variant="secondary" className="w-fit">{game.genre}</Badge>
            <CardTitle>{game.title}</CardTitle>
            <CardDescription>{game.desc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sous-total</span>
              <span>{money(game.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Taxes</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>{money(game.price)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
