import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "success" | "error";

const env = import.meta.env;
const serviceId = env.VITE_EMAILJS_SERVICE_ID ?? env.REACT_APP_EMAILJS_SERVICE_ID;
const templateId = env.VITE_EMAILJS_TEMPLATE_ID ?? env.REACT_APP_EMAILJS_TEMPLATE_ID;
const publicKey = env.VITE_EMAILJS_PUBLIC_KEY ?? env.REACT_APP_EMAILJS_PUBLIC_KEY;

const fieldClass =
  "border-border bg-surface/60 text-fg placeholder:text-muted/70 focus:border-accent focus:ring-accent/30 w-full rounded-2xl border px-4 py-3 text-base outline-none transition focus:ring-4";

function mailtoFallback(name: string, email: string, message: string): string {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form || status === "sending") return;

    const data = new FormData(form);
    // Bots fill the hidden field; pretend success without sending anything.
    if (data.get("website")) {
      setStatus("success");
      return;
    }

    const name = String(data.get("from_name") ?? "").trim();
    const email = String(data.get("from_email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!serviceId || !templateId || !publicKey) {
      window.location.href = mailtoFallback(name, email, message);
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      setStatus("success");
      form.reset();
    } catch (error) {
      console.error("Contact form failed", error);
      setStatus("error");
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-busy={status === "sending"}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="from_name" className="mb-2 block text-sm font-medium">
            Your name
          </label>
          <input
            id="from_name"
            name="from_name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Enter your full name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="from_email" className="mb-2 block text-sm font-medium">
            Email address
          </label>
          <input
            id="from_email"
            name="from_email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="Enter your email address"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={6}
          placeholder="Tell me about your project, role or idea…"
          className={cn(fieldClass, "resize-y")}
        />
      </div>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === "sending"}
          className="sm:min-w-44"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden />
              Send message
            </>
          )}
        </Button>

        <p role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="size-4" aria-hidden />
              Message sent — I&apos;ll reply soon.
            </span>
          )}
          {status === "error" && (
            <span className="inline-flex items-center gap-2 text-rose-700 dark:text-rose-400">
              <TriangleAlert className="size-4" aria-hidden />
              Something went wrong. Please email me directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
