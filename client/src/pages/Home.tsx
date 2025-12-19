import { Navbar, Footer } from "@/components/ui/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useProjects } from "@/hooks/use-projects";
import { useClients } from "@/hooks/use-clients";
import { useCreateContact } from "@/hooks/use-contacts";
import { useCreateSubscriber } from "@/hooks/use-subscribers";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, insertSubscriberSchema, type InsertContact, type InsertSubscriber } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowRight, CheckCircle2, Star } from "lucide-react";

// --- HERO SECTION ---
function Hero() {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-background to-background"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
            Innovative Digital Solutions
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
            We Build <span className="text-gradient">Extraordinary</span><br />
            Digital Experiences
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Elevate your business with our cutting-edge development services. 
            We transform complex problems into elegant, scalable solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all">
              Start a Project <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base border-2">
              View Portfolio
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// --- PROJECTS SECTION ---
function Projects() {
  const { data: projects, isLoading } = useProjects();

  if (isLoading) return <div className="py-20 text-center"><Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" /></div>;

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover how we've helped leading companies achieve their digital goals through innovation and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.name}</h3>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                  {project.description}
                </p>
                <Button variant="link" className="p-0 h-auto text-primary font-semibold group-hover:translate-x-1 transition-transform">
                  Read Case Study <ArrowRight className="ml-1 w-3 h-3" />
                </Button>
              </div>
            </motion.div>
          ))}
          {(!projects || projects.length === 0) && (
            <div className="col-span-full text-center py-10 text-muted-foreground">
              No projects added yet. Check back soon!
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// --- CLIENTS SECTION ---
function Clients() {
  const { data: clients, isLoading } = useClients();

  if (isLoading) return null;

  return (
    <section id="clients" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We take pride in building lasting relationships with our partners. Here's what they have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clients?.map((client, idx) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-primary/20 hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 text-accent mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-muted-foreground italic mb-6">"{client.description}"</p>
                  <div className="flex items-center space-x-4">
                    <img 
                      src={client.imageUrl} 
                      alt={client.name} 
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/10"
                    />
                    <div>
                      <h4 className="font-bold text-sm">{client.name}</h4>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{client.designation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- CONTACT SECTION ---
function Contact() {
  const { toast } = useToast();
  const createContact = useCreateContact();
  const createSubscriber = useCreateSubscriber();

  const contactForm = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: { fullName: "", email: "", mobile: "", city: "" }
  });

  const subForm = useForm<InsertSubscriber>({
    resolver: zodResolver(insertSubscriberSchema),
    defaultValues: { email: "" }
  });

  const onContactSubmit = (data: InsertContact) => {
    createContact.mutate(data, {
      onSuccess: () => {
        toast({ title: "Message Sent!", description: "We'll be in touch shortly." });
        contactForm.reset();
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  const onSubSubmit = (data: InsertSubscriber) => {
    createSubscriber.mutate(data, {
      onSuccess: () => {
        toast({ title: "Subscribed!", description: "Thank you for joining our newsletter." });
        subForm.reset();
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-muted/30 -skew-x-12 transform origin-top translate-x-1/2 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <div className="mb-10">
              <span className="text-primary font-bold tracking-wide uppercase text-sm mb-2 block">Get in Touch</span>
              <h2 className="text-4xl font-bold mb-4">Let's Discuss Your Project</h2>
              <p className="text-muted-foreground">
                Ready to start your digital transformation? Fill out the form and our team will get back to you within 24 hours.
              </p>
            </div>

            <form onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-6 bg-card p-8 rounded-2xl border border-border/50 shadow-sm">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input {...contactForm.register("fullName")} placeholder="John Doe" className="h-12" />
                {contactForm.formState.errors.fullName && <p className="text-red-500 text-xs">{contactForm.formState.errors.fullName.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input {...contactForm.register("email")} placeholder="john@example.com" type="email" className="h-12" />
                  {contactForm.formState.errors.email && <p className="text-red-500 text-xs">{contactForm.formState.errors.email.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mobile Number</label>
                  <Input {...contactForm.register("mobile")} placeholder="+1 (555) 000-0000" className="h-12" />
                  {contactForm.formState.errors.mobile && <p className="text-red-500 text-xs">{contactForm.formState.errors.mobile.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">City</label>
                <Input {...contactForm.register("city")} placeholder="New York" className="h-12" />
                {contactForm.formState.errors.city && <p className="text-red-500 text-xs">{contactForm.formState.errors.city.message}</p>}
              </div>

              <Button 
                type="submit" 
                disabled={createContact.isPending} 
                className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20"
              >
                {createContact.isPending ? <Loader2 className="animate-spin w-5 h-5" /> : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Newsletter & Info */}
          <div className="flex flex-col justify-center space-y-12">
            <div className="bg-primary/5 rounded-3xl p-10 border border-primary/10">
              <h3 className="text-2xl font-bold mb-4">Subscribe to our Newsletter</h3>
              <p className="text-muted-foreground mb-6">
                Stay updated with the latest tech trends, company news, and industry insights delivered straight to your inbox.
              </p>
              
              <form onSubmit={subForm.handleSubmit(onSubSubmit)} className="flex gap-4">
                <div className="flex-1">
                  <Input 
                    {...subForm.register("email")} 
                    placeholder="Enter your email" 
                    className="h-12 bg-background"
                  />
                  {subForm.formState.errors.email && <p className="text-red-500 text-xs mt-1">{subForm.formState.errors.email.message}</p>}
                </div>
                <Button type="submit" disabled={createSubscriber.isPending} className="h-12 px-6">
                  {createSubscriber.isPending ? <Loader2 className="animate-spin w-4 h-4" /> : "Subscribe"}
                </Button>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-accent/10 rounded-xl text-accent">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Quality First</h4>
                  <p className="text-sm text-muted-foreground">Rigorous testing and premium code quality in every delivery.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">24/7 Support</h4>
                  <p className="text-sm text-muted-foreground">Our dedicated team is always available to assist you.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
