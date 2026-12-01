"use client";

import { sendContactEmail } from "@/app/actions/contact";
import {
  captureTextPoints,
  montrealTime,
  playSeal,
  sha256Hex,
  shortHash,
} from "@/utils/sealEffect";
import { FormEvent, useRef, useState } from "react";
import GlassCard from "./GlassCard";

const nextFrame = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [receipt, setReceipt] = useState<{ hash: string; time: string } | null>(
    null
  );
  const [sealing, setSealing] = useState(false);
  const [sealed, setSealed] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setReceipt(null);
    setSealed(false);

    // sample the text while it is still on screen; the effect plays only once the send succeeds
    const { name, email, message } = formData;
    const hashPromise = sha256Hex(`${name}\n${email}\n${message}`);
    let points: Float32Array = new Float32Array();
    try {
      if (formRef.current && nameRef.current && emailRef.current && messageRef.current) {
        points = captureTextPoints(formRef.current, [
          { el: nameRef.current, text: name },
          { el: emailRef.current, text: email },
          { el: messageRef.current, text: message, multiline: true },
        ]);
      }
    } catch {
      points = new Float32Array();
    }

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("message", formData.message);

      const result = await sendContactEmail(formDataToSend);

      if (result.success) {
        setReceipt({ hash: shortHash(await hashPromise), time: montrealTime(new Date()) });
        setStatus("success");
        setSealing(true);
        await nextFrame();
        if (formRef.current && slotRef.current) {
          await playSeal({
            container: formRef.current,
            points,
            slot: slotRef.current,
            onSnap: () => setSealed(true),
          });
        }
        setSealed(true);
        setSealing(false);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
        setErrorMessage(
          result.error ||
            "Something went wrong. Please try again or reach out via social media."
        );
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please try again or reach out via social media."
      );
    }
  };

  return (
    <GlassCard className="p-6 mt-6">
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700 dark:text-gray-200 mb-1"
          >
            Name
          </label>
          <input
            type="text"
            ref={nameRef}
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-4 py-2 text-slate-900 dark:text-gray-100 placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            placeholder="Your name"
            disabled={status === "submitting"}
            style={sealing ? { color: "transparent" } : undefined}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700 dark:text-gray-200 mb-1"
          >
            Email
          </label>
          <input
            type="email"
            ref={emailRef}
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-4 py-2 text-slate-900 dark:text-gray-100 placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition"
            placeholder="your.email@example.com"
            disabled={status === "submitting"}
            style={sealing ? { color: "transparent" } : undefined}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-slate-700 dark:text-gray-200 mb-1"
          >
            Message
          </label>
          <textarea
            ref={messageRef}
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-white/5 px-4 py-2 text-slate-900 dark:text-gray-100 placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition resize-none"
            placeholder="Tell me about your project, idea, or just say hello..."
            disabled={status === "submitting"}
            style={sealing ? { color: "transparent" } : undefined}
          />
        </div>

        {status === "error" && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 px-4 py-2 text-sm text-red-700 dark:text-red-400">
            {errorMessage}
          </div>
        )}

        {status === "success" && receipt && (
          <div
            role="status"
            className="rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-4 py-3 text-sm text-green-700 dark:text-green-400"
          >
            <div aria-hidden="true" className="seal-chain mb-2">
              <span className="seal-block" />
              <span className="seal-block" />
              <span className="seal-block" />
              <span
                ref={slotRef}
                className={`seal-block seal-slot${sealed ? " is-sealed" : ""}`}
              />
            </div>
            <p className={`seal-text${sealed ? " is-sealed" : ""}`}>
              Message sent! I&apos;ll get back to you soon.
            </p>
            <p
              className={`seal-text mt-1 text-xs tabular-nums${sealed ? " is-sealed" : ""}`}
            >
              Sealed · {receipt.hash} · {receipt.time} Montreal
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-lg btn-primary bg-[var(--accent-fill)] text-darkBlue font-semibold px-6 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
      </form>
    </GlassCard>
  );
}
