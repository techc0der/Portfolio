import Section from '../ui/Section';
import { achievements } from '../data';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-12 md:grid-cols-2">
        <div data-reveal>
          <h3 className="text-2xl font-bold">B.Tech, Computer Science Engineering</h3>
          <p className="mt-2 text-lg">Indus University, Ahmedabad</p>
          <p className="text-lg text-soft">2022 – 2026, CGPA 7.61</p>
        </div>
        <ul data-reveal className="divide-y divide-line">
          {achievements.map((item) => (
            <li key={item.title} className="py-5 first:pt-0">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-lg text-soft">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
