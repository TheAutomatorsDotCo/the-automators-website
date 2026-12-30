import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Barcode,
  Check,
  ExternalLink,
  Facebook,
  Keyboard,
  MailX,
  MapPin,
  MessageSquareText,
  Pin,
  Search,
  ShieldCheck,
  Youtube,
  Zap,
} from 'lucide-react';
import { SEO } from './SEO';

const UPTIME_URL = 'https://uptimegorilla.com/?ref=braam';
const PLUGINS_URL = 'https://gorillaplugins.com/?ref=braaml0';
const SEARCH_URL = 'https://gorillaplugins.com/gorilla-search/?ref=braaml0';

const uptimeFeatures = [
  {
    icon: MapPin,
    title: 'Several locations',
    text: 'Checks your site from several locations, so one bad connection doesn\'t set off a false alarm.',
  },
  {
    icon: MessageSquareText,
    title: 'Plain language',
    text: 'Explains every outage in plain language, not error codes.',
  },
  {
    icon: ShieldCheck,
    title: 'A second place confirms it',
    text: 'A second place confirms it first, so one bad connection never wakes you up.',
  },
  {
    icon: Check,
    title: 'Start free',
    text: 'Free for up to 10 monitors, with no card needed, and paid plans if you need more.',
  },
];

const searchFeatures = [
  {
    icon: Search,
    title: 'Typos forgiven',
    text: 'A shopper who types "hoddie" still finds the hoodies.',
  },
  {
    icon: Keyboard,
    title: 'Answers as they type',
    text: 'Search for WordPress and WooCommerce that finds it as people type.',
  },
  {
    icon: Barcode,
    title: 'Name, SKU or barcode',
    text: 'Gorilla Search Pro adds your WooCommerce products, with SKU and barcode search.',
  },
  {
    icon: ShieldCheck,
    title: 'Search service included',
    text: 'The search service is included, so there is no server to look after.',
  },
];

const pluginCards = [
  {
    icon: Zap,
    title: 'Gorilla Cache',
    text: 'A page cache that sets itself up.',
  },
  {
    icon: MailX,
    title: 'Gorilla Staging Guard',
    text: 'Makes sure your staging copy can\'t email customers or charge cards.',
  },
  {
    icon: Pin,
    title: 'Gorilla Version Pin',
    text: 'Locks plugins and WordPress at a version, with a note saying why.',
  },
];

function AffiliateLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="sponsored noopener" className={className}>
      {children}
    </a>
  );
}

