import React, { useState } from 'react';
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
      <Label htmlFor={name}>{label}</Label>
      {children || (
        <Input
          id={name}
          name={name}
          aria-invalid={Boolean(error)}
          className={error ? 'border-destructive' : ''}
          {...props}
        />
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export default function Checkout({ game, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    country: '',
    card: '',
    exp: '',
    cvc: '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    if (key === 'card') value = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (key === 'exp') {
      value = value.replace(/\D/g, '').slice(0, 4);
      if (value.length > 2) value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    if (key === 'cvc') value = value.replace(/\D/g, '').slice(0, 4);
    setForm((current) => ({ ...current, [key]: value }));
  };

  const fieldProps = (key) => ({
    value: form[key],
    onChange: (event) => updateField(key, event.target.value),
  });

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (form.address.trim().length < 4) nextErrors.address = 'Enter your billing address.';
    if (form.city.trim().length < 2) nextErrors.city = 'Enter your city.';
    if (form.zip.trim().length < 3) nextErrors.zip = 'Enter a postal code.';
    if (!form.country) nextErrors.country = 'Select a country.';
    if (form.card.replace(/\s/g, '').length !== 16) {
      nextErrors.card = 'Card number must have 16 digits.';
    }
    const expiry = /^(\d{2})\/(\d{2})$/.exec(form.exp);
    if (!expiry || Number(expiry[1]) < 1 || Number(expiry[1]) > 12) {
      nextErrors.exp = 'Use MM/YY.';
    }
    if (form.cvc.length < 3) nextErrors.cvc = '3–4 digits.';

    setErrors(nextErrors);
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
      <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground" aria-label="Breadcrumb">
        <a href="#" className="hover:text-foreground">Library</a>
        <span>/</span>
        <span className="text-foreground">{game.title}</span>
        <span>/</span>
        <span className="text-foreground">Checkout</span>
      </nav>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Checkout</CardTitle>
            <CardDescription>Enter your details to complete the purchase.</CardDescription>
          </CardHeader>
          <form onSubmit={submit} noValidate>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Contact</h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" name="name" error={errors.name} autoComplete="name" {...fieldProps('name')} />
                  <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" {...fieldProps('email')} />
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Billing address</h4>
                <Field label="Address" name="address" error={errors.address} autoComplete="street-address" {...fieldProps('address')} />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="City" name="city" error={errors.city} {...fieldProps('city')} />
                  <Field label="Postal code" name="zip" error={errors.zip} {...fieldProps('zip')} />
                  <Field label="Country" name="country" error={errors.country}>
                    <Select
                      id="country"
                      value={form.country}
                      onChange={(event) => updateField('country', event.target.value)}
                      className={errors.country ? 'border-destructive' : ''}
                    >
                      <option value="">Select…</option>
                      {['Congo', 'France', 'Belgium', 'Canada', 'United States', 'United Kingdom', 'Other'].map((country) => (
                        <option key={country}>{country}</option>
                      ))}
                    </Select>
                  </Field>
                </div>
              </div>
              <Separator />
              <div className="space-y-4">
                <h4 className="text-sm font-semibold">Payment</h4>
                <Field
                  label="Card number"
                  name="card"
                  error={errors.card}
                  placeholder="1234 5678 9012 3456"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  {...fieldProps('card')}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Expiry date"
                    name="exp"
                    error={errors.exp}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    {...fieldProps('exp')}
                  />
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
              <Button type="submit" size="lg">Pay {money(game.price)}</Button>
              <p className="text-center text-xs text-muted-foreground">
                Demo checkout: no real payment is processed and nothing is stored.
              </p>
            </CardFooter>
          </form>
        </Card>
        <Card className="h-fit overflow-hidden">
          <img src={game.img} alt={game.title} className="aspect-video w-full object-cover" />
          <CardHeader>
            <Badge variant="secondary" className="w-fit">{game.genre}</Badge>
            <CardTitle>{game.title}</CardTitle>
            <CardDescription>{game.desc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{money(game.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax</span>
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
