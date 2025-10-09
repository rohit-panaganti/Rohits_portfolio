import { Award } from "lucide-react";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

const certifications = [
  'Salesforce Developer Virtual Internship - Salesforce',
  'Machine learning with python - Internshala',
];

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 sm:py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <SectionTitle>Certifications</SectionTitle>
        <div className="max-w-4xl mx-auto bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-8 shadow-2xl">
          <ul className="grid grid-cols-1 md:grid-cols-1 gap-x-8 gap-y-4">
            {certifications.map((cert, index) => (
              <li key={index} className="flex items-center gap-3">
                <Award className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-lg text-foreground/90">{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}