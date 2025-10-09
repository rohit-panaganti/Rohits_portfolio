import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: 'Programming Languages/Skills',
    skills: ['Python', 'JAVA', 'SQL', 'PGSQL', 'HTML', 'CSS', 'OOPS', 'DBMS', 'RDBMS', 'Web Scraping', 'Data structures', 'Algorithms', 'Data Warehousing'],
  },
  {
    title: 'Data Analysis/Visualization',
    skills: ['PowerBI', 'Tableau software', 'Matplotlib', 'matlab', 'Pandas', 'NumPy', 'Hadoop'],
  },
  {
    title: 'Deep Learning/Machine Learning Frameworks',
    skills: ['AI Agents(CrewAI, LangGraph, Langchain, phidata)', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'CNN', 'Reinforcement Learning', 'RNN', 'LSTM Architectures', 'LLM Fine-tuning', 'RAG', 'Generative AI', 'NLP', 'Autonomous Multi-Agent Orchestration', 'Vector DBs (LanceDB, Pinecone)', 'Docker', 'Kubernetes', 'OCR', 'Object Detection', 'Image Processing Attention Model', 'Data Pipelines', 'Machine Learning', 'Prompt Engineering', 'Data Cleaning', 'Data Ingestion', 'Model Training'],
  },
  {
    title: 'Others',
    skills: ['Microsoft Office', 'Visual studios', 'Jupyter Notebook', 'Agile methodologies'],
  }
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

const SkillCategory = ({ title, skills }: { title: string, skills: string[] }) => (
  <div className="mb-8">
    <h3 className="text-xl font-semibold text-foreground/80 mb-4">{title}</h3>
    <div className="flex flex-wrap justify-center gap-3">
      {skills.map((skill, index) => (
        <Badge
          key={index}
          style={{ animationDelay: `${index * 100}ms` }}
          className="px-4 py-2 text-sm font-medium border-accent/30 bg-accent/10 text-accent transition-all hover:bg-accent/20 hover:scale-105 transform hover:-translate-y-1 animate-sparkle-glow"
        >
          {skill}
        </Badge>
      ))}
    </div>
  </div>
);

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle>Technical Skills</SectionTitle>
        <div className="max-w-6xl mx-auto bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-8 shadow-2xl">
          {skillCategories.map((category) => (
            <SkillCategory key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}