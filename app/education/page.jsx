import SectionHeader from '../components/SectionHeader';
import { pageMetadata } from '../../src/data/seo';

export const metadata = pageMetadata("Education", "Ali Eldaoushy's computer science education, coursework, honors, and certifications at the University of California, Irvine.", '/education');
import DegreeProgress from '../components/DegreeProgress';

export default function Education() {
  return (
    <main>
      <SectionHeader slug="education" />
      <article className="entries">
        <div className="entry platform degree-card">
          <DegreeProgress label="June 2027" />
          <div className="degree-copy">
            <h2 className="who">University of California, Irvine</h2>
            <p className="meta">
              Bachelor of Science in Computer Science with a specialization in
              Intelligent Systems
            </p>
            <p className="meta">GPA: 3.74</p>
          </div>
        </div>

        <div className="platform">
          <p className="group-label">Relevant Coursework</p>
          <ul className="edu-list">
            <li>Data Structures and Algorithms</li>
            <li>Design and Analysis of Algorithms</li>
            <li>Discrete Mathematics and Boolean Logic</li>
            <li>Introduction to Artificial Intelligence</li>
            <li>Machine Learning and Data Mining</li>
            <li>Software Libraries and Networks</li>
          </ul>
        </div>

        <div className="platform">
          <p className="group-label">Extracurricular Activities</p>
          <ul className="edu-list">
            <li><a href="/involvement#ai-safety-uci">AI Safety Collective at Irvine</a></li>
            <li>Blockchain at UCI</li>
            <li>Campuswide Honors Collegium</li>
            <li>ICS Student Council</li>
          </ul>
        </div>

        <div className="platform">
          <p className="group-label">Honors</p>
          <ul className="edu-list">
            <li>Campuswide Honors Collegium</li>
            <li>Dean&apos;s List</li>
          </ul>
        </div>

        <div className="platform">
          <h2 className="group-label">Certifications</h2>
          <ul className="edu-list">
            <li>
              <a href="https://bluedot.org/certification?id=recaN3srSWUI3azh5" target="_blank" rel="noopener noreferrer">
                Frontier AI Governance (BlueDot)
              </a>
            </li>
            <li>
              <a href="https://bluedot.org/certification?id=recmFoIEJHS5bT05X" target="_blank" rel="noopener noreferrer">
                AGI Strategy (BlueDot)
              </a>
            </li>
            <li>
              <a href="https://bluedot.org/certification?id=recmIdDC681FaWKcr" target="_blank" rel="noopener noreferrer">
                Future of AI (BlueDot)
              </a>
            </li>
            <li>Networking and Cybersecurity (William S. Hart District)</li>
          </ul>
        </div>
      </article>
    </main>
  );
}
