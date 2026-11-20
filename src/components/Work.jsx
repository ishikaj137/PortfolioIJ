import { useInView } from '../hooks/useInView';
import './Work.css';

const projects = [
  {
    number: '01',
    title: 'TriBot',
    subtitle: 'An AI-powered chatbot built for intelligent information retrieval and interaction.',
    image: '/images/tribot.png',
    liveUrl: 'https://tribal.gov.in/Home.aspx',
    annotations: [
      { pos: 'tl', text: 'RAG PIPELINE' },
      { pos: 'tr', text: 'LLM' },
      { pos: 'bl', text: 'VECTOR SEARCH' },
      { pos: 'br', text: 'LIVE' },
    ],
    info: [
      {
        label: 'Overview',
        text: 'TriBot is an AI-powered conversational assistant designed for the Ministry of Tribal Affairs. It enables citizens to access complex government information through natural language queries.',
      },
      {
        label: 'What I Built',
        text: 'An intelligent chatbot using RAG that ingests and indexes government documents, understands user intent through natural language, and retrieves accurate, contextual answers with source references.',
      },
      {
        label: 'Problem',
        text: 'Government websites contain vast amounts of information spread across hundreds of pages and PDFs. Citizens and officials struggled to find specific information quickly.',
      },
      {
        label: 'AI Approach',
        text: 'Built a RAG pipeline with document chunking, vector embeddings, semantic search, intent classification, and answer grounding to minimize hallucination.',
      },
    ],
    tech: ['Python', 'LangChain', 'LLMs', 'RAG', 'Vector DB', 'FastAPI', 'NLP', 'Embeddings'],
  },
  {
    number: '02',
    title: 'TribalDesk',
    subtitle: 'An intelligent document and information system designed to simplify access to complex information.',
    image: '/images/tribaldesk.png',
    liveUrl: 'https://tribot.tribal.gov.in/login',
    annotations: [
      { pos: 'tl', text: 'OCR ENGINE' },
      { pos: 'tr', text: 'DOC AI' },
      { pos: 'bl', text: 'SEMANTIC SEARCH' },
      { pos: 'br', text: 'DASHBOARD' },
    ],
    info: [
      {
        label: 'Overview',
        text: 'TribalDesk is a comprehensive document intelligence platform that combines OCR, document parsing, and AI-powered search to help officials manage and extract insights from large document collections.',
      },
      {
        label: 'Solution',
        text: 'Built an end-to-end document intelligence system with automated ingestion, OCR for scanned documents, intelligent categorization, and AI-powered semantic search.',
      },
      {
        label: 'Problem',
        text: 'Government departments handle thousands of documents — circulars, reports, policy papers — in various formats. Finding specific information was slow, manual, and error-prone.',
      },
      {
        label: 'Architecture',
        text: 'Document ingestion pipeline with OCR and text extraction, followed by chunking and embedding generation. A retrieval layer with vector search and re-ranking connected to an LLM.',
      },
    ],
    tech: ['Python', 'OCR', 'Document AI', 'RAG', 'FastAPI', 'React', 'Vector DB', 'LLMs'],
  },
];

function Project({ project }) {
  const [headRef, headVisible] = useInView();
  const [bodyRef, bodyVisible] = useInView();

  return (
    <article className="project">
      <div className="container container--wide">
        {/* Head: oversized editorial number + title */}
        <div ref={headRef} className={`project__head reveal${headVisible ? ' is-visible' : ''}`}>
          <span className="project__number" aria-hidden="true">{project.number}</span>
          <div className="project__meta">
            <h3 className="project__title">{project.title}</h3>
            <p className="project__subtitle">{project.subtitle}</p>
          </div>
        </div>

        {/* Visual showcase */}
        <div ref={bodyRef} className={`reveal${bodyVisible ? ' is-visible' : ''}`}>
          <div className="project__visual">
            <div className="project__annotations" aria-hidden="true">
              {project.annotations.map((a) => (
                <span key={a.pos} className={`project__annotation project__annotation--${a.pos}`}>
                  {a.text}
                </span>
              ))}
            </div>

            {project.image ? (
              <div className="project__frame">
                <img src={project.image} alt={`${project.title} interface preview`} loading="lazy" />
              </div>
            ) : (
              <div className="project__visual-placeholder">
                Screenshot coming soon
              </div>
            )}
          </div>

          {/* Info grid */}
          <div className="project__info">
            {project.info.map((block) => (
              <div key={block.label} className="project__info-block">
                <p className="project__info-label">{block.label}</p>
                <p className="project__info-text">{block.text}</p>
              </div>
            ))}
          </div>

          {/* Tech tags & Link footer */}
          <div className="project__footer">
            <div className="project__tech">
              {project.tech.map((t) => (
                <span key={t} className="project__tech-tag">{t}</span>
              ))}
            </div>

            <a
              href={project.liveUrl}
              className="project__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project <span className="project__link-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [headerRef, headerVisible] = useInView();

  return (
    <section className="work" id="work">
      <div className="container">
        <div ref={headerRef} className={`work__header reveal${headerVisible ? ' is-visible' : ''}`}>
          <p className="work__label">Selected Work</p>
          <h2 className="work__heading">Featured Projects</h2>
        </div>
      </div>

      {projects.map((p, i) => (
        <div key={p.number}>
          {i > 0 && <div className="project__divider" aria-hidden="true" />}
          <Project project={p} />
        </div>
      ))}
    </section>
  );
}
