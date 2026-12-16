import {
  DocumentPage,
  becomeSellerPage,
  privacyPage,
  sellerRulesPage,
  termsPage,
} from '@/features/info';

// The texts are imported here, not in the router, so that they load with this
// page and stay out of the main bundle.
const PAGES = {
  '/become-a-seller': becomeSellerPage,
  '/seller-rules': sellerRulesPage,
  '/privacy-policy': privacyPage,
  '/terms': termsPage,
};

type DocumentPath = keyof typeof PAGES;

// Keyed by path so that moving between documents starts from a clean state.
const InfoDocument = ({ path }: { path: DocumentPath }) => (
  <DocumentPage key={path} page={PAGES[path]} />
);

export default InfoDocument;
export type { DocumentPath };
