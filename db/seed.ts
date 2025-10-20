import { db } from "./index";
import { blogPosts, portfolioItems } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  const sampleBlogPosts = [
    {
      title: "The Future of Web Development in 2025",
      excerpt: "Exploring emerging trends and technologies shaping the web development landscape.",
      content: "As we move into 2025, web development continues to evolve at a rapid pace. From AI-powered development tools to advanced framework capabilities, the future looks bright for developers and businesses alike.",
      author: "Sarah Johnson",
      category: "Technology",
      imageUrl: null,
    },
    {
      title: "10 UI/UX Design Principles for Modern Websites",
      excerpt: "Essential design principles every designer should know to create exceptional user experiences.",
      content: "Great design is invisible. Learn the core principles that separate good designs from great ones, including accessibility, visual hierarchy, and user-centered thinking.",
      author: "Michael Chen",
      category: "Design",
      imageUrl: null,
    },
    {
      title: "How to Choose the Right Technology Stack",
      excerpt: "A comprehensive guide to selecting technologies that align with your business goals.",
      content: "Choosing the right technology stack is crucial for project success. This guide walks you through the key considerations and trade-offs when making these important decisions.",
      author: "Emily Rodriguez",
      category: "Development",
      imageUrl: null,
    },
    {
      title: "Mobile-First Design: Why It Matters",
      excerpt: "Understanding the importance of mobile-first approach in today's digital landscape.",
      content: "With mobile devices accounting for over 60% of web traffic, designing for mobile first is no longer optional. Learn how to create responsive experiences that delight users on any device.",
      author: "David Kim",
      category: "Mobile",
      imageUrl: null,
    },
    {
      title: "SEO Best Practices for 2025",
      excerpt: "Stay ahead of the curve with these proven SEO strategies and techniques.",
      content: "Search engine optimization is constantly evolving. Discover the latest best practices to improve your search rankings and drive organic traffic to your site.",
      author: "Lisa Anderson",
      category: "Marketing",
      imageUrl: null,
    },
    {
      title: "Building Scalable Web Applications",
      excerpt: "Strategies and patterns for creating applications that grow with your business.",
      content: "Scalability should be considered from day one. Learn architectural patterns and best practices that enable your application to handle growth without major rewrites.",
      author: "James Wilson",
      category: "Architecture",
      imageUrl: null,
    },
  ];

  const samplePortfolioItems = [
    {
      title: "Modern E-Commerce Platform",
      description: "A fully responsive e-commerce platform with advanced product filtering, secure checkout, and real-time inventory management.",
      category: "E-Commerce",
      imageUrl: null,
      projectUrl: "https://example.com",
    },
    {
      title: "Healthcare Management System",
      description: "HIPAA-compliant patient management system with appointment scheduling, medical records, and billing integration.",
      category: "Healthcare",
      imageUrl: null,
      projectUrl: "https://example.com",
    },
    {
      title: "SaaS Analytics Dashboard",
      description: "Real-time analytics dashboard with customizable widgets, data visualization, and automated reporting capabilities.",
      category: "SaaS",
      imageUrl: null,
      projectUrl: "https://example.com",
    },
    {
      title: "Restaurant Booking App",
      description: "Mobile-first reservation system with table management, waitlist features, and customer loyalty program integration.",
      category: "Hospitality",
      imageUrl: null,
      projectUrl: "https://example.com",
    },
    {
      title: "Corporate Website Redesign",
      description: "Complete redesign of corporate website with modern UI, improved performance, and enhanced user experience.",
      category: "Corporate",
      imageUrl: null,
      projectUrl: "https://example.com",
    },
    {
      title: "Educational Learning Platform",
      description: "Interactive learning platform with video courses, quizzes, progress tracking, and certificate generation.",
      category: "Education",
      imageUrl: null,
      projectUrl: "https://example.com",
    },
  ];

  await db.insert(blogPosts).values(sampleBlogPosts);
  console.log(`✓ Inserted ${sampleBlogPosts.length} blog posts`);

  await db.insert(portfolioItems).values(samplePortfolioItems);
  console.log(`✓ Inserted ${samplePortfolioItems.length} portfolio items`);

  console.log("Seeding complete!");
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
