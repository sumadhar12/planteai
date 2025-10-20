import { Card } from "@/components/ui/card";
import { CheckCircle2, Users, Zap, Award } from "lucide-react";
import { FadeInUp, SlideInLeft, SlideInRight, StaggerContainer } from "./AnimatedSection";
import { motion } from "framer-motion";
import { staggerItem } from "./AnimatedSection";

export default function About() {
  const features = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced professionals dedicated to your success",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround without compromising quality",
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Track record of successful projects and satisfied clients",
    },
    {
      icon: CheckCircle2,
      title: "Quality Assurance",
      description: "Rigorous testing and attention to detail",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <SlideInLeft>
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="text-sm font-semibold text-primary">About Us</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight" data-testid="text-about-title">
              Crafting Digital Excellence Since 2015
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="text-about-description">
              We are a team of passionate designers, developers, and strategists committed 
              to delivering exceptional digital solutions. Our approach combines creativity 
              with technical expertise to build products that make a real impact.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              With over 8 years of experience and hundreds of successful projects, we've 
              helped businesses of all sizes achieve their digital goals and exceed expectations.
            </p>

            <StaggerContainer className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div key={index} variants={staggerItem} className="flex items-start gap-3" data-testid={`feature-${index}`}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </StaggerContainer>
          </SlideInLeft>

          <SlideInRight className="relative">
            <StaggerContainer className="grid grid-cols-2 gap-4">
              <motion.div variants={staggerItem}>
                <Card className="p-8 hover-elevate active-elevate-2 transition-all" data-testid="card-stat-1">
                  <div className="text-4xl font-bold text-primary mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </Card>
              </motion.div>
              <motion.div variants={staggerItem} className="mt-8">
                <Card className="p-8 hover-elevate active-elevate-2 transition-all" data-testid="card-stat-2">
                  <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </Card>
              </motion.div>
              <motion.div variants={staggerItem} className="-mt-4">
                <Card className="p-8 hover-elevate active-elevate-2 transition-all" data-testid="card-stat-3">
                  <div className="text-4xl font-bold text-primary mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Team Members</div>
                </Card>
              </motion.div>
              <motion.div variants={staggerItem} className="mt-4">
                <Card className="p-8 hover-elevate active-elevate-2 transition-all" data-testid="card-stat-4">
                  <div className="text-4xl font-bold text-primary mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Countries Served</div>
                </Card>
              </motion.div>
            </StaggerContainer>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
