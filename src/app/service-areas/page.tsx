import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, ArrowRight, Wrench, ChevronRight } from 'lucide-react';
import { readStore } from '@/db';
import { resolvePublicCompany } from '@/lib/company-resolver';
import { TENANT } from '@/config/tenant.config';
import { PublicShell } from '@/components/public/PublicShell';
import { JsonLdScript } from '@/components/public/JsonLdScript';
import { HeroCtaRow } from '@/components/public/TrackedCta';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { company } = await resolvePublicCompany();
  return {
    title: `AC Service Areas in Mumbai — Andheri, Bandra, Borivali & More | ${company.name}`,
    description: `Doorstep AC repair, installation & gas filling across ${company.city} localities. Same-day technician dispatch to Andheri, Bandra, Borivali, Powai, Thane & 20+ more areas.`,
    alternates: { canonical: '/service-areas/' },
  };
}

export default async function ServiceAreasPage() {
  const { company } = await resolvePublicCompany();
  const store = await readStore();

  const locations = store.locations.filter((l) => l.companyId === company.id && l.isPublished);
  const localities = store.localities.filter((a) => a.companyId === company.id && a.isPublished);
  const seoPages = store.pages.filter((p) => p.companyId === company.id && p.status === 'published');
  const services = store.services.filter((s) => s.companyId === company.id && s.isPublished);

  const totalLocalities = localities.length;
  const totalPincodes = new Set(localities.map((a) => a.pinCode).filter(Boolean)).size;
  const totalPages = seoPages.length;

  const pagesByService = services
    .map((service) => ({
      service,
      pages: seoPages.filter((p) => p.serviceId === service.id).slice(0, 4),
    }))
    .filter((group) => group.pages.length >= 2)
    .slice(0, 6);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || 'http://localhost:3000';
  const base = siteUrl.replace(/\/+$/, '');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${base}/service-areas/` },
    ],
  };

  const areaListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `AC Service Areas in ${company.city}`,
    description: `Localities in ${company.city} served by ${company.name}`,
    numberOfItems: totalLocalities,
    itemListElement: localities.map((area, idx) => {
      const areaPage = seoPages.find((p) => p.localityId === area.id);
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: area.name,
        ...(areaPage ? { url: `${base}/${areaPage.slug}/` } : {}),
      };
    }),
  };

  const STATS = [
    { value: String(totalLocalities), label: 'Localities Covered' },
    { value: `${totalPincodes}+`, label: 'PIN Codes' },
    { value: `${totalPages}+`, label: 'Service Pages' },
    { value: 'Same-day', label: 'Dispatch Available' },
  ];

  return (
    <PublicShell company={company}>
      <JsonLdScript schemas={[breadcrumbSchema, areaListSchema]} />

      {/* ── Hero ── */}
      <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-xs font-medium text-[var(--accent-secondary)]">
            {company.name} · Coverage Map
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {TENANT.pageContent.serviceAreasPageH1}
          </h1>
          <p className="text-base text-[var(--text-secondary)] max-w-2xl">
            {TENANT.pageContent.serviceAreasPageSubtext}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col px-4 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-strong)]"
              >
                <span className="text-lg font-bold text-[var(--accent-primary)]">{value}</span>
                <span className="text-xs text-[var(--text-muted)]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Locality cards per city ── */}
      {locations.map((loc) => {
        const locLocalities = localities.filter((a) => a.locationId === loc.id);
        return (
          <section key={loc.id} className="py-14 border-b border-[var(--border-subtle)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">{loc.city}</h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    {loc.state} · {locLocalities.length} localities · PIN {loc.pinCode}
                  </p>
                </div>
              </div>

              {loc.serviceCoverage && (
                <p className="text-sm text-[var(--text-secondary)] max-w-3xl">{loc.serviceCoverage}</p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {locLocalities.map((area) => {
                  const areaPages = seoPages.filter((p) => p.localityId === area.id);
                  const repairPage = areaPages.find((p) => p.slug.includes('ac-repair'));
                  const installPage = areaPages.find((p) => p.slug.includes('ac-installation'));
                  const gasPage = areaPages.find((p) => p.slug.includes('ac-gas'));
                  const quickLinks = [repairPage, installPage, gasPage].filter(Boolean).slice(0, 3);
                  const extraCount = areaPages.length - quickLinks.length;
                  const fallbackPage = areaPages[0];

                  return (
                    <div
                      key={area.id}
                      className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] theme-card p-5 space-y-3 hover:border-[var(--accent-primary)]/60 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <h3 className="text-sm font-semibold text-[var(--text-primary)] leading-tight">
                            {area.name}
                          </h3>
                          <span className="inline-block text-[10px] font-medium px-1.5 py-0.5 rounded bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                            PIN {area.pinCode}
                          </span>
                        </div>
                        {areaPages.length > 0 && (
                          <span className="text-[10px] text-[var(--text-muted)] shrink-0 mt-0.5">
                            {areaPages.length} pages
                          </span>
                        )}
                      </div>

                      {area.description && (
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                          {area.description}
                        </p>
                      )}

                      {quickLinks.length > 0 && (
                        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                          {quickLinks.map((p) => (
                            <Link
                              key={p!.id}
                              href={`/${p!.slug}/`}
                              className="flex items-center justify-between text-xs text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors group"
                            >
                              <span className="truncate pr-1">{p!.h1}</span>
                              <ChevronRight
                                className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 transition-transform"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                          {extraCount > 0 && fallbackPage && (
                            <Link
                              href={`/${fallbackPage.slug}/`}
                              className="block text-[10px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors pt-0.5"
                            >
                              +{extraCount} more service pages →
                            </Link>
                          )}
                        </div>
                      )}

                      {quickLinks.length === 0 && fallbackPage && (
                        <div className="pt-2 border-t border-[var(--border-subtle)]">
                          <Link
                            href={`/${fallbackPage.slug}/`}
                            className="flex items-center justify-between text-xs text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors group"
                          >
                            <span className="truncate pr-1">View service page</span>
                            <ChevronRight
                              className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 transition-transform"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* ── Browse by Service ── */}
      {pagesByService.length > 0 && (
        <section className="py-14 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">Browse by Service</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                All service types available across {company.city} localities
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {pagesByService.map(({ service, pages }) => (
                <div
                  key={service.id}
                  className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-5 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{service.name}</h3>
                  </div>
                  {service.shortDescription && (
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  )}
                  {service.startingPriceInr && (
                    <p className="text-xs font-medium text-[var(--accent-primary)]">
                      Starting ₹{service.startingPriceInr}
                    </p>
                  )}
                  <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    {pages.map((p) => (
                      <Link
                        key={p.id}
                        href={`/${p.slug}/`}
                        className="flex items-center justify-between text-xs text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors group"
                      >
                        <span className="truncate pr-1">{p.h1}</span>
                        <ArrowRight
                          className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-8 sm:p-10 space-y-4">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Can&apos;t Find Your Locality?
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-xl">
              We cover all of Greater {company.city}. If your area isn&apos;t listed above, call us
              directly — our technicians dispatch across the full city within 2–4 hours.
            </p>
            <HeroCtaRow company={company} pageUrl="/service-areas/" />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
