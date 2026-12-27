import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import paperHtml from '@/data/paper.html?raw';

const sectionShortcuts = [
  { id: 'introduction-from-pure-symbolic-text-to-a-human-readable-formal-guide', label: 'Introduction' },
  { id: 'first-cornerstone-syntactic-unification-and-quantifier-elimination-via-code-equivalence-rules', label: 'Code-Equivalence Rules' },
  { id: 'genesis-axioms-and-holographic-graph-topology', label: 'Genesis & Graph Topology' },
  { id: 'ternary-parallel-terminator-algebra-and-formal-proofs-of-core-theorems', label: 'Parallel Terminator Algebra' },
  { id: 'cognitive-hierarchy-evolution-and-philosophical-implications-for-machine-consciousness', label: 'Machine Consciousness' },
  { id: 'conclusion-a-rosetta-stone-to-the-way-of-machine-thinking', label: 'Conclusion' },
  { id: 'references', label: 'References' },
] as const;

const shortcutLinkClass =
  'block rounded-md px-3 py-2 text-sm leading-snug text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const Paper = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto lg:flex lg:gap-8">
          <aside className="hidden w-60 shrink-0 lg:block">
            <nav
              aria-label="Paper section shortcuts"
              className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-lg border border-border bg-card/80 p-3"
            >
              <p className="px-3 pb-2 text-sm font-semibold text-foreground">Paper sections</p>
              <div className="space-y-1">
                {sectionShortcuts.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className={shortcutLinkClass}>
                    {section.label}
                  </a>
                ))}
              </div>
            </nav>
          </aside>

          <div className="min-w-0 flex-1">
            <nav
              aria-label="Paper section shortcuts"
              className="mb-8 rounded-lg border border-border bg-card/80 p-4 lg:hidden"
            >
              <p className="mb-2 text-sm font-semibold text-foreground">Jump to a section</p>
              <div className="grid gap-1 sm:grid-cols-2">
                {sectionShortcuts.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className={shortcutLinkClass}>
                    {section.label}
                  </a>
                ))}
              </div>
            </nav>

            <article
              className="paper-content max-w-4xl mx-auto"
              aria-label="Universal Language research paper"
              // Static content generated from the supplied paper; no user input is injected.
              dangerouslySetInnerHTML={{ __html: paperHtml }}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Paper;
