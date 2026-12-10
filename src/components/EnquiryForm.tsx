"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send, AlertTriangle } from "lucide-react";
import { validateEnquiry, type EnquiryData, type EnquiryKind } from "@/lib/enquiry";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/components/ui";

type Props = {
  kind: EnquiryKind;
  heading: string;
  intro?: string;
  categoryLabel?: string;
  categoryOptions?: string[];
  supportTypeOptions?: string[];
  showOrganisation?: boolean;
  showDesignation?: boolean;
  showContribution?: boolean;
  detailsLabel?: string;
  detailsPlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel: string;
  successMessage: string;
};

type Values = Omit<EnquiryData, "kind">;

const emptyValues: Values = {
  name: "",
  organisation: "",
  designation: "",
  email: "",
  phone: "",
  category: "",
  supportType: "",
  estimatedContribution: "",
  details: "",
  message: "",
};

/**
 * Accessible enquiry form. Submits to /api/enquiries, which validates and stores the enquiry in PostgreSQL.
 * A success message is shown only after the server has confirmed the save.
 */
export default function EnquiryForm(props: Props) {
  const {
    kind,
    heading,
    intro,
    categoryLabel,
    categoryOptions,
    supportTypeOptions,
    showOrganisation = false,
    showDesignation = false,
    showContribution = false,
    detailsLabel,
    detailsPlaceholder,
    messageLabel = "Message",
    messagePlaceholder = "Tell us a little about your enquiry",
    submitLabel,
    successMessage,
  } = props;

  const uid = useId();
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof Values | "website" | "kind", string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");

  const set = (key: keyof Values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const fieldId = (key: string) => `${uid}-${key}`;

  const inputClass = (key: string) =>
    cn(
      "min-h-12 w-full rounded-2xl border bg-white px-4 py-3 text-sm text-brown placeholder:text-brown-soft/60 focus:outline-none focus:ring-4",
      errors[key as keyof typeof errors]
        ? "border-vermilion focus:ring-vermilion/20"
        : "border-brown/15 focus:border-royal focus:ring-royal/15",
    );

  const errorText = (key: string) =>
    errors[key as keyof typeof errors] ? (
      <p id={fieldId(`${key}-error`)} className="mt-1.5 text-xs font-medium text-vermilion-deep">
        {errors[key as keyof typeof errors]}
      </p>
    ) : null;

  const describedBy = (key: string) => (errors[key as keyof typeof errors] ? fieldId(`${key}-error`) : undefined);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");

    const payload = { ...values, kind, website: (new FormData(e.currentTarget).get("website") as string) ?? "" };
    const result = validateEnquiry(payload);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus("error");
      const first = document.querySelector<HTMLElement>(`[data-error-first="${uid}"]`);
      first?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: Record<string, string> };

      if (!res.ok || !body.ok) {
        if (body.errors) setErrors(body.errors);
        setServerError(body.error ?? "Something went wrong. Please try again in a moment.");
        setStatus("error");
        return;
      }

      trackEvent(kind === "sponsorship" ? "sponsorship_enquiry_submit" : "enquiry_submit", { form: kind });
      setValues(emptyValues);
      setStatus("success");
    } catch {
      setServerError("We could not reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[2rem] border border-emerald/30 bg-white p-8 text-center shadow-card md:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald" aria-hidden="true" />
        <h3 className="mt-4 text-2xl">Thank you — your enquiry has been received</h3>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-brown-soft">{successMessage}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-8">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[2rem] border border-brown/10 bg-white p-6 shadow-card md:p-10" aria-labelledby={`${uid}-heading`}>
      <h3 id={`${uid}-heading`} className="text-2xl">
        {heading}
      </h3>
      {intro ? <p className="mt-2 text-sm leading-relaxed text-brown-soft">{intro}</p> : null}
      <p className="mt-3 text-xs text-brown-soft">
        Fields marked <span className="text-vermilion" aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {status === "error" && (serverError || Object.keys(errors).length > 0) ? (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-2xl border border-vermilion/30 bg-vermilion/5 p-4 text-sm text-vermilion-deep">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{serverError || "Please check the highlighted fields and try again."}</p>
        </div>
      ) : null}

      {/* Honeypot: hidden from people, visible to simple bots. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className="mb-1.5 block text-sm font-semibold">
            Full name <span className="text-vermilion" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            value={values.name}
            onChange={set("name")}
            className={inputClass("name")}
            data-error-first={errors.name ? uid : undefined}
          />
          {errorText("name")}
        </div>

        {showOrganisation ? (
          <div>
            <label htmlFor={fieldId("organisation")} className="mb-1.5 block text-sm font-semibold">
              Organisation name{" "}
              {kind === "sponsorship" ? <span className="text-vermilion" aria-hidden="true">*</span> : <span className="font-normal text-brown-soft">(optional)</span>}
            </label>
            <input
              id={fieldId("organisation")}
              name="organisation"
              autoComplete="organization"
              required={kind === "sponsorship"}
              aria-required={kind === "sponsorship"}
              aria-invalid={Boolean(errors.organisation)}
              aria-describedby={describedBy("organisation")}
              value={values.organisation}
              onChange={set("organisation")}
              className={inputClass("organisation")}
              data-error-first={errors.organisation ? uid : undefined}
            />
            {errorText("organisation")}
          </div>
        ) : null}

        {showDesignation ? (
          <div>
            <label htmlFor={fieldId("designation")} className="mb-1.5 block text-sm font-semibold">
              Designation <span className="text-vermilion" aria-hidden="true">*</span>
            </label>
            <input
              id={fieldId("designation")}
              name="designation"
              autoComplete="organization-title"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.designation)}
              aria-describedby={describedBy("designation")}
              value={values.designation}
              onChange={set("designation")}
              className={inputClass("designation")}
              data-error-first={errors.designation ? uid : undefined}
            />
            {errorText("designation")}
          </div>
        ) : null}

        <div>
          <label htmlFor={fieldId("email")} className="mb-1.5 block text-sm font-semibold">
            Email <span className="text-vermilion" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            value={values.email}
            onChange={set("email")}
            className={inputClass("email")}
            data-error-first={errors.email ? uid : undefined}
          />
          {errorText("email")}
        </div>

        <div>
          <label htmlFor={fieldId("phone")} className="mb-1.5 block text-sm font-semibold">
            Phone <span className="font-normal text-brown-soft">(optional)</span>
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 00000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            value={values.phone}
            onChange={set("phone")}
            className={inputClass("phone")}
            data-error-first={errors.phone ? uid : undefined}
          />
          {errorText("phone")}
        </div>

        {categoryOptions && categoryLabel ? (
          <div>
            <label htmlFor={fieldId("category")} className="mb-1.5 block text-sm font-semibold">
              {categoryLabel} <span className="text-vermilion" aria-hidden="true">*</span>
            </label>
            <select
              id={fieldId("category")}
              name="category"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={describedBy("category")}
              value={values.category}
              onChange={set("category")}
              className={inputClass("category")}
              data-error-first={errors.category ? uid : undefined}
            >
              <option value="">Please select</option>
              {categoryOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errorText("category")}
          </div>
        ) : null}

        {supportTypeOptions ? (
          <div>
            <label htmlFor={fieldId("supportType")} className="mb-1.5 block text-sm font-semibold">
              Type of support <span className="text-vermilion" aria-hidden="true">*</span>
            </label>
            <select
              id={fieldId("supportType")}
              name="supportType"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.supportType)}
              aria-describedby={describedBy("supportType")}
              value={values.supportType}
              onChange={set("supportType")}
              className={inputClass("supportType")}
              data-error-first={errors.supportType ? uid : undefined}
            >
              <option value="">Please select</option>
              {supportTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errorText("supportType")}
          </div>
        ) : null}

        {showContribution ? (
          <div>
            <label htmlFor={fieldId("estimatedContribution")} className="mb-1.5 block text-sm font-semibold">
              Estimated contribution <span className="font-normal text-brown-soft">(optional)</span>
            </label>
            <input
              id={fieldId("estimatedContribution")}
              name="estimatedContribution"
              placeholder="For example: a range, or in-kind details"
              aria-invalid={Boolean(errors.estimatedContribution)}
              aria-describedby={describedBy("estimatedContribution")}
              value={values.estimatedContribution}
              onChange={set("estimatedContribution")}
              className={inputClass("estimatedContribution")}
              data-error-first={errors.estimatedContribution ? uid : undefined}
            />
            {errorText("estimatedContribution")}
          </div>
        ) : null}

        {detailsLabel ? (
          <div>
            <label htmlFor={fieldId("details")} className="mb-1.5 block text-sm font-semibold">
              {detailsLabel} <span className="font-normal text-brown-soft">(optional)</span>
            </label>
            <input
              id={fieldId("details")}
              name="details"
              placeholder={detailsPlaceholder}
              aria-invalid={Boolean(errors.details)}
              aria-describedby={describedBy("details")}
              value={values.details}
              onChange={set("details")}
              className={inputClass("details")}
              data-error-first={errors.details ? uid : undefined}
            />
            {errorText("details")}
          </div>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor={fieldId("message")} className="mb-1.5 block text-sm font-semibold">
          {messageLabel} <span className="text-vermilion" aria-hidden="true">*</span>
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
          placeholder={messagePlaceholder}
          value={values.message}
          onChange={set("message")}
          className={cn(inputClass("message"), "min-h-32 resize-y")}
          data-error-first={errors.message ? uid : undefined}
        />
        {errorText("message")}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-brown-soft">
          Your details are used only to respond to this enquiry. Anandmela does not share them with third parties.
        </p>
        <button type="submit" disabled={status === "submitting"} className="btn btn-primary min-h-12 px-7 disabled:cursor-wait disabled:opacity-70">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" /> {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
