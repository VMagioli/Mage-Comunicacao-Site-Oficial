import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICE_AEO_PAGES, getServiceAeoBySlug } from '@/src/data/service-pages';
import { ServiceAeoPage } from '@/src/components/ServiceAeoPage';
import { JsonLd } from '@/src/components/seo/JsonLd';
import { generateBreadcrumbSchema } from '@/src/lib/seo-schemas';

export function generateStaticParams() {
  return SERVICE_AEO_PAGES.map((service) => ({ slug: service.slug }));
}

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceAeoBySlug(slug);

  if (!service) {
    return { title: 'Serviço não encontrado' };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/servicos/${service.slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | MAGE Comunicação`,
      description: service.metaDescription,
      url: `https://magecomunicacao.com.br/servicos/${service.slug}`,
      type: 'website',
    },
  };
}

export default async function ServiceDetailRoute({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceAeoBySlug(slug);

  if (!service) {
    notFound();
  }

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: service.metaTitle, path: `/servicos/${service.slug}` },
  ]);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    url: `https://magecomunicacao.com.br/servicos/${service.slug}`,
    provider: {
      '@id': 'https://magecomunicacao.com.br/#organization',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Brasil',
    },
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={serviceSchema} />
      <ServiceAeoPage data={service} />
    </>
  );
}
