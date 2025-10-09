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
        <SectionTitle>Summary</SectionTitle>
        <div className="max-w-4xl mx-auto bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div>
              <p className="text-foreground/80 text-lg">
                AI and ML Software Engineer with expertise in agentic AI systems, LLM integration, and RAG pipelines. Skilled in designing scalable agent architectures, deploying AI solutions on Azure cloud, and building multi-agent systems (CrewAI, LangChain, LangGraph). Experienced in LLM orchestration, prompt engineering, NLP, and reinforcement learning. Strong foundation in cloud-native deployment (Docker, Kubernetes), vector database search, and ethical AI governance. Passionate about agent lifecycle management, responsible AI, and building enterprise-scale intelligent platforms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
