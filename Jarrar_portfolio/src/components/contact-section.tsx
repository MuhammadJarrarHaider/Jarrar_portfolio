"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        toast({
          title: "Success!",
          description: "Your message has been sent.",
        });
        form.reset();
      } else {
        const responseData = await response.json();
        if (Object.hasOwn(responseData, 'errors')) {
            const errorMessages = responseData.errors.map((error: any) => error.message).join(", ");
            toast({
                title: "Error",
                description: errorMessages,
                variant: "destructive",
            });
        } else {
            toast({
                title: "Error",
                description: "Something went wrong. Please try again.",
                variant: "destructive",
            });
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  }


  return (
    <section id="contact" className="container mx-auto px-4">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-headline font-bold text-center mb-2"
      >
        Contact Me
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-center text-accent text-glow mb-12"
      >
        Let's work together.
      </motion.p>

      <div className="grid md:grid-cols-5 gap-12 max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-2 space-y-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-full">
              <Mail className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold font-headline">Email</h3>
              <a href="mailto:jarrarhaider26@gmail.com" className="text-sm text-foreground/80 hover:text-accent transition-colors">jarrarhaider26@gmail.com</a>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-full">
              <Phone className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold font-headline">Phone</h3>
              <p className="text-sm text-foreground/80">+92 316 4709282</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-full">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold font-headline">Location</h3>
              <p className="text-sm text-foreground/80">Chakwal, Pakistan</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-3 p-6 md:p-8 glassmorphism rounded-lg glow-border"
        >
          <form ref={formRef} action="https://formspree.io/f/xqadwznj" method="POST" onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your Name" required />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="_replyto" type="email" placeholder="your.email@example.com" required />
            </div>
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" placeholder="Regarding..." required />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" placeholder="Your message here..." required rows={5} />
            </div>
            <Button type="submit" size="lg" className="w-full text-base">Send Message</Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
