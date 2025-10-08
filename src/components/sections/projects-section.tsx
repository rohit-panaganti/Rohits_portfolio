import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: 'Social Distancing Detector',
    description: 'Designed and Developed for ensuring the Social Distancing protocol in public places and workplaces. It monitors whether people are keeping a safe distance from each other by analyzing real-time video streams from a camera.',
    tags: ['Python', 'OpenCV', 'YOLO', 'Deep Learning'],
  },
  {
    title: 'RBAC-based Food Ordering System',
    description: 'Developed a food ordering system with Role-Based Access Control (RBAC), allowing users to order food items while managing different user roles (admin, customer). The system features a dynamic menu, user authentication, and role-based access to features like order management and menu updates.',
    tags: ['React', 'Node.js', 'FastAPI', 'PostgreSQL', 'JWT', 'Docker', 'HTML', 'CSS'],
  },
  {
    title: 'Lung Cancer Detection Using CT Scans',
    description: 'Prepared 3D CT scan images and utilized 3D Convolutional Neural Networks (3D CNNs) to detect nodules suggestive of cancer. Achieved high sensitivity by using cross-validation and extensive tuning of model hyperparameters.',
    tags: ['Python', '3D CNNs', 'TensorFlow', 'Keras'],
  },
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

const ProjectCard = ({ title, description, tags }: { title: string, description: string, tags: string[] }) => (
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