function SocialLinks({
  name,
  links,
}: {
  name: string;
  links: { label: string; href: string; network: 'youtube' | 'facebook' }[];
}) {
  return (
    <div className="recommended-tool-socials">
      {links.map((social) => (
        <a
          key={social.href}
          href={social.href}
          target="_blank"
          rel="noopener"
          className="recommended-tool-social"
          aria-label={`${name} on ${social.label}`}
        >
          {social.network === 'youtube' ? (
            <Youtube className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Facebook className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{social.label}</span>
        </a>
      ))}
    </div>
  );
}

function UptimeMockup() {
  return (
    <figure className="rt-mockup" aria-label="Example Uptime Gorilla alert">
      <div className="rt-mockup-chrome">
        <span className="rt-mockup-dot"></span>
        <span className="rt-mockup-dot"></span>
        <span className="rt-mockup-dot"></span>
        <span className="rt-mockup-url">https://example.com/shop</span>
      </div>
      <div className="rt-mockup-body">
        <p className="rt-mockup-kicker">No products found</p>
        <p className="rt-mockup-muted">The page loads, the content is gone</p>
        <div className="rt-alert-row">
          <span className="rt-status-down">Down</span>
          <p>"Add to cart" is missing from the page.</p>
        </div>
        <p className="rt-mockup-note">Uptime Gorilla tells you the likely reason in plain words.</p>
      </div>
    </figure>
  );
}

function SearchMockup() {
  return (
    <figure className="rt-mockup" aria-label="Example Gorilla Search drop-down">
      <div className="rt-mockup-chrome">
        <span className="rt-mockup-dot"></span>
        <span className="rt-mockup-dot"></span>
        <span className="rt-mockup-dot"></span>
        <span className="rt-mockup-url">yourshop.com</span>
      </div>
      <div className="rt-mockup-body">
        <div className="rt-search-box">
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>hoddie</span>
        </div>
        <div className="rt-search-drop">
          <p className="rt-search-corrected">Showing results for <strong>hoodie</strong></p>
          <ul>
            <li>
              <span className="rt-swatch rt-swatch-navy" aria-hidden="true"></span>
              <span>Hoodie, navy</span>
              <span className="rt-stock">In stock</span>
            </li>
            <li>
              <span className="rt-swatch rt-swatch-mint" aria-hidden="true"></span>
              <span>Hoodie, mint</span>
              <span className="rt-stock">In stock</span>
            </li>
          </ul>
        </div>
      </div>
    </figure>
  );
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

      <section className="rt-section rt-hero">
        <div className="rt-wrap rt-hero-inner">
          <p className="rt-eyebrow">Recommended tools</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl gradient-text leading-tight">
            Tools we recommend
          </h1>
          <p className="rt-lede">
            A short list of tools we recommend to the store owners and businesses we work with. They're made by Gorilla DevOps, the team that hosts and supports our servers.
          </p>
          <div className="glass border border-white/10 rounded-2xl recommended-tools-disclosure">
            <p>
              Heads-up: some links on this page are affiliate links. If you sign up through them, we may earn a commission, at no extra cost to you.
            </p>
          </div>
          <div className="rt-jump-row">
            <a href="#uptime-gorilla" className="rt-jump">Uptime Gorilla</a>
            <a href="#gorilla-search" className="rt-jump">Gorilla Search Pro</a>
            <a href="#gorilla-plugins" className="rt-jump">Gorilla Plugins</a>
          </div>
        </div>
      </section>

      <section id="uptime-gorilla" className="rt-section">
        <div className="rt-wrap">
          <div className="rt-product">
            <div className="rt-product-copy">
              <div className="tool-logo-slot" data-logo-slot="uptime-gorilla">
                <h2 className="sr-only">Uptime Gorilla</h2>
                <img
                  src="/gorilla/uptime-gorilla-logo-on-dark.svg"
                  alt="Uptime Gorilla logo"
                  width={292}
                  height={44}
                />
              </div>
              <p className="rt-tagline">Website monitoring that tells you why.</p>
              <p className="rt-body">
                If your site goes down, you want to know before your customers do. Down, blocked or broken? Uptime Gorilla watches your website and tells you the likely reason in plain words.
              </p>
              <div className="rt-feature-grid">
                {uptimeFeatures.map((feature) => (
                  <article key={feature.title} className="rt-feature-card">
                    <feature.icon className="rt-feature-icon" aria-hidden="true" />
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                ))}
              </div>
              <p className="rt-near-link">
                These are affiliate links. We earn a commission if you buy, and you pay the same price.
              </p>
              <AffiliateLink href={UPTIME_URL} className="btn-3d recommended-tool-btn recommended-tool-btn-uptime text-white px-6 py-4 rounded-full text-lg inline-flex items-center justify-center space-x-2">
                <span>Try Uptime Gorilla free</span>
                <ExternalLink className="w-4 h-4" />
              </AffiliateLink>
              <SocialLinks
                name="Uptime Gorilla"
                links={[
                  { label: 'YouTube', href: 'https://www.youtube.com/@uptimegorilla', network: 'youtube' },
                  { label: 'Facebook', href: 'https://www.facebook.com/uptimegorilla', network: 'facebook' },
                ]}
              />
            </div>
            <UptimeMockup />
          </div>
        </div>
      </section>

      <section id="gorilla-plugins" className="rt-section">
        <div className="rt-wrap">
          <div className="rt-product-copy rt-plugins-intro">
            <div className="tool-logo-slot" data-logo-slot="gorilla-plugins">
              <h2 className="sr-only">Gorilla Plugins</h2>
              <img
                src="/gorilla/gorilla-plugins-logo-on-dark.svg"
                alt="Gorilla Plugins logo"
                width={310}
                height={47}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="rt-tagline">WordPress and WooCommerce plugins that each do one job well.</p>
          </div>

          <div id="gorilla-search" className="rt-search-spotlight">
            <div className="rt-product">
              <div className="rt-product-copy">
                <div className="tool-logo-slot" data-logo-slot="gorilla-search">
                  <h3 className="sr-only">Gorilla Search Pro</h3>
                  <img
                    src="/gorilla/gorilla-search-logo-on-dark.svg"
                    alt="Gorilla Search logo"
                    width={276}
                    height={42}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="rt-eyebrow">Gorilla Search Pro</p>
                <p className="rt-tagline">Search for WordPress and WooCommerce that finds it as people type.</p>
                <p className="rt-body">
                  Gorilla Search forgives typing mistakes: a shopper who types "hoddie" still finds the hoodies. The free plugin searches your posts and pages. Gorilla Search Pro adds your WooCommerce products, with SKU and barcode search. The search service is included, so there is no server to look after.
                </p>
                <div className="rt-feature-grid">
                  {searchFeatures.map((feature) => (
                    <article key={feature.title} className="rt-feature-card">
                      <feature.icon className="rt-feature-icon" aria-hidden="true" />
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </article>
                  ))}
                </div>
                <p className="rt-near-link">
                  These are affiliate links. We earn a commission if you buy, and you pay the same price.
                </p>
                <AffiliateLink href={SEARCH_URL} className="btn-3d recommended-tool-btn recommended-tool-btn-plugins text-white px-6 py-4 rounded-full text-lg inline-flex items-center justify-center space-x-2">
                  <span>See Gorilla Search Pro</span>
                  <ExternalLink className="w-4 h-4" />
                </AffiliateLink>
              </div>
              <SearchMockup />
            </div>
          </div>

          <div className="rt-plugin-grid">
            {pluginCards.map((plugin) => (
              <article key={plugin.title} className="rt-plugin-card">
                <plugin.icon className="rt-feature-icon" aria-hidden="true" />
                <h3>{plugin.title}</h3>
                <p>{plugin.text}</p>
              </article>
            ))}
          </div>

          <p className="rt-near-link">
            These are affiliate links. We earn a commission if you buy, and you pay the same price.
          </p>
          <AffiliateLink href={PLUGINS_URL} className="btn-3d recommended-tool-btn recommended-tool-btn-plugins text-white px-6 py-4 rounded-full text-lg inline-flex items-center justify-center space-x-2">
            <span>See Gorilla Plugins</span>
            <ExternalLink className="w-4 h-4" />
          </AffiliateLink>
          <SocialLinks
            name="Gorilla Plugins"
            links={[
              { label: 'Facebook', href: 'https://www.facebook.com/gorillaplugins', network: 'facebook' },
            ]}
          />
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-wrap rt-close">
          <div className="glass border border-white/10 rounded-2xl p-6 sm:p-12 text-center">
            <p className="text-xl text-white/70 mb-8 leading-relaxed">
              Not sure which of these fits your store? Get in touch and we'll point you in the right direction.
            </p>
            <Link
              to="/contact"
              className="btn-3d recommended-tool-btn bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-xl inline-flex items-center justify-center"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
