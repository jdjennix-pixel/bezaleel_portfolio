import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import {
  Hero,
  Bottlenecks,
  About,
  WorkPreview,
  Approach,
  Services,
  Testimonials,
  FAQ,
  Contact,
  ClientMarquee,
  RecentBlogs
} from '@/components/homepage';
import { client } from '@/sanity/lib/client';
import { projectsQuery, blogsQuery, brandsQuery } from '@/sanity/lib/queries';

export const revalidate = 30;

export default async function Home() {
  const [projects, blogs, brands] = await Promise.all([
    client.fetch(projectsQuery, {}, { next: { tags: ['projects'] } }),
    client.fetch(blogsQuery, {}, { next: { tags: ['blogs'] } }),
    client.fetch(brandsQuery, {}, { next: { tags: ['brands'] } })
  ]);

  return (
    <>
      <Navbar />
      <Hero />
      <ClientMarquee
        brands={brands}
      />
      <Bottlenecks />
      <About />
      <WorkPreview projects={projects} />
      <Approach />
      <Services />
      <Testimonials />
      <FAQ />
      <RecentBlogs blogs={blogs} />
      <Contact />
      <Footer />
      <ChatbotWidget />
    </>
  );
}
