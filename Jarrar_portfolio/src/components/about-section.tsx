"use client";

import { motion } from 'framer-motion';
import { experience } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="about" className="container mx-auto px-4">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-headline font-bold text-center mb-2"
      >
        About Me
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-center text-accent text-glow mb-12"
      >
        My Journey in Code and AI
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-1"
        >
          <Card className="glassmorphism">
            <CardContent className="p-6">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden glow-border">
                <Image
                  src="/images/Jarrar.jpg"
                  alt="Muhammad Jarrar Haider"
                  fill
                  className="object-cover"
                  data-ai-hint="male portrait"
                />
              </div>
              <p className="mt-4 text-foreground/80 text-center md:text-left">
                A passionate Full-Stack Developer and AI enthusiast dedicated to building intelligent and beautiful digital experiences.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="md:col-span-2 relative mt-8 md:mt-0"
        >
          <div className="absolute left-2 md:left-4 top-0 bottom-0 w-0.5 bg-border/30" />
          {experience.map((item, index) => (
            <motion.div key={index} variants={itemVariants} className="mb-8 pl-8 md:pl-12 relative">
              <div className="absolute left-[0.1rem] md:left-1.5 top-1.5 w-4 h-4 rounded-full bg-accent glow-border" />
              <p className="text-sm text-accent mb-1">{item.date}</p>
              <h3 className="text-lg md:text-xl font-headline font-semibold mb-2">{item.title}</h3>
              <p className="font-semibold text-foreground/80 mb-2">{item.institution}</p>
              <p className="text-foreground/70">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
