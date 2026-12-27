import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import paperHtml from '@/data/paper.html?raw';

const Paper = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6">
        <article
          className="paper-content max-w-4xl mx-auto"
          aria-label="Universal Language research paper"
          // Static content generated from the supplied paper; no user input is injected.
          dangerouslySetInnerHTML={{ __html: paperHtml }}
        />
      </main>
      <Footer />
    </div>
  );
};

export default Paper;
