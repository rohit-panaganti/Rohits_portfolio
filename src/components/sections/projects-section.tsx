import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: 'Retrieval-Augmented Generation (RAG) SDK with CrewAI',
    description: 'Designed and implemented a modular RAG pipeline as a reusable SDK for developers to integrate document ingestion, retrieval, and semantic search directly into their agentic workflows. Supports document ingestion and retrieval both via: FastAPI endpoints for service-based integration and Python SDK methods for direct use in pipelines and agentic workflows.',
    tags: ['Python', 'FastAPI', 'SDK', 'CrewAI', 'RAG'],
  },
  {
    title: 'Agentic AI Mall Navigator Crew',
    description: 'Engineered an AI-driven mall navigation agent leveraging CrewAI multi-agent orchestration, integrating EasyOCR for text + bounding box extraction from mall maps. Developed modular CrewAI tools (OCR, graph builder, pathfinder) with JSON-based outputs, enabling scalable multi-agent workflow and natural language navigation guidance.',
    tags: ['CrewAI', 'EasyOCR', 'JSON', 'AI Agent', 'Orchestration'],
  },
  {
    title: 'Detection of COVID-19 using Chest X-Rays with Machine Learning',
    description: 'Developed an end-to-end machine learning pipeline to detect COVID-19 infections from chest X-ray images using Convolutional Neural Networks (CNNs). Preprocessed and augmented a dataset of over 10,000 chest X-ray images to increase variation and prevent overfitting. Trained a CNN model to achieve an accuracy of 92% on the test set.',
    tags: ['Python', 'CNN', 'TensorFlow', 'Keras', 'Machine Learning'],
  },
  {
    title: 'COVID-19 Data Analysis and Visualization',
    description: 'Conducted exploratory data analysis (EDA) using Python libraries like Pandas and NumPy to identify patterns, outliers, and correlations within the dataset. Created interactive visualizations using Matplotlib to identify patterns, outliers, and correlations, showcasing strong data analysis and statistical modeling skills.',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Data Analysis'],
  },
  {
    title: 'Accessing Phone in Emergency using Android Studio',
    description: 'Developed an Android application that enables remote access to a user\'s phone data and location tracking in emergency situations. The app allows authorized contacts to retrieve critical information like contacts, location coordinates, and other data by sending a predefined SMS command. Implemented robust user authentication.',
    tags: ['Android Studio', 'Java', 'XML', 'SMS', 'Authentication'],
  },
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

const ProjectCard = ({ title, description, tags }: { title: string, description:string, tags: string[] }) => (
  <div className="bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl p-6 shadow-lg h-full flex flex-col transition-all duration-300 hover:border-accent/50 hover:shadow-accent/20 hover:shadow-2xl hover:-translate-y-2">
    <h3 className="text-xl font-semibold mb-3 text-foreground">{title}</h3>
    <p className="text-foreground/70 mb-4 flex-grow">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge key={tag} variant="secondary" className="bg-primary/80 text-primary-foreground">
          {tag}
        </Badge>
      ))}
    </div>
  </div>
);

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <SectionTitle>My Projects</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
