import { Briefcase } from "lucide-react";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

const internships = [
  {
    role: "Artificial Intelligence Intern (AI Agent Developer)",
    company: "CrewAI",
    period: "Ongoing",
    tasks: [
      "Developed and deployed multi-agent systems using CrewAI for agentic task execution, including tool-based workflows and intelligent decision-making.",
      "Designed and maintained Retrieval-Augmented Generation (RAG) pipelines for document-grounded reasoning and LLM response accuracy.",
      "Integrated third-party LLM APIs (OpenAI, Gemini, Ollama, NVIDIA) and optimized workflows for performance and compliance.",
    ],
  },
  {
    role: "Elanah.AI Training Intern (Military and Veteran Community Focus)",
    company: "Elanah.AI",
    period: "Ongoing",
    tasks: [
      "Applied Reinforcement Learning with Human Feedback (RLHF) methods to ensure AI responses were appropriate and aligned with responsible AI principles.",
    ],
  },
  {
    role: "Salesforce Developer Virtual Internship",
    company: "Salesforce",
    period: "Completed",
    tasks: [
      "Automated business processes and optimized workflows using Salesforce tools, demonstrating strong problem-solving and communication skills.",
    ],
  },
];

const InternshipCard = ({ role, company, period, tasks }: (typeof internships)[0]) => (
  <div className="bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-8 shadow-2xl transition-all duration-300 hover:border-accent/50 hover:shadow-accent/20 hover:shadow-2xl hover:-translate-y-2">
    <div className="flex flex-col sm:flex-row items-start gap-6">
      <div className="p-3 bg-accent/20 rounded-full mt-1">
        <Briefcase className="w-8 h-8 text-accent" />
      </div>
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
          <h3 className="text-xl font-semibold text-foreground">{role} at {company}</h3>
          <p className="text-sm text-foreground/60 mt-1 sm:mt-0">{period}</p>
        </div>
        <ul className="mt-4 list-disc list-inside text-foreground/80 space-y-2">
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);


export function InternshipsSection() {
  return (
    <section id="internships" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle>Internships</SectionTitle>
        <div className="max-w-4xl mx-auto space-y-8">
          {internships.map((internship, index) => (
            <InternshipCard key={index} {...internship} />
          ))}
        </div>
      </div>
    </section>
  );
}
