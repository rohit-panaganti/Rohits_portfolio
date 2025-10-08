import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: 'Social Distancing Detector',
    description: 'A deep learning model to monitor and enforce social distancing in real-time video feeds using object detection.',
    tags: ['Python', 'OpenCV', 'YOLO', 'Deep Learning'],
  },
  {
    title: 'Face Mask Detection',
    description: 'Developed a system to detect whether a person is wearing a face mask, utilizing MobileNetV2 for high accuracy on lightweight devices.',
    tags: ['Python', 'OpenCV', 'MobileNetV2', 'TensorFlow'],
  },
  {
    title: 'Price Tracker with Alerts',
    description: 'An automated tool to track product prices on e-commerce sites and send email/SMS notifications on price drops.',
    tags: ['BeautifulSoup', 'Requests', 'Keepa API', 'Twilio'],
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
