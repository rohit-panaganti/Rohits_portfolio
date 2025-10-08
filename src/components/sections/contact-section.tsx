import { Button } from "@/components/ui/button";
import { Mail, Linkedin, MapPin } from "lucide-react";
import Link from "next/link";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl text-accent mb-12">
    {children}
  </h2>
);

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <SectionTitle>Get In Touch</SectionTitle>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg text-foreground/80 mb-8">
            I'm currently open to new opportunities. Feel free to reach out if you have a question or just want to connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-8">
            <Link href="mailto:rohitpanaganti123@gmail.com" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
              <Mail className="w-5 h-5"/> 
              <span>rohitpanaganti123@gmail.com</span>
            </Link>
            <Link href="https://www.linkedin.com/in/rohit-panaganti-0200a0244/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
              <Linkedin className="w-5 h-5"/>
              <span>LinkedIn</span>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-2 text-foreground/60">
            <MapPin className="w-5 h-5"/>
            <span>Hyderabad, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
