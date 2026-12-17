import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  getInternshipBySlug,
  getAllInternshipSlugs,
} from "../../../data/internships";

import InternshipDetail from "../../../components/worlds/internships/internship_detail";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

/* Generate internship routes */

export function generateStaticParams() {
  return getAllInternshipSlugs().map((slug) => ({
    slug,
  }));
}

/* Dynamic SEO metadata */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const internship = getInternshipBySlug(slug);

  if (!internship) {
    return {
      title: "Internship Not Found | Abhi S",
    };
  }

  return {
    title: `${internship.role} at ${internship.company} | Abhi S`,

    description: internship.summary,

    keywords: [
      internship.company,
      internship.role,
      internship.domain,
      ...internship.highlights,
      "Abhi S",
    ],
  };
}

/* Dynamic internship page */

export default async function Page({
  params,
}: PageProps) {
  const { slug } = await params;

  const internship = getInternshipBySlug(slug);

  if (!internship) {
    notFound();
  }

  return (
    <InternshipDetail internship={internship} />
  );
}