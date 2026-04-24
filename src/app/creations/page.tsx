import Image from "next/image";
import Link from "next/link";
import { Flower2, Heart, Building2, Leaf } from "lucide-react";
import { siteConfig } from "@/lib/site.config";

const categories = [
  {
    icon: Flower2,
    label: "Bouquets",
    description: "Compositions sur mesure pour toutes les occasions",
    priceRange: "35 - 150\u20ac",
  },
  {
    icon: Heart,
    label: "Mariages & evenements",
    description: "Decoration florale complete, de la conception a l'installation",
    priceRange: "Sur devis",
  },
  {
    icon: Building2,
    label: "Entreprises",
    description: "Abonnements floraux hebdomadaires pour vos locaux",
    priceRange: "89 - 250\u20ac/mois",
  },
  {
    icon: Leaf,
    label: "Plantes",
    description: "Plantes vertes, succulentes et fleuries pour votre interieur",
    priceRange: "15 - 120\u20ac",
  },
];

export default function CreationsPage() {
  return (
    <section className="pt-28 pb-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <h1 className="text-center font-heading text-4xl font-bold text-text sm:text-5xl">
          Nos creations
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-text-muted">
          Chaque composition est realisee a la main dans notre atelier avec des fleurs
          fraiches selectionnees pour leur beaute et leur tenue en vase.
        </p>

        {/* Categories */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.label}
                className="rounded-2xl border border-border bg-background-alt p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-text">
                  {cat.label}
                </h2>
                <p className="mt-2 text-sm text-text-muted">{cat.description}</p>
                <p className="mt-3 text-sm font-semibold text-primary">{cat.priceRange}</p>
              </div>
            );
          })}
        </div>

        {/* Gallery */}
        <h2 className="mt-20 text-center font-heading text-3xl font-bold text-text sm:text-4xl">
          Galerie
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.creations.map((item) => (
            <div
              key={item.name}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-background-alt shadow-sm transition-shadow duration-200 hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold text-text">
                    {item.name}
                  </h3>
                  <span className="text-sm font-bold text-primary">{item.price}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-text-muted">
            Vous avez un projet particulier ? Contactez-nous pour un devis personnalise.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-8 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-primary-light"
          >
            <Flower2 className="h-5 w-5" />
            Demander un devis
          </Link>
        </div>
      </div>
    </section>
  );
}
