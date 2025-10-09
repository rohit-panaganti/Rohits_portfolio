import { GraduationCap } from 'lucide-react';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

const education = [
  {
    institution: 'University of Alabama at Birmingham',
    degree: 'M.S. in Computer Science',
    location: 'Birmingham, AL',
  },
  {
    institution: 'Vardhaman college of Engineering',
    degree: 'B.Tech in Computer science and Engineering',
    location: 'Hyderabad, India',
  },
];

const EducationCard = ({ institution, degree, location }: (typeof education)[0]) => (
    <div className="bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-8 shadow-2xl transition-all duration-300 hover:border-accent/50 hover:shadow-accent/20 hover:shadow-2xl hover:-translate-y-2">
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="p-3 bg-accent/20 rounded-full mt-1">
          <GraduationCap className="w-8 h-8 text-accent" />
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
            <h3 className="text-xl font-semibold text-foreground">{institution}</h3>
            <p className="text-sm text-foreground/60 mt-1 sm:mt-0">{location}</p>
          </div>
          <p className="text-lg text-foreground/80">{degree}</p>
        </div>
      </div>
    </div>
  );

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle>Education</SectionTitle>
        <div className="max-w-4xl mx-auto space-y-8">
            {education.map((edu, index) => (
                <EducationCard key={index} {...edu} />
            ))}
        </div>
      </div>
    </section>
  );
}