import { Link } from 'react-router-dom';
import { ExternalLink, Facebook, Youtube } from 'lucide-react';
import { SEO } from './SEO';

type SocialLink = {
  label: string;
  href: string;
  network: 'youtube' | 'facebook';
};

type Feature =
  | string
  | {
      linkText: string;
      href: string;
      after: string;
    };

const tools: {
  id: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
  description: string;
  features: Feature[];
  buttonText: string;
  buttonUrl: string;
  accent: 'uptime' | 'plugins';
  socials: SocialLink[];
}[] = [
  {
    id: 'uptime-gorilla',
    name: 'Uptime Gorilla',
    logoSrc: '/gorilla/uptime-gorilla-logo-on-dark.svg',
    logoAlt: 'Uptime Gorilla logo',
    description:
      'If your site goes down, you want to know before your customers do. Uptime Gorilla watches your website and tells you in plain words what went wrong.',
    features: [
      'Checks your site from several locations, so one bad connection doesn\'t set off a false alarm',
      'Explains every outage in plain language, not error codes',
      'Free for up to 10 monitors, with no card needed, and paid plans if you need more',
    ],
    buttonText: 'Try Uptime Gorilla free',
    buttonUrl: 'https://uptimegorilla.com/?ref=braam',
    accent: 'uptime',
    socials: [
      {
        label: 'YouTube',
        href: 'https://www.youtube.com/@uptimegorilla',
        network: 'youtube',
      },
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/uptimegorilla',
        network: 'facebook',
      },
    ],
  },
  {
    id: 'gorilla-plugins',
    name: 'Gorilla Plugins',
    logoSrc: '/gorilla/gorilla-plugins-logo-on-dark.svg',
    logoAlt: 'Gorilla Plugins logo',
    description: 'WordPress and WooCommerce plugins that each do one job well.',
    features: [
      {
        linkText: 'Gorilla Search Pro',
        href: 'https://gorillaplugins.com/gorilla-search/?ref=braaml0',
        after:
          ': product search that finds "hoodie" when a shopper types "hoddie", by name, SKU or barcode, with the search service included',
      },
      'Gorilla Cache: a page cache that sets itself up',
      'Gorilla Staging Guard: makes sure your staging copy can\'t email customers or charge cards',
      'Gorilla Version Pin: locks plugins and WordPress at a version, with a note saying why',
    ],
    buttonText: 'See Gorilla Plugins',
    buttonUrl: 'https://gorillaplugins.com/?ref=braaml0',
    accent: 'plugins',
    socials: [
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/gorillaplugins',
        network: 'facebook',
      },
    ],
  },
];

function SocialIcon({ network }: { network: SocialLink['network'] }) {
  if (network === 'youtube') {
    return <Youtube className="w-4 h-4" aria-hidden="true" />;
  }
  return <Facebook className="w-4 h-4" aria-hidden="true" />;
}

export function RecommendedToolsPage() {
  return (
    <div className="recommended-tools-page min-h-screen bg-gradient-to-br from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e]">
      <SEO
        title="Recommended tools for online stores"
        description="Tools we recommend to store owners and businesses we work with, from Gorilla DevOps, the team that hosts and supports our servers."
        path="/recommended-tools"
        keywords="recommended tools, online stores, website monitoring, WordPress plugins, WooCommerce plugins, Gorilla DevOps"
      />

      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl gradient-text mb-6 leading-tight">
            Tools we recommend
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
            A short list of tools we recommend to the store owners and businesses we work with. They're made by Gorilla DevOps, the team that hosts and supports our servers.
          </p>

          <div className="glass border border-white/10 rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto recommended-tools-disclosure">
            <p className="text-white/70 text-sm leading-relaxed">
              Heads-up: some links on this page are affiliate links. If you sign up through them, we may earn a commission, at no extra cost to you.
            </p>
          </div>
        </div>
      </section>

      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="recommended-tools-grid">
            {tools.map((tool) => (
              <article
                key={tool.id}
                className="glass border border-white/10 rounded-2xl p-6 sm:p-8 recommended-tool-card"
              >
                <div className={`tool-logo-slot tool-logo-slot-${tool.accent}`} data-logo-slot={tool.id}>
                  <h2 className="sr-only">{tool.name}</h2>
                  <img
                    src={tool.logoSrc}
                    alt={tool.logoAlt}
                  />
                </div>

                <p className="text-white/70 text-lg leading-relaxed mb-6">
                  {tool.description}
                </p>

                <ul className="space-y-3 mb-8 recommended-tool-features">
                  {tool.features.map((feature) => {
                    const key = typeof feature === 'string' ? feature : feature.linkText;
                    return (
                      <li key={key} className="flex items-start space-x-3">
                        <span className={`recommended-tool-bullet recommended-tool-bullet-${tool.accent}`} aria-hidden="true"></span>
                        <span className="text-white/70 text-lg leading-relaxed">
                          {typeof feature === 'string' ? (
                            feature
                          ) : (
                            <>
                              <a
                                href={feature.href}
                                target="_blank"
                                rel="sponsored noopener"
                                className="recommended-tool-inline-link"
                              >
                                {feature.linkText}
                              </a>
                              {feature.after}
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={tool.buttonUrl}
                  target="_blank"
                  rel="sponsored noopener"
                  className={`btn-3d recommended-tool-btn recommended-tool-btn-${tool.accent} text-white px-6 py-4 rounded-full text-lg inline-flex items-center justify-center space-x-2`}
                >
                  <span>{tool.buttonText}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <div className="recommended-tool-socials">
                  {tool.socials.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener"
                      className="recommended-tool-social"
                      aria-label={`${tool.name} on ${social.label}`}
                    >
                      <SocialIcon network={social.network} />
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-3xl relative z-10">
          <div className="glass border border-white/10 rounded-2xl p-6 sm:p-12 text-center">
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Not sure which of these fits your store? Get in touch and we'll point you in the right direction.
            </p>
            <Link
              to="/contact"
              className="btn-3d bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-xl inline-flex items-center justify-center"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
