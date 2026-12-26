"use client";

import { sendContactEmail } from "@/app/actions/contact";
import { siteConfig, socialLinks } from "@/config/site";
import { trackSocialLink } from "@/utils/analytics";
import { captureTextPoints, montrealTime, playSeal, sha256Hex, shortHash } from "@/utils/sealEffect";
import { FormEvent, type ReactNode, useRef, useState } from "react";

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
const FALLBACK_ERROR = "Something went wrong. Please try again or reach out via social media.";

// LinkedIn, GitHub, X, in that order, as in the design
const CONTACT_LINKS = (["linkedin", "github", "twitter"] as const).map((platform) => {
  const link = socialLinks.find((l) => l.platform === platform)!;
  return { ...link, label: platform === "twitter" ? "X" : link.label };
});

type Receipt = { hash: string; time: string; name: string };

/**
 * "Get in touch" opens the form. Once the server confirms the send, the typed text
 * breaks into points that fold into a block and snap onto a small chain, and a receipt
 * shows a SHA-256 of what was sent.
 */
export default function ContactSection({
  defaultOpen = false,
  heading: Heading = "h2",
  aside,
}: {
  defaultOpen?: boolean;
  heading?: "h1" | "h2";
  /** Drawn beside "Get in touch". */
  aside?: ReactNode;
}) {
  const { contact } = siteConfig;
  const [open, setOpen] = useState(defaultOpen);
  const [values, setValues] = useState({ name: "", email: "", topic: contact.topics[0] as string, message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sealing" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const slotRef = useRef<HTMLElement>(null);

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || status === "sealing" || status === "sent") return;
    const name = values.name.trim();
    const message = values.message.trim();
    if (!name) return nameRef.current?.focus();
    if (!values.email.trim()) return emailRef.current?.focus();
    if (!message) return messageRef.current?.focus();
    setStatus("sending");
    setError("");

    // sample the text while it is still on screen; it only animates once the send succeeds
    const hash = sha256Hex(`${name}\n${values.email.trim()}\n${values.topic}\n${message}`);
    let points: Float32Array = new Float32Array();
    try {
      if (formRef.current && nameRef.current && emailRef.current && topicRef.current && messageRef.current) {
        points = captureTextPoints(formRef.current, [
          { el: nameRef.current, text: values.name },
          { el: emailRef.current, text: values.email },
          { el: topicRef.current, text: values.topic },
          { el: messageRef.current, text: values.message, multiline: true },
        ]);
      }
    } catch {
      points = new Float32Array();
    }

    let result: { success: boolean; error?: string };
    try {
      const data = new FormData();
      data.append("name", name);
      data.append("email", values.email.trim());
      data.append("topic", values.topic);
      data.append("message", message);
      result = await sendContactEmail(data);
    } catch {
      result = { success: false };
    }
    if (!result.success) {
      setStatus("error");
      setError(result.error || FALLBACK_ERROR);
      return;
    }

    setReceipt({ hash: shortHash(await hash), time: montrealTime(new Date()), name });
    setStatus("sealing");
    await nextFrame();
    if (formRef.current && slotRef.current) {
      await playSeal({ container: formRef.current, points, slot: slotRef.current, onSnap: () => setDone(true) });
    }
    setDone(true);
    setStatus("sent");
  }

  const sealed = status === "sealing" || status === "sent";
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="sechead">
        <Heading id="contact-title">Contact</Heading>
        <span>{contact.responseTime}</span>
      </div>
      <div className={aside ? "chapter-head" : undefined}>
        <a
          className="big"
          href="#contact"
          aria-expanded={open}
          aria-controls="contact-form"
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
            requestAnimationFrame(() => nameRef.current?.focus());
          }}
        >
          <span className="u">{contact.cta}</span> <i aria-hidden="true">→</i>
        </a>
        {aside}
      </div>
      <form
        id="contact-form"
        ref={formRef}
        className={`cform${sealed ? " sealing" : ""}`}
        noValidate
        hidden={!open}
        onSubmit={onSubmit}
      >
        <label htmlFor="c-name">
          Name
          <input ref={nameRef} id="c-name" name="name" autoComplete="name" required value={values.name} onChange={set("name")} />
        </label>
        <label htmlFor="c-email">
          Email
          <input ref={emailRef} id="c-email" name="email" type="email" autoComplete="email" required value={values.email} onChange={set("email")} />
        </label>
        <label className="full" htmlFor="c-topic">
          About
          <select ref={topicRef} id="c-topic" name="topic" value={values.topic} onChange={set("topic")}>
            {contact.topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="full" htmlFor="c-message">
          Message
          <textarea ref={messageRef} id="c-message" name="message" rows={3} required value={values.message} onChange={set("message")} />
        </label>
        {status === "error" && (
          <p className="err" role="alert">
            {error}
          </p>
        )}
        <button className="send" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {receipt && (
          <p className={`ok${done ? " done" : ""}`} role="status">
            <span className="chain" aria-hidden="true">
              <i />
              <i />
              <i />
              <i ref={slotRef} className={`slot${done ? " on" : ""}`} />
            </span>
            <span className="rc">
              Sealed · <code>{receipt.hash}</code> · {receipt.time} {siteConfig.city}
            </span>
            <span className="thx">Thanks, {receipt.name}. Your message is on its way; I reply within two business days.</span>
          </p>
        )}
      </form>
      <div className="clinks">
        {CONTACT_LINKS.map((link) => (
          <a
            key={link.platform}
            className="u"
            href={link.href}
            target="_blank"
            rel="me noopener noreferrer"
            onClick={() => trackSocialLink(link.platform, link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
