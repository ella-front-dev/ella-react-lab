import SampleBackLink from '@/components/lab/SampleBackLink';

export default function BackofficeSampleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SampleBackLink />
      {children}
    </>
  );
}
