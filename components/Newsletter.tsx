"use client";

import { useState } from "react";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "done">("idle");
  const [email, setEmail] = useState("");

  if (state === "done") {
    return (
      <p className="newsletter__done" role="status">
        Köszönjük! Az első levél a következő hónap elején érkezik.
      </p>
    );
  }

  return (
    <form
      className="newsletter"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: hírlevél-szolgáltató bekötése (pl. Mailchimp, Brevo). Jelenleg nem tárolunk adatot.
        setState("done");
      }}
    >
      <label htmlFor="hirlevel-email" className="sr-only">
        E-mail-cím
      </label>
      <input
        id="hirlevel-email"
        type="email"
        required
        autoComplete="email"
        placeholder="e-mail-címed"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Feliratkozom</button>
    </form>
  );
}
