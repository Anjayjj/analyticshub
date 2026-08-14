import { Metadata } from 'next';
import { ContentService } from '@/features/content/services/content-service';
import { BlogCard } from '@/components/blog-card';
import { SearchBox } from '@/components/search-box';
import { Breadcrumb } from '@/components/breadcrumb';
import { NewsletterSignup } from '@/components/newsletter-signup';

export const metadata: Metadata = {
  title: 'Blog Excel & Data Analytics - Tips, Tutorial, dan Insights',
  description: 'Artikel terbaru seputar Excel, Data Analytics, Dashboard, dan Business Intelligence. Tutorial praktis untuk meningkatkan produktivitas kerja Anda.',
};

export default async function BlogPage() {
  const { items, total } = await ContentService.list({
    type: 'BLOG_POST',
    status: 'PUBLISHED',
    page: 1,
    limit: 20,
  });

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbs} />

        <div className="mt-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Blog Excel & Data Analytics
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl">
            Temukan tutorial, tips, dan insight terbaru seputar Excel, Power BI, Data Analytics,
            dan otomatisasi bisnis untuk meningkatkan produktivitas Anda.
          </p>
        </div>

        <div className="mb-8">
          <SearchBox placeholder="Cari artikel..." />
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Belum ada artikel yang diterbitkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <BlogCard key={item.id} content={item} />
            ))}
          </div>
        )}

        <NewsletterSignup />
      </div>
    </div>
  );
}
