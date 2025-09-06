"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from './ui/button';
import Link from 'next/link';

type Project = typeof projects[0];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="projects" className="container mx-auto px-4">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-headline font-bold text-center mb-2"
      >
        Recent Works
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-center text-accent text-glow mb-12"
      >
        A selection of my projects.
      </motion.p>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300 }}
            onClick={() => setSelectedProject(project)}
            className="cursor-pointer"
          >
            <Card className="glassmorphism glow-border h-full overflow-hidden">
              <div className="relative h-60 w-full">
                <Image src={project.image} alt={project.title} fill className="object-cover" data-ai-hint={project.dataAiHint} />
              </div>
              <CardContent className="p-6">
                <Badge variant="outline" className="mb-2 border-accent text-accent">{project.category}</Badge>
                <h3 className="text-xl md:text-2xl font-headline font-semibold mb-2">{project.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="glassmorphism max-w-2xl w-[90vw] md:w-full rounded-lg">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="relative h-48 md:h-60 w-full rounded-t-lg overflow-hidden mb-4">
                  <Image src={selectedProject.image} alt={selectedProject.title} fill className="object-cover" data-ai-hint={selectedProject.dataAiHint} />
                </div>
                <Badge variant="outline" className="border-accent text-accent w-fit">{selectedProject.category}</Badge>
                <DialogTitle className="text-2xl md:text-3xl font-headline">{selectedProject.title}</DialogTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {selectedProject.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
              </DialogHeader>
              <DialogDescription className="text-base text-foreground/80 mt-4 max-h-[40vh] overflow-y-auto">
                {selectedProject.description}
              </DialogDescription>
              <div className="mt-6 flex justify-end">
                <Button asChild>
                  <Link href={selectedProject.link} target="_blank">Visit Project on GitHub</Link>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
