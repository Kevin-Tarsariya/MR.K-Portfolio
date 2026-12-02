"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { socialsData } from "@/data/socials";
import { profileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      values.name.trim().length < 2 ||
      !values.email.includes("@") ||
      values.subject.trim().length < 3 ||
      values.message.trim().length < 10
    ) {
      setStatus("error");
      setFeedback(
        "Please fill in all fields (valid email, subject 3+ chars, message 10+ chars)."
      );
      return;
    }

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_be1hqrs";
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_7dbyqhp";
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "Eq6N-S8scjMTr70vW";

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              name: values.name.trim(),
              email: values.email.trim(),
              subject: values.subject.trim(),
              message: values.message.trim(),
              from_name: values.name.trim(),
              from_email: values.email.trim(),
              user_name: values.name.trim(),
              user_email: values.email.trim(),
              reply_to: values.email.trim(),
              to_name: profileData.name,
            },
          }),
        }
      );

      if (!response.ok) {
        const errText = await response.text();
        setStatus("error");
        setFeedback(
          errText ||
            "Could not send message via EmailJS. Please email kevintarsariya913@gmail.com directly."
        );
        return;
      }

      setStatus("success");
      setFeedback("Your message has been sent successfully!");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting. Please email kevintarsariya913@gmail.com directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-[#303030]/60 dimension-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Contact"
          title="Let's Build Something Together"
          description="Open to connecting with recruiters, fellow developers, and teams on full stack web development, Python, and interactive web projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4" data-gsap="reveal">
            {socialsData.map((social) => {
              const Icon = socialIconMap[social.icon];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="group glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-[#101010] border border-[#303030] group-hover:border-[#FF6B24] flex items-center justify-center text-[#FF6B24] shrink-0 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                        {social.label}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-[#F5F5F5] truncate group-hover:text-[#FF9A50] transition-colors">
                        {social.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#FF6B24] shrink-0 transition-colors" />
                </a>
              );
            })}

            <div className="glass-panel rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#101010] border border-[#303030] flex items-center justify-center text-[#FF6B24] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                  Location
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-medium text-[#F5F5F5]">
                  {profileData.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" data-gsap="reveal">
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-[#303030] text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA]/50 focus:border-[#FF6B24] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-[#303030] text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA]/50 focus:border-[#FF6B24] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry, opportunity, or collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-[#303030] text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA]/50 focus:border-[#FF6B24] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me about your message..."
                  className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-[#303030] text-sm text-[#F5F5F5] placeholder:text-[#A1A1AA]/50 focus:border-[#FF6B24] transition-colors resize-y"
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#FF6B24]/10 border border-[#FF6B24]/40 text-sm text-[#FF9A50]"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium bg-[#FF6B24] text-[#101010] hover:bg-[#FF9A50] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
