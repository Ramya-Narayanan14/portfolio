import Hero from "./Hero";
import Skills from "./Skills";
import Projects from "./Projects";

export default function SectionRenderer({ section }) {
  const components = {
    hero: Hero,
    skills: Skills,
    projects: Projects
  };

  const Component = components[section.type];
  if (!Component) return null;

  return <Component data={section} />;
}
