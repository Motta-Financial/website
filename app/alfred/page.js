import Layout from '@/components/layout/Layout';
import AlfredProductPage from '@/components/sections/AlfredProductPage';
import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'ALFRED Ai | Practice Management Platform for Professional Services | Motta Financial',
  description:
    'ALFRED Ai connects your firm\'s existing tools into one intelligent workspace: centralized client data, live dashboards, and an AI assistant that knows your clients.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'ALFRED Ai | Practice Management Platform',
    description:
      'The AI platform that connects everything your firm runs on. Live dashboards, unified client data, and intelligent automation for CPA firms, financial planners, lawyers, and professional services.',
  },
};

export default function AlfredPage() {
  return (
    <Layout headerStyle={5} footerStyle={1}>
      <AlfredProductPage />
    </Layout>
  );
}
