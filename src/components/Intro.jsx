import { useInView } from '../hooks/useInView';
import './Intro.css';

export default function Intro() {
  const [ref, isVisible] = useInView();

  return (
    <section className="intro" id="about">
      <div className="container">
        <div
          ref={ref}
          className={`intro__content reveal${isVisible ? ' is-visible' : ''}`}
        >
          <p className="intro__text">
            I'm an <strong>AI/ML Engineer</strong> focused on building practical
            AI systems — from RAG and LLM applications to OCR and document
            intelligence.
          </p>
          <p className="intro__subtext">
            I enjoy taking an idea from problem → architecture → implementation →
            usable product. The work I care about most sits at the intersection
            of engineering and AI — turning messy, real-world problems into
            systems that are actually useful.
          </p>
        </div>
      </div>
    </section>
  );
}
