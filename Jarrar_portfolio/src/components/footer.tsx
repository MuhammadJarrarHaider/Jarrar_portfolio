import Link from 'next/link';
import { Github, Linkedin, Facebook, Instagram } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/MuhammadJarrarHaider' },
  { icon: Linkedin, href: 'https://www.linkedin.com/feed/' },
  { icon: Facebook, href: 'https://www.facebook.com/m.jarrar.37?mibextid=ZbWKwL' },
  { icon: Instagram, href: 'https://www.instagram.com/jarrar_haider_512?igsh=MTVqZXU2c243emM5bQ==' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border/20 py-8 overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent animate-glow-line" />
      <div className="container mx-auto px-4 text-center text-foreground/60">
        <div className="flex justify-center space-x-6 mb-4">
          {socialLinks.map((social, index) => (
            <Link key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              <social.icon className="h-6 w-6" />
            </Link>
          ))}
        </div>
        <p>&copy; {new Date().getFullYear()} Muhammad Jarrar Haider. All rights reserved.</p>
      </div>
    </footer>
  );
}
