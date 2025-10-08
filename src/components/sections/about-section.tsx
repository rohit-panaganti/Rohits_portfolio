import { GraduationCap } from "lucide-react";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle>About Me</SectionTitle>
        <div className="max-w-4xl mx-auto bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="p-4 bg-accent/20 rounded-full">
                <GraduationCap className="w-12 h-12 text-accent" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-2">Education</h3>
              <p className="text-foreground/80 text-lg">
                I hold a Bachelor of Technology (B.Tech) in Computer Science and Engineering from Malla Reddy College of Engineering and Technology.
              </p>
              <p className="mt-4 text-accent font-bold text-xl">
                CGPA: 8.79
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
