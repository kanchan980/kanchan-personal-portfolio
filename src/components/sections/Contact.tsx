import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";
import { experience } from "@/data/experience";

export function Contact() {
  const { email } = siteConfig.contact;

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="pointer-fine:animate-drift absolute -left-40 top-24 size-[34rem] rounded-full bg-primary/25 blur-[140px]" />
        <div className="pointer-fine:animate-drift absolute -right-40 bottom-0 size-[32rem] rounded-full bg-accent/[0.16] blur-[140px] [animation-delay:-7s]" />
      </div>

      <div className="shell relative">
        <SectionHeading
          id="contact-title"
          index="06"
          eyebrow="Contact"
          lines={[{ text: "Let’s build" }, { text: "something great", accent: true }, { text: "together." }]}
          titleClassName="text-[clamp(2.3rem,8.2vw,7.4rem)]"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Have an idea or opportunity? Let’s connect and create something meaningful.
            </p>
            <dl className="mt-10 space-y-7 border-t border-white/10 pt-8">
              {email ? (
                <div>
                  <dt className="eyebrow">Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${email}`} className="inline-flex items-center gap-2 break-all font-display text-xl font-semibold hover:text-accent">
                      <Mail aria-hidden className="size-5 shrink-0" />
                      {email}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="eyebrow">Currently</dt>
                <dd className="mt-2 font-display text-xl font-semibold">
                  {experience.role} at {experience.company}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Find me online</dt>
                <dd className="mt-4">
                  <SocialLinks showLabels />
                </dd>
              </div>
            </dl>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
