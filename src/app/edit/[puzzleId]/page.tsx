
import { CrosswordEditor } from '@/components/crossword-editor';

export default async function EditPuzzlePage({ params }: { params: Promise<{ puzzleId: string }> }) {
  return <CrosswordEditor puzzleId={(await params).puzzleId} />;
}
