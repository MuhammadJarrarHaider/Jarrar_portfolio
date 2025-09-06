"use client";

import { motion } from 'framer-motion';
import { services } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

export default function ServicesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="services" className="bg-background/50">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-headline font-bold text-center mb-2"
        >
          Services I Offer
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-accent text-glow mb-12"
        >
          Blending innovation with aesthetics.
        </motion.p>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300 } }}
            >
              <Card className="glassmorphism glow-border h-full text-center">
                <CardContent className="p-6 md:p-8">
                  <div className="inline-block p-4 bg-primary/20 rounded-full mb-4">
                    <service.icon className="w-8 h-8 md:w-10 md:h-10 text-accent" />
                  </div>
                  <h3 className="text-lg md:text-xl font-headline font-semibold mb-2">{service.title}</h3>
                  <p className="text-foreground/70">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
