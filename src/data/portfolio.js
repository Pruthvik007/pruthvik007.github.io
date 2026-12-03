import avatarImg from "@/Assets/Images/avatar.webp";
import { Resume } from "@/Assets/assets";
import { project1Image, project2Image } from "@/Assets/assets";
import {
  certificate1,
  certificate2,
  certificate3,
  certificate4,
  certificate5,
  certificate6,
} from "@/Assets/assets";

// =============================================================================
// PORTFOLIO CONFIGURATION
// =============================================================================
// Edit this single file to customize the entire portfolio.
// All sections pull their content from here.
// =============================================================================

// -----------------------------------------------------------------------------
// Personal Info & Socials
// -----------------------------------------------------------------------------
export const personalInfo = {
  name: "Sai Pruthvik",
  initials: "SP",
  avatar: avatarImg,
  resume: Resume,
  greeting: "Hello, I am",
  title: "A Backend Engineer",
  subtitle:
    "Backend engineer (SDE-2) at SkilloVilla. I own backend architecture and platform work across multiple microservices, from design to production.",
  email: "saipruthvik460@gmail.com",
};

export const socials = [
  { platform: "email", url: "mailto:saipruthvik460@gmail.com", label: "saipruthvik460@gmail.com" },
  { platform: "github", url: "https://github.com/Pruthvik007", label: "Pruthvik007" },
  { platform: "linkedin", url: "https://www.linkedin.com/in/saipruthvik/", label: "Sai Pruthvik" },
];

// -----------------------------------------------------------------------------
// Navigation Links (anchor IDs must match section IDs in App.jsx)
// -----------------------------------------------------------------------------
export const navLinks = [
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Certifications", href: "certifications" },
  { label: "Contact", href: "contact" },
];

// -----------------------------------------------------------------------------
// About Section
// -----------------------------------------------------------------------------
export const about = {
  heading: "About Me",
  description: "A passionate developer who loves building things for the web.",

  experiences: [
    {
      role: "SDE-2",
      company: "SkilloVilla",
      period: "Jun 2026 - Present",
      description:
        "Led a company-wide CRM migration end to end: architecture, two-way sync, data migration and a zero-downtime cutover with a rehearsed rollback. Leading the redesign of the product catalog architecture. Designed and built the database migration platform on Liquibase, where every PostgreSQL and MongoDB schema change is versioned, validated and deployed through CI. Designed and built automated API documentation generated and published on every build. Built an event-driven integration layer to n8n workflows with retries for failed events, data pipelines into Snowflake, and CI/CD for shared libraries.",
    },
    {
      role: "SDE-1",
      company: "SkilloVilla",
      period: "Oct 2024 - Jun 2026",
      description:
        "Built the live class platform: scheduling, registration, attendance, reminders and recordings, with recording backup automated on AWS S3, Lambda and Step Functions. Built a unified Notification API (WhatsApp, Email, SMS) across multiple messaging platforms with automatic failover, and a reminders service with runtime-configurable schedules. Integrated Easebuzz and Juspay payment gateways. Built evaluation features and automated grading for coding and SQL exercises. Set up ETL and Reverse ETL pipelines with Hevo and Snowflake, and a Hasura-based GraphQL layer.",
    },
    // Add more experiences here:
    // {
    //   role: "Junior Developer",
    //   company: "Previous Company",
    //   period: "2021 - 2023",
    //   description: "...",
    // },
  ],

  education: [
    {
      degree: "Bachelor of Technology",
      school: "Malla Reddy Institute of Technology",
      period: "2018 - 2022",
      description: "",
    },
    // Add more education here:
    // {
    //   degree: "High School",
    //   school: "Your School",
    //   period: "2017 - 2019",
    //   description: "...",
    // },
  ],
};

// -----------------------------------------------------------------------------
// Skills Section
// -----------------------------------------------------------------------------
export const skills = {
  heading: "Skills & Technologies",
  description: "Technologies I work with on a daily basis.",

  categories: [
    {
      title: "Languages",
      skills: ["Java", "JavaScript", "TypeScript"],
    },
    {
      title: "Frameworks",
      skills: ["Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "React", "GraphQL"],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Snowflake"],
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS S3", "AWS Lambda", "AWS Step Functions", "AWS AppFlow", "AWS SES", "AWS CloudFormation", "GCP", "Docker"],
    },
    {
      title: "Tools",
      skills: ["Liquibase", "Gradle", "Jenkins", "Bitbucket Pipelines", "Consul", "Hevo", "n8n", "Pipedream", "Hasura", "Datadog", "JUnit", "Mockito"],
    },
  ],
};

