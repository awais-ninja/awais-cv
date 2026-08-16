"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { site } from "@/data/site";
import SectionHeading from "@/components/SectionHeading";
import { isLinkedInConfigured } from "@/lib/utils";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please add a subject.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const linkedInReady = isLinkedInConfigured(site.linkedInUrl);
  const endpoint = site.contactFormEndpoint;

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus("error");
      return;
    }

    if (endpoint) {
      try {
        setStatus("sending");
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error("Form endpoint returned an error");
        }

        setStatus("sent");
        setValues(initialForm);
        return;
      } catch {
        setStatus("fallback");
        return;
      }
    }

    setStatus("fallback");
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    values.subject || "Website enquiry",
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
  )}`;

  return (
    <section id="contact" className="border-b border-edge py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          description="Open to professional opportunities, collaborations and conversations across business operations, administration, IT support, project support and digital systems."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <a href={site.phoneHref} className="block min-w-0">
            <SpotlightCard className="h-full p-5">
              <Phone className="size-5 text-gold" aria-hidden="true" />
              <p className="mt-4 text-sm text-muted">Phone</p>
              <p className="mt-1 font-medium text-white">{site.phoneDisplay}</p>
            </SpotlightCard>
          </a>
          <a href={`mailto:${site.email}`} className="block min-w-0">
            <SpotlightCard className="h-full p-5">
              <Mail className="size-5 text-gold" aria-hidden="true" />
              <p className="mt-4 text-sm text-muted">Email</p>
              <p className="break-email mt-1 font-medium text-white">{site.email}</p>
            </SpotlightCard>
          </a>
          <SpotlightCard className="h-full p-5">
            <MapPin className="size-5 text-gold" aria-hidden="true" />
            <p className="mt-4 text-sm text-muted">Location</p>
            <p className="mt-1 font-medium text-white">{site.location}</p>
          </SpotlightCard>
          {linkedInReady ? (
            <a
              href={site.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block min-w-0"
            >
              <SpotlightCard className="h-full p-5">
                <LinkedInIcon className="size-5 text-gold" />
                <p className="mt-4 text-sm text-muted">LinkedIn</p>
                <p className="mt-1 font-medium text-white">View profile</p>
                <p className="break-email mt-1 text-xs text-muted">
                  linkedin.com/in/awais-ahmad-mirza
                </p>
              </SpotlightCard>
            </a>
          ) : (
            <SpotlightCard className="h-full p-5">
              <LinkedInIcon className="size-5 text-gold" />
              <p className="mt-4 text-sm text-muted">LinkedIn</p>
              <p className="mt-1 font-medium text-white">Available on request</p>
            </SpotlightCard>
          )}
        </div>

        <form
          className="card mt-8 grid gap-5 p-6 sm:p-8"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-muted">Name</span>
              <input
                name="name"
                value={values.name}
                onChange={updateField}
                autoComplete="name"
                className="w-full rounded-xl border border-edge bg-background px-4 py-3 text-white outline-none focus:border-gold/50"
              />
              {errors.name ? <p className="mt-2 text-sm text-gold-light">{errors.name}</p> : null}
            </label>
            <label className="block min-w-0">
              <span className="mb-2 block text-sm text-muted">Email</span>
              <input
                name="email"
                type="email"
                value={values.email}
                onChange={updateField}
                autoComplete="email"
                className="w-full rounded-xl border border-edge bg-background px-4 py-3 text-white outline-none focus:border-gold/50"
              />
              {errors.email ? <p className="mt-2 text-sm text-gold-light">{errors.email}</p> : null}
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm text-muted">Subject</span>
            <input
              name="subject"
              value={values.subject}
              onChange={updateField}
              className="w-full rounded-xl border border-edge bg-background px-4 py-3 text-white outline-none focus:border-gold/50"
            />
            {errors.subject ? (
              <p className="mt-2 text-sm text-gold-light">{errors.subject}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-muted">Message</span>
            <textarea
              name="message"
              rows={6}
              value={values.message}
              onChange={updateField}
              className="w-full resize-y rounded-xl border border-edge bg-background px-4 py-3 text-white outline-none focus:border-gold/50"
            />
            {errors.message ? (
              <p className="mt-2 text-sm text-gold-light">{errors.message}</p>
            ) : null}
          </label>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <button type="submit" className="btn btn-primary w-fit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            {status === "sent" ? (
              <p className="text-sm text-gold-light">Thank you. Your message has been sent.</p>
            ) : null}
          </div>

          {status === "fallback" ? (
            <div className="rounded-xl border border-edge bg-background p-4 text-sm leading-7 text-muted">
              The contact form is ready on the front end, but an email backend has
              not been connected yet. Please email{" "}
              <a href={`mailto:${site.email}`} className="break-email text-gold-light">
                {site.email}
              </a>{" "}
              directly, or{" "}
              <a href={mailto} className="text-gold-light underline">
                open a pre-filled email
              </a>
              .
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
