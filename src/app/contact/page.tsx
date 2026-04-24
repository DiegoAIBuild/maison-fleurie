import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site.config";

const occasions = [
  "Anniversaire",
  "Mariage",
  "Deuil",
  "Entreprise",
  "Sans occasion particuliere",
];

const budgets = [
  "Moins de 30\u20ac",
  "30 - 50\u20ac",
  "50 - 80\u20ac",
  "80 - 120\u20ac",
  "Plus de 120\u20ac",
  "Sur devis (evenement)",
];

export default function ContactPage() {
  const { contact, hours } = siteConfig;

  return (
    <section className="pt-28 pb-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <h1 className="text-center font-heading text-4xl font-bold text-text sm:text-5xl">
          Contact & commande
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-text-muted">
          Remplissez le formulaire ci-dessous ou appelez-nous directement.
          Nous vous repondons sous 24h.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-text">
                    Nom complet
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 placeholder:text-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Marie Dupont"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium text-text">
                    Telephone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 placeholder:text-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-text">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 placeholder:text-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="marie@exemple.fr"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="occasion" className="mb-1 block text-sm font-medium text-text">
                    Occasion
                  </label>
                  <select
                    id="occasion"
                    name="occasion"
                    className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Choisir une occasion</option>
                    {occasions.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="mb-1 block text-sm font-medium text-text">
                    Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="">Choisir un budget</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="date" className="mb-1 block text-sm font-medium text-text">
                  Date de livraison souhaitee
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-text">
                  Votre message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full cursor-pointer rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-text transition-colors duration-200 placeholder:text-text-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Decrivez votre projet, vos preferences de fleurs, couleurs..."
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-primary px-8 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-primary-light sm:w-auto"
              >
                Envoyer ma demande
              </button>
            </form>
          </div>

          {/* Sidebar info */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-background-alt p-6">
              <h2 className="font-heading text-xl font-bold text-text">Informations</h2>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm text-text-muted">{contact.address}</p>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="cursor-pointer text-sm text-text-muted transition-colors duration-200 hover:text-primary"
                  >
                    {contact.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="cursor-pointer text-sm text-text-muted transition-colors duration-200 hover:text-primary"
                  >
                    {contact.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm text-text-muted">{hours.label}</p>
                    <p className="text-xs text-primary">{hours.closed}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl">
              <iframe
                src={contact.googleMapsEmbed}
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Carte — ${siteConfig.name}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
