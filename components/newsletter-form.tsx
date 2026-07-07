"use client";

import { FormEvent, useState } from "react";
import { saveNewsletter } from "@/lib/data/repository";

type NewsletterFormProps = {
  compact?: boolean;
};

export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email.");
      return;
    }

    await saveNewsletter(email);
    setEmail("");
    setMessage("Thanks for joining FORMA.");
  };

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-3" : "mx-auto max-w-xl space-y-4"}>
      <label htmlFor={compact ? "footer-email" : "newsletter-email"} className="sr-only">
        Email
      </label>
      <div className={compact ? "flex flex-col gap-3" : "flex flex-col gap-3 sm:flex-row"}>
        <input
          id={compact ? "footer-email" : "newsletter-email"}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          placeholder="Email"
          className="h-12 flex-1 border border-[#d8d8d8] bg-white px-4 text-sm outline-none transition focus:border-black"
        />
        <button
          type="submit"
          className="h-12 bg-black px-7 text-sm font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#2b2b2b]"
        >
          Subscribe
        </button>
      </div>
      {message ? <p className="text-sm text-[#666666]">{message}</p> : null}
    </form>
  );
}
