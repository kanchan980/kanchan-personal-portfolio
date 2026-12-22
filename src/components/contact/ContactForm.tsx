import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, Copy, LoaderCircle, Send } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { siteConfig } from "@/config/site";
import { onContactRequest } from "@/lib/contactRequest";
import { useToast } from "@/providers/Toast";
import { cn } from "@/utils/cn";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof FormValues;
type Status = "idle" | "sending" | "sent" | "mail" | "error" | "unconfigured";
type Errors = Partial<Record<FieldName, string>>;

const empty: FormValues = { name: "", email: "", subject: "", message: "" };

const messages: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "Thank you, your message has been sent.",
  mail: "Your email app should open with the message ready. Press send there to deliver it.",
  error: "Something went wrong and your message was not sent. Please try again.",
  unconfigured: "Your message was not sent: this form isn’t connected to an inbox yet. You can copy it and send it another way.",
};

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

/** Sends through whatever is configured in src/config/site.ts. */
async function deliver(values: FormValues): Promise<Status> {
  const { formEndpoint, web3formsKey, email } = siteConfig.contact;

  if (formEndpoint || web3formsKey) {
    const response = await fetch(formEndpoint || "https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(formEndpoint ? values : { ...values, access_key: web3formsKey }),
    });
    if (!response.ok) throw new Error(`Form request failed with status ${response.status}`);
    return "sent";
  }

  if (email) {
    const body = `${values.message}\n\nFrom: ${values.name} <${values.email}>`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    return "mail";
  }

  return "unconfigured";
}

const fieldClass =
  "peer block w-full rounded-2xl border border-white/10 bg-ink/60 px-4 pb-2.5 pt-6 text-[0.95rem] text-white outline-none transition-[border-color,box-shadow] placeholder:text-transparent focus:border-accent/70 focus:shadow-[0_0_0_4px_rgba(0,212,255,0.13)] aria-[invalid=true]:border-rose-400/70";

const labelClass =
  "pointer-events-none absolute left-4 top-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-muted transition-all duration-200 peer-placeholder-shown:top-[1.05rem] peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[0.66rem] peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-accent";

interface FieldProps {
  name: FieldName;
  label: string;
  value: string;
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: "text" | "email";
  autoComplete?: string;
  multiline?: boolean;
}

function Field({ name, label, error, multiline, type = "text", ...props }: FieldProps) {
  const id = `contact-${name}`;
  const errorId = `${id}-error`;
  const shared = {
    ...props,
    id,
    name,
    placeholder: label,
    required: true,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea {...shared} rows={5} className={cn(fieldClass, "min-h-36 resize-y")} />
        ) : (
          <input {...shared} type={type} className={fieldClass} />
        )}
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      </div>
      {error ? (
        <p id={errorId} className="mt-1.5 pl-1 text-xs text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const toast = useToast();

  // "Ask about this project" pre-fills the subject.
  useEffect(
    () =>
      onContactRequest((subject) => {
        setValues((current) => ({ ...current, subject }));
        setErrors((current) => ({ ...current, subject: undefined }));
        setStatus("idle");
      }),
    [],
  );

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    const { value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus((current) => (current === "sending" ? current : "idle"));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    // Hidden field that only bots fill in.
    if (new FormData(event.currentTarget).get("company")) return;

    const found = validate(values);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const result = await deliver(values);
      setStatus(result);
      if (result === "sent") setValues(empty);
    } catch {
      setStatus("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`,
      );
      toast("Message copied to your clipboard.");
    } catch {
      toast("Copying isn’t available in this browser.");
    }
  };

  const failed = status === "error" || status === "unconfigured";

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-label="Contact form" className="glow-border is-lit glass rounded-[2rem] p-5 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Name" autoComplete="name" value={values.name} error={errors.name} onChange={update} />
        <Field name="email" label="Email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={update} />
      </div>
      <div className="mt-4 space-y-4">
        <Field name="subject" label="Subject" value={values.subject} error={errors.subject} onChange={update} />
        <Field name="message" label="Message" multiline value={values.message} error={errors.message} onChange={update} />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-0 opacity-0" />

      <Magnetic className="mt-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-linear-to-r from-primary to-[#0090d4] px-8 py-3.5 font-display font-semibold shadow-[0_16px_46px_-16px_rgba(101,92,255,0.95)] transition-shadow hover:shadow-[0_18px_52px_-12px_rgba(0,212,255,0.8)] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send Message"}
          {status === "sending" ? (
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          )}
        </button>
      </Magnetic>

      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {status !== "idle" && status !== "sending" ? (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                "mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm leading-relaxed",
                failed ? "border-amber-300/30 bg-amber-300/10" : "border-emerald-300/30 bg-emerald-300/10",
              )}
            >
              {failed ? (
                <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-amber-300" />
              ) : (
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-300" />
              )}
              <div>
                <p>{messages[status]}</p>
                {failed ? (
                  <button type="button" onClick={copy} className="mt-2 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                    <Copy aria-hidden className="size-3.5" /> Copy message
                  </button>
                ) : null}
                {status === "unconfigured" && import.meta.env.DEV ? (
                  <p className="mt-2 text-xs text-muted">Developer note: add a form endpoint or email in src/config/site.ts.</p>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}
