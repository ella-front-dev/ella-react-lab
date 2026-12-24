import FormSampleTabs from '@/components/lab/FormSampleTabs';
import SampleBackLink from '@/components/lab/SampleBackLink';

export default function BackofficeSampleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SampleBackLink />
      <FormSampleTabs />
      {children}
    </>
  );
}
