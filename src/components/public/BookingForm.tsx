'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, MessageCircle, Loader2 } from 'lucide-react';
import { bookingFormSchema, type BookingFormValues } from '@/lib/validation';
import { Button, Input, Select, Textarea } from '@/components/ui/primitives';
import type { AcTypeRecord, BrandRecord, CompanyRecord, LocationRecord, ServiceRecord } from '@/lib/types';

export function BookingForm({
  company,
  services,
  brands,
  acTypes,
  locations,
  defaultService,
  defaultBrand,
  defaultCity,
  source = 'booking_form',
  landingPage = '/',
}: {
  company: CompanyRecord;
  services: ServiceRecord[];
  brands: BrandRecord[];
  acTypes: AcTypeRecord[];
  locations: LocationRecord[];
  defaultService?: string;
  defaultBrand?: string;
  defaultCity?: string;
  source?: BookingFormValues['source'];
  landingPage?: string;
}) {
  const [submitError, setSubmitError] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    leadCode: string;
    whatsappHref: string;
    customerName: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema) as never,
    defaultValues: {
      companyId: company.id,
      customerName: '',
      whatsapp: '',
      city: defaultCity || company.city,
      locality: '',
      pinCode: '',
      acBrand: defaultBrand || '',
      acType: acTypes[0]?.name || 'Split AC',
      requestedService: defaultService || services[0]?.name || 'AC Repair',
      problemDescription: '',
      source,
      landingPage,
      honeypot: '',
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitError('');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Could not submit request. Please review fields.');
        return;
      }
      setSubmittedResult({
        leadCode: data.leadCode,
        whatsappHref: data.whatsappHref,
        customerName: values.customerName,
      });
      reset();
    } catch {
      setSubmitError('Network error while submitting request.');
    }
  };

  if (submittedResult) {
    return (
      <div className="rounded-xl bg-[var(--bg-card)] border border-emerald-500/30 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[var(--status-emerald)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">Service Request Confirmed</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Thank you, {submittedResult.customerName}. Your inquiry has been logged for {company.name}.
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-4">
          <span className="text-xs text-[var(--text-secondary)]">Reference ID</span>
          <span className="font-mono text-sm font-semibold text-[var(--accent-secondary)] tabular-nums">
            {submittedResult.leadCode}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={submittedResult.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-medium text-white transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Details on WhatsApp</span>
          </a>
          <Button type="button" variant="secondary" onClick={() => setSubmittedResult(null)}>
            Book Another Service
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-6 sm:p-8 space-y-5 theme-card"
    >
      <input type="hidden" {...register('companyId')} />
      <input type="hidden" {...register('source')} />
      <input type="hidden" {...register('landingPage')} />
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('honeypot')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Customer Name */}
        <div>
          <label htmlFor="bf-name" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Customer Name *
          </label>
          <Input id="bf-name" placeholder="e.g. Rajesh Verma" {...register('customerName')} />
          {errors.customerName && (
            <p className="text-xs text-[var(--status-danger)] mt-1">{errors.customerName.message}</p>
          )}
        </div>

        {/* WhatsApp Number */}
        <div>
          <label htmlFor="bf-whatsapp" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            WhatsApp Number *
          </label>
          <Input id="bf-whatsapp" type="tel" placeholder="+91 83694 65357" {...register('whatsapp')} />
          {errors.whatsapp && (
            <p className="text-xs text-[var(--status-danger)] mt-1">{errors.whatsapp.message}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label htmlFor="bf-city" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            City *
          </label>
          <Select id="bf-city" {...register('city')}>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.city}>
                {loc.city} ({loc.state})
              </option>
            ))}
          </Select>
          {errors.city && (
            <p className="text-xs text-[var(--status-danger)] mt-1">{errors.city.message}</p>
          )}
        </div>

        {/* Service Required */}
        <div>
          <label htmlFor="bf-service" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Service Required *
          </label>
          <Select id="bf-service" {...register('requestedService')}>
            {services.map((svc) => (
              <option key={svc.id} value={svc.name}>
                {svc.name}
              </option>
            ))}
          </Select>
        </div>

        {/* Locality */}
        <div>
          <label htmlFor="bf-locality" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            Locality
          </label>
          <Input id="bf-locality" placeholder="e.g. Andheri West" {...register('locality')} />
        </div>

        {/* PIN Code */}
        <div>
          <label htmlFor="bf-pin" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            PIN Code
          </label>
          <Input id="bf-pin" placeholder="400053" {...register('pinCode')} />
          {errors.pinCode && (
            <p className="text-xs text-[var(--status-danger)] mt-1">{errors.pinCode.message}</p>
          )}
        </div>

        {/* AC Brand */}
        <div>
          <label htmlFor="bf-brand" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            AC Brand
          </label>
          <Select id="bf-brand" {...register('acBrand')}>
            <option value="">Any / Not Sure</option>
            {brands.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name}
              </option>
            ))}
          </Select>
        </div>

        {/* AC Type */}
        <div>
          <label htmlFor="bf-type" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
            AC Type
          </label>
          <Select id="bf-type" {...register('acType')}>
            {acTypes.map((t) => (
              <option key={t.id} value={t.name}>
                {t.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Problem Description — full width */}
      <div>
        <label htmlFor="bf-problem" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
          Problem Description
        </label>
        <Textarea
          id="bf-problem"
          rows={3}
          placeholder="Describe cooling issue, error code, water leak, or installation details..."
          {...register('problemDescription')}
        />
      </div>

      <div className="flex justify-end pt-2 border-t border-[var(--border-subtle)]">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <span>Confirm Service Request</span>
          )}
        </Button>
      </div>

      {submitError && (
        <p role="alert" className="text-xs text-[var(--status-danger)] bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
          {submitError}
        </p>
      )}
    </form>
  );
}