// -----------------------------------------------------------------------------
// Projects Section
// -----------------------------------------------------------------------------
export const projects = {
  heading: "Featured Projects",
  description: "Some of the projects I have built.",

  items: [
    {
      title: "MediaBox",
      description:
        "Movie and TV browser with trailers and recommendations, debounced search with infinite scroll, genre and studio filters, a watchlist and light/dark themes, with requests cached through React Query. Scores 100 on every Lighthouse category.",
      image: project1Image,
      url: "https://github.com/Pruthvik007/mediabox",
      live: "https://mediabox.saipruthvik.in",
      tags: ["React", "TypeScript", "Tailwind CSS", "React Query"],
    },
    {
      title: "Employee Manager",
      description:
        "A full-stack MERN application for managing employee records within an organization. Features include CRUD operations, role-based views, and a clean admin dashboard.",
      image: project2Image,
      url: "https://github.com/Pruthvik007/MERN-APP",
      tags: ["MongoDB", "Express", "React", "Node.js"],
    },
    {
      title: "Ecommerce Backend",
      description:
        "Store backend with three roles: admins onboard staff, employees manage the product catalog, and customers search products, fill a cart, and place or cancel orders.",
      image: null,
      url: "https://github.com/Pruthvik007/SampleEcommerceApplication",
      tags: ["Java", "Spring Boot", "Spring Security", "JUnit"],
    },
    // Add more projects here:
    // {
    //   title: "Project Name",
    //   description: "Project description...",
    //   image: importedImage,       // import at the top of this file
    //   url: "https://github.com/...",
    //   tags: ["Tag1", "Tag2"],
    // },
  ],
};

// -----------------------------------------------------------------------------
// Certifications Section
// -----------------------------------------------------------------------------
export const certifications = {
  heading: "Certifications",
  description: "Professional certifications and courses I have completed.",

  items: [
    {
      title: "Advanced React",
      image: certificate6,
      url: "https://coursera.org/share/6983f06728f38b983398d6be9623a563",
    },
    {
      title: "React Basics",
      image: certificate5,
      url: "https://coursera.org/share/9b5d61145d0b5953dec2596f0d79d004",
    },
    {
      title: "Version Control",
      image: certificate4,
      url: "https://coursera.org/share/c2e91798bd5bcdcff7e53fbf06952901",
    },
    {
      title: "Programming With JavaScript",
      image: certificate3,
      url: "https://coursera.org/share/e31a456fd18313a76ce72dc651f3d24b",
    },
    {
      title: "HTML and CSS In Depth",
      image: certificate2,
      url: "https://coursera.org/share/38c16912f7f9c7e30d8d50ca3577bc58",
    },
    {
      title: "Introduction to Frontend Development",
      image: certificate1,
      url: "https://coursera.org/share/4ae2183221b69361a350e64f36a9ced8",
    },
    // Add more certifications here:
    // {
    //   title: "Certification Name",
    //   image: importedImage,       // import at the top of this file
    //   url: "https://...",
    // },
  ],
};

// -----------------------------------------------------------------------------
// Contact Section
// -----------------------------------------------------------------------------
export const contact = {
  heading: "Get In Touch",
  description: "Have a question or want to work together? Feel free to reach out.",

  // Set VITE_FORMSPREE_URL in your .env file (local) or GitHub repository secrets (deploy).
  // Leave unset to show the form in disabled mode.
  formAction: import.meta.env.VITE_FORMSPREE_URL || "",
};

// -----------------------------------------------------------------------------
// Footer
// -----------------------------------------------------------------------------
export const footer = {
  name: "Sai Pruthvik",
};

// -----------------------------------------------------------------------------
// SEO / Meta (used in index.html — update there manually)
// -----------------------------------------------------------------------------
// <title>Sai Pruthvik | Portfolio</title>
// <meta name="description" content="..." />
// <meta property="og:title" content="..." />
// <meta property="og:description" content="..." />
