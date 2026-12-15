export default function SectionHeader({ slug }) {
  const sections = {
    about: {
      title: 'About',
      eyebrow: 'Hobbies and interests',
    },
    education: { title: 'Education', eyebrow: 'Degree and coursework' },
    experience: { title: 'Experience', eyebrow: 'Jobs and internships' },
    involvement: {
      title: 'Involvement',
      eyebrow: 'Organizations and extracurriculars',
    },
    projects: { title: 'Projects', eyebrow: "Some work that I'm proud of" },
  };

  const s = sections[slug];
  if (!s) return null;

  return (
    <header className="section-head">
      <h1>{s.title}</h1>
      <p className="eyebrow">{s.eyebrow}</p>
    </header>
  );
}
