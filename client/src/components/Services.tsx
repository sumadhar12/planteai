import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Palette, Smartphone, Search, ShoppingCart, BarChart3 } from "lucide-react";
import { FadeInUp, StaggerContainer } from "./AnimatedSection";
import { motion } from "framer-motion";
import { staggerItem } from "./AnimatedSection";

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies for optimal performance and scalability.",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces designed with user experience at the forefront to maximize engagement.",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that deliver seamless experiences on any device.",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Strategic SEO services to improve your search rankings and drive organic traffic to your site.",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce",
      description: "Complete e-commerce solutions with secure payment processing and inventory management.",
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
    },
    {
      icon: BarChart3,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies to grow your brand and reach your target audience effectively.",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-semibold text-primary">Our Services</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight" data-testid="text-services-title">
            Comprehensive Digital Solutions
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-services-description">
            We offer a full range of services to help your business thrive in the digital landscape.
            From design to development and marketing, we've got you covered.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div key={index} variants={staggerItem}>
              <Card
              className="hover-elevate active-elevate-2 transition-all group cursor-pointer"
              data-testid={`card-service-${index}`}
            >
              <CardHeader className="space-y-4">
                <div className={`w-12 h-12 rounded-lg ${service.bgColor} flex items-center justify-center`}>
                  <service.icon className={`w-6 h-6 ${service.color}`} />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
