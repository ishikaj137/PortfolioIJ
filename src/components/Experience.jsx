import { useInView } from '../hooks/useInView';
import './Experience.css';

const experiences = [
  {
    number: '01',
    role: 'AI/ML Engineer',
    company: 'Ministry of Tribal Affairs, Govt. of India',
    duration: 'April 2026 — August 2026',
    bullets: [
      'Built TriBot — an AI-powered chatbot for intelligent information retrieval across government resources',
      'Designed and deployed TribalDesk — a document intelligence platform with OCR and semantic search',
      'Developed RAG pipelines for multi-document question answering with source grounding',
      'Reduced information retrieval time for officials through automated document processing',
    ],
  },
  {
    number: '02',
    role: 'LEAD & ORGANIZER',
    company: 'Google Developer Groups on Campus — AITR',
    duration: '2025 — 2026',
    bullets: [
      'Led and organized GDG On Campus AITR initiatives, technical sessions, workshops and developer-focused events.',
      'Worked across AI/ML, Web Development, App Development, Cloud and event operations.',
      'Led planning, coordination and execution of campus technical sessions.',
    ],
  },
];

export default function Experience() {
  const [headerRef, headerVisible] = useInView();

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div ref={headerRef} className={`experience__header reveal${headerVisible ? ' is-visible' : ''}`}>
          <p className="experience__label">Experience</p>
          <h2 className="experience__heading">Where I've Worked</h2>
        </div>

        {experiences.map((exp) => {
          const [ref, visible] = useInView();
          return (
            <div key={exp.number} ref={ref} className={`exp-item reveal${visible ? ' is-visible' : ''}`}>
              <span className="exp-item__number">{exp.number}</span>
              <div className="exp-item__body">
                <h3 className="exp-item__role">{exp.role}</h3>
                <p className="exp-item__company">{exp.company}</p>
                <p className="exp-item__duration">{exp.duration}</p>
                <ul className="exp-item__bullets">
                  {exp.bullets.map((b) => (
                    <li key={b} className="exp-item__bullet">{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
