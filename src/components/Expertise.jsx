import { useInView } from '../hooks/useInView';
import './Expertise.css';

const categories = [
  {
    label: 'AI / ML',
    items: ['LLMs', 'RAG', 'NLP', 'OCR', 'Document Intelligence'],
  },
  {
    label: 'Development',
    items: ['Python', 'FastAPI', 'REST APIs', 'Git'],
  },
  {
    label: 'AI Infra',
    items: ['Vector Databases', 'Embeddings', 'Retrieval Pipelines', 'LangChain'],
  },
  {
    label: 'Frontend',
    items: ['React', 'JavaScript', 'HTML/CSS', 'UI/UX'],
  },
];

export default function Expertise() {
  const [quoteRef, quoteVisible] = useInView();
  const [gridRef, gridVisible] = useInView();

  return (
    <section className="expertise section" id="expertise">
      <div className="container">
        {/* Editorial statement */}
        <div ref={quoteRef} className={`expertise__statement reveal${quoteVisible ? ' is-visible' : ''}`}>
          <p className="expertise__eyebrow">About &amp; Capabilities</p>
          <h2 className="expertise__quote">
            AI, But Make<br />
            It <span className="expertise__quote-accent">Useful.</span>
          </h2>
          <p className="expertise__description">
            I like working at the intersection of engineering and AI — turning
            messy, real-world problems into systems that are actually useful.
            The work I care about most sits between research and production.
          </p>

          <span className="expertise__deco" aria-hidden="true">
            {'{ problem → system }'}
          </span>
        </div>

        {/* Divider */}
        <div className="expertise__divider" />

        {/* Tech categories grid */}
        <div ref={gridRef} className={`expertise__grid stagger${gridVisible ? ' is-visible' : ''}`}>
          {categories.map((cat) => (
            <div key={cat.label} className="expertise__category">
              <h3 className="expertise__cat-label">{cat.label}</h3>
              <ul className="expertise__cat-items">
                {cat.items.map((item) => (
                  <li key={item} className="expertise__cat-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
