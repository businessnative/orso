"use client";

import { useState } from "react";

const topics = ["Kérdés egy termékről", "Javítás vagy újrafestés", "Visszavétel", "Rendelés", "Egyéb"];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="contact__done" role="status">
        <p className="h3">Köszönjük, megkaptuk.</p>
        <p>Egy-két munkanapon belül válaszolunk.</p>
      </div>
    );
  }

  return (
    <form
      className="contact__form"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: üzenetküldés bekötése (e-mail szolgáltató vagy űrlapkezelő). Jelenleg semmit nem küldünk és nem tárolunk.
        setSent(true);
      }}
    >
      <div className="field-row">
        <div className="field">
          <label htmlFor="k-nev">Neved</label>
          <input id="k-nev" name="nev" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="k-email">E-mail-címed</label>
          <input id="k-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="k-tema">Miben segíthetünk?</label>
        <select id="k-tema" name="tema" defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="k-uzenet">Üzenet</label>
        <textarea id="k-uzenet" name="uzenet" rows={6} required />
      </div>
      <button type="submit" className="btn btn--ink">
        Üzenet küldése
      </button>
    </form>
  );
}
