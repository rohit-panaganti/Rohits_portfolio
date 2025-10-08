import { Badge } from "@/components/ui/badge";
import { Code2 } from "lucide-react";

const skills = [
  'Python',
  'Java',
  'SQL',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'OpenCV',
  'TensorFlow',
  'Git',
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle>Technical Skills</SectionTitle>
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <Badge
                key={index}
                style={{ animationDelay: `${index * 150}ms` }}
                className="px-6 py-3 text-base font-medium border-accent/30 bg-accent/10 text-accent transition-all hover:bg-accent/20 hover:scale-105 animate-sparkle-glow"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
