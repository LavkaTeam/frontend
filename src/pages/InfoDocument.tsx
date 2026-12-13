import { DocumentPage } from '@/features/info';
import type { DocumentPageData } from '@/features/info/model/types';

// Keyed by path so that moving between documents starts from a clean state.
const InfoDocument = ({ page }: { page: DocumentPageData }) => (
  <DocumentPage key={page.path} page={page} />
);

export default InfoDocument;
