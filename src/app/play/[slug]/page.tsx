import PlayBySlug from './play-by-slug-client';
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <PlayBySlug slug={(await params).slug} />;
}
