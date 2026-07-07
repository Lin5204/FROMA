"use client";

import { FormEvent, useState } from "react";
import { saveContactMessage } from "@/lib/data/repository";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please complete every field.");
      return;
    }

    await saveContactMessage(form);
    setForm({ name: "", email: "", message: "" });
    setStatus("Message received. We will be in touch soon.");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div>
        <label htmlFor="contact-name" className="mb-2 block text-sm text-[#666666]">
          Name
        </label>
        <input
          id="contact-name"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          className="h-12 w-full border border-[#d8d8d8] px-4 outline-none transition focus:border-black"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-2 block text-sm text-[#666666]">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          className="h-12 w-full border border-[#d8d8d8] px-4 outline-none transition focus:border-black"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm text-[#666666]">
          Message
        </label>
        <textarea
          id="contact-message"
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          rows={6}
          className="w-full resize-none border border-[#d8d8d8] px-4 py-3 outline-none transition focus:border-black"
        />
      </div>
      <button
        type="submit"
        className="h-12 w-full bg-black text-sm font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#2b2b2b] sm:w-44"
      >
        Submit
      </button>
      {status ? <p className="text-sm text-[#666666]">{status}</p> : null}
    </form>
  );
}
