import { notFound } from 'next/navigation';

import { experiments, findExperiment } from '@/lab/experiments';
import ExperimentDetail from '@/page-components/lab/ExperimentDetail';

export function generateStaticParams() {
  return experiments.map((e) => ({ slug: e.slug }));
}

export default async function ExperimentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experiment = findExperiment(slug);
  if (!experiment) {
notFound();
}

  return <ExperimentDetail experiment={experiment} />;
}
