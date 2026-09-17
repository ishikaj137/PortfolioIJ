import { useInView } from '../hooks/useInView';
import './About.css';

export default function About() {
  const [ref, isVisible] = useInView();

  return (
    <section className="about section">
      <div className="container">
        <div
          ref={ref}
          className={`about__content reveal${isVisible ? ' is-visible' : ''}`}
        >
          <div className="about__header">
            <p className="section__label">About</p>
            <h2 className="section__heading">A Bit More</h2>
          </div>

          <div className="about__body">
            <p className="about__text">
              I like working at the intersection of <strong>engineering and AI</strong> —
              turning messy problems into systems that are actually useful. My
              work tends to sit in the space between research and production:
              taking something technically interesting and shipping it as
              something people can rely on.
            </p>
            <p className="about__text">
              Most of my recent work has been with the <strong>Ministry of
              Tribal Affairs</strong>, where I've built AI systems that make
              complex government information accessible. I care about the
              details — clean code, thoughtful architecture, and products that
              work as well on day 100 as they do on day 1.
            </p>
            <p className="about__text">
              When I'm not building, I'm usually reading about new developments
              in AI, exploring how LLMs can be made more reliable, or thinking
              about how to make technical tools more human.
            </p>

            <div className="about__approach">
              <p className="about__approach-title">How I Work</p>
              <div className="about__approach-items">
                <span className="about__approach-item">Understand the problem first</span>
                <span className="about__approach-item">Design before building</span>
                <span className="about__approach-item">Ship iteratively</span>
                <span className="about__approach-item">Measure what matters</span>
                <span className="about__approach-item">Write clean, maintainable code</span>
                <span className="about__approach-item">Document everything</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
