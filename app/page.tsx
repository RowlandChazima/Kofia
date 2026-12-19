import { StudioPageClient } from '@/components/StudioPageClient';

/**
 * KOFiA Studio Home Page
 * Keeps the Next.js route as a clean Server Component entry point that mounts
 * the interactive single-page studio shell.
 */
export default function HomePage() {
  return <StudioPageClient />;
}
