"use client";

import { useEffect, useState } from 'react';
import ThreeBackground from './three-background';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { generateDynamicTagline } from '@/ai/flows/dynamic-tagline-generator';
import { motion } from 'framer-motion';

const name = "Muhammad Jarrar Haider";

export default function HeroSection() {
  const [tagline, setTagline] = useState("Full-Stack Web Developer | AI Enthusiast");
  
  useEffect(() => {
    async function fetchTagline() {
      try {
        const { tagline: newTagline } = await generateDynamicTagline({
          name: "Muhammad Jarrar Haider",
          specialties: "React, Next.js, TypeScript, Java, JavaScript, Firebase, AI",
        });
        setTagline(newTagline);
      } catch (error) {
        console.error("Failed to generate dynamic tagline:", error);
      }
    }
    fetchTagline();
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <ThreeBackground />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 flex flex-col items-center px-4"
      >
        <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/70 dark:from-white dark:to-neutral-400">
          {name}
        </h1>
        <p className="text-lg md:text-xl font-body text-accent-foreground dark:text-accent text-glow mb-8 max-w-2xl">
          {tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            size="lg" 
            onClick={scrollToProjects} 
            className="group bg-primary/90 hover:bg-primary text-primary-foreground transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40"
          >
            View Projects
            <ArrowRight className="inline-block ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            onClick={scrollToContact} 
            className="border-border/30 bg-background/20 hover:bg-accent/10 hover:border-accent/50 hover:text-accent transition-all duration-300 glow-border"
          >
            Contact Me
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
