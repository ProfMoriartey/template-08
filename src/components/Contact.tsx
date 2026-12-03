import Sheet from "./Sheet";
import ContactForm from "./ContactForm";
import { sections, site } from "~/content/site";

export default function Contact() {
  const direct: { label: string; value: string; href: string }[] = [];
  if (site.email) direct.push({ label: "Email", value: site.email, href: "mailto:" + site.email });
  if (site.whatsapp) direct.push({ label: "WhatsApp", value: "+" + site.whatsapp, href: "https://wa.me/" + site.whatsapp });

  return (
    <Sheet id="contact" number={6} title={sections.contact.title} intro={sections.contact.intro}>
      <div className="grid gap-10 md:grid-cols-12">
        <div data-reveal="fade" className="md:col-span-7">
          <ContactForm />
        </div>
        <div className="md:col-span-5">
          {direct.length > 0 ? (
            <dl data-reveal="stagger" className="border-t border-line">
              {direct.map((d) => (
                <div key={d.label} className="border-b border-line py-4">
                  <dt className="text-sm text-fg-3">{d.label}</dt>
                  <dd className="mt-1">
                    <a href={d.href} className="text-lg underline decoration-line-strong underline-offset-4 transition-[text-decoration-color] hover:decoration-redline" dir="ltr">
                      {d.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </Sheet>
  );
}
