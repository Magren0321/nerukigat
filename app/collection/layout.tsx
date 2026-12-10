import { SplitPageContainer } from '@/components/layout/container/SplitPageLayout';

export default function CollectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SplitPageContainer
      animated={false}
      className="max-lg:[--split-top-gap:2rem]"
    >
      {children}
    </SplitPageContainer>
  );
}
