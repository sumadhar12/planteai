import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, DollarSign, Clock, ArrowRight } from "lucide-react";

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      title: "E-Commerce Platform Redesign",
      client: "RetailCo Inc.",
      category: "E-Commerce",
      description: "Complete redesign and development of a modern e-commerce platform resulting in significant business growth.",
      metrics: [
        { label: "Sales Increase", value: "145%", icon: TrendingUp },
        { label: "User Growth", value: "230%", icon: Users },
        { label: "Revenue Growth", value: "$2.5M", icon: DollarSign },
        { label: "Project Duration", value: "6 months", icon: Clock },
      ],
      challenge: "RetailCo needed to modernize their outdated e-commerce platform to compete in the digital marketplace.",
      solution: "We implemented a complete redesign with modern UX principles, mobile-first approach, and integrated payment systems.",
      results: "The new platform led to a 145% increase in sales within the first quarter and improved customer satisfaction scores by 85%.",
      tags: ["UI/UX Design", "Web Development", "E-Commerce"],
    },
    {
      id: 2,
      title: "Mobile App for Healthcare",
      client: "HealthTech Solutions",
      category: "Healthcare",
      description: "Development of a patient management mobile application that streamlined healthcare delivery.",
      metrics: [
        { label: "User Adoption", value: "50K+", icon: Users },
        { label: "Time Saved", value: "40%", icon: Clock },
        { label: "Satisfaction", value: "4.8/5", icon: TrendingUp },
        { label: "ROI", value: "320%", icon: DollarSign },
      ],
      challenge: "Healthcare providers needed a secure, HIPAA-compliant mobile solution for patient management.",
      solution: "We developed a cross-platform mobile app with robust security features and intuitive design for both patients and providers.",
      results: "The app was adopted by 50,000+ users within 6 months and reduced administrative time by 40%.",
      tags: ["Mobile Development", "Healthcare", "Security"],
    },
    {
      id: 3,
      title: "SaaS Platform Development",
      client: "TechStart Inc.",
      category: "SaaS",
      description: "Built a scalable SaaS platform from the ground up with subscription management and analytics.",
      metrics: [
        { label: "Active Users", value: "10K+", icon: Users },
        { label: "MRR Growth", value: "$100K", icon: DollarSign },
        { label: "Uptime", value: "99.9%", icon: TrendingUp },
        { label: "Launch Time", value: "4 months", icon: Clock },
      ],
      challenge: "A startup needed to quickly launch a competitive SaaS product with enterprise-grade features.",
      solution: "We built a modern, scalable platform with subscription billing, analytics dashboard, and API integrations.",
      results: "Successfully launched in 4 months, achieving 10,000 active users and $100K MRR within the first year.",
      tags: ["SaaS", "Web Development", "API Development"],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="text-sm font-semibold text-primary">Success Stories</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight" data-testid="text-case-studies-title">
              Case Studies
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-case-studies-description">
              Real results from real clients. See how we've helped businesses achieve their goals.
            </p>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <Card
                key={study.id}
                className="overflow-hidden hover-elevate active-elevate-2 transition-all"
                data-testid={`case-study-${study.id}`}
              >
                <div className="grid lg:grid-cols-3 gap-8 p-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <Badge variant="secondary">{study.category}</Badge>
                        <span className="text-sm text-muted-foreground">{study.client}</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                        {study.title}
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        {study.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Challenge</h3>
                        <p className="text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Solution</h3>
                        <p className="text-muted-foreground">{study.solution}</p>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Results</h3>
                        <p className="text-muted-foreground">{study.results}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground mb-4">Key Metrics</h3>
                    {study.metrics.map((metric, metricIndex) => (
                      <Card key={metricIndex} className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <metric.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-2xl font-bold text-foreground mb-1">
                              {metric.value}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {metric.label}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                    
                    <Button className="w-full mt-6 group" data-testid={`button-view-case-study-${study.id}`}>
                      View Full Case Study
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
