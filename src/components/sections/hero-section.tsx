import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="container mx-auto px-4 z-10 flex flex-col items-center">
        
        <div className="profile-image-container">
          <div className="profile-image-wrapper">
            <Image
              src="/_next/image?url=%2F%2Fimages.ctfassets.net%2Fp2754ciy9v9c%2F3L03p5P88lW9M4Z2v2C44B%2F807f74812f275e64bd1137a2472d0752%2F62c3e1b73280175b08595995e86561f7f98a2e1d71626f21a5b822e03a0a4c51.png&w=256&q=75"
              alt="Panaganti Rohit"
              width={224}
              height={224}
              className="profile-image"
              priority
              data-ai-hint="profile man"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-accent mb-4 animate-fade-in-down">
          Panaganti Rohit
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 font-medium mb-8">
          Computer Science Graduate | Software Developer
        </p>
        <p className="max-w-2xl mx-auto text-foreground/60 mb-12">
          Passionate about building innovative solutions and leveraging technology to solve real-world problems.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:text-accent transition-all hover:scale-105">
            <a href="mailto:rohitpanaganti123@gmail.com">
              <Mail className="mr-2 h-4 w-4" />
              Email Me
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:text-accent transition-all hover:scale-105">
            <a href="https://www.linkedin.com/in/rohit-panaganti-0200a0244/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:text-accent transition-all hover:scale-105">
            <a href="https://github.com/rohit-panaganti" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
