import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Sri Varshitha",
  lastName: "Pasala",
  name: "Pasala Sri Varshitha",
  role: "Associate Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "srivarshitha25@gmail.com",
  location: "Asia/Kolkata",
  languages: ["English", "Telugu"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      Updates on software engineering, AI, and backend development.
    </>
  ),
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/varshithapasala",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/varshitha-pasala-368913276/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description:
    "Portfolio of an Associate Software Engineer working across backend development, applied AI, RAG systems, and cloud automation.",
  headline: (
    <>
      {person.name}
    </>
  ),
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Featured Project</strong>
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Coming soon
        </Text>
      </Row>
    ),
    href: "/work",
  },
  subline: (
    <>
      Building reliable backend services, intelligent RAG applications,
      and cloud automation solutions using Python and Java.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in India`,

  tableOfContent: {
    display: true,
    subItems: false,
  },

  avatar: {
    display: false,
  },

  calendar: {
    display: false,
    link: "https://cal.com",
  },

  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I am an Associate Software Engineer and Computer Science graduate
        with experience in backend development, REST APIs, microservices,
        RAG systems, AI-powered workflows, data processing, and model
        evaluation. I enjoy building reliable software solutions that
        combine backend engineering with applied AI.
      </>
    ),
  },

  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "WML IT Solutions Private Limited",
        timeframe: "Feb 2026 – Present",
        role: "Associate Software Engineer",
        achievements: [
          <>
            Developed backend services, REST APIs, and microservice-based
            workflows for enterprise applications.
          </>,
          <>
            Integrated RAG and AI-powered capabilities using LangChain,
            LangGraph, and vector databases for context-aware information
            retrieval.
          </>,
          <>
            Contributed to API integrations, validation, error handling,
            testing, and backend feature enhancements.
          </>,
        ],
        images: [],
      },
      {
        company: "6th Element Inc.",
        timeframe: "Nov 2025 – Jan 2026",
        role: "AI Engineer Intern",
        achievements: [
          <>
            Researched and evaluated transformer-based Large Language
            Models for enterprise-focused applications.
          </>,
          <>
            Performed data preprocessing, model experimentation,
            evaluation, and performance benchmarking.
          </>,
          <>
            Applied prompt-engineering and model-optimization techniques
            to improve response quality and consistency.
          </>,
        ],
        images: [],
      },
      {
        company: "Fluentgrid Private Limited",
        timeframe: "Aug 2023 - Nov 2023",
        role: "Software Development Intern",
        achievements: [
          <>
            Developed and integrated RESTful APIs using Java and Spring Boot for a Student Management System.
          </>,
          <>
            Implemented backend services supporting student data management, record retrieval, and business workflows.
          </>,
          <>
            Collaborated on API development, testing, and integration to ensure reliable communication between system components.
          </>,
        ],
        images: [],
      },
    ],
  },

  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Vellore Institute of Technology, Chennai",
        description: (
          <>
            B.Tech in Computer Science and Engineering; CGPA: 8.58/10.0.
            Relevant coursework includes Data Structures and Algorithms,
            Database Management Systems, Machine Learning, Artificial
            Intelligence, Web Development, Data Analysis, and Operating
            Systems.
          </>
        ),
      },
    ],
  },

  technical: {
    display: true,
    title: "Technical Skills & Achievements",
    skills: [
      {
        title: "Programming Languages",
        description: (
          <>
            Python, Java, SQL, JavaScript, and HTML/CSS.
          </>
        ),
        tags: [
          { name: "Python", icon: "code" },
          { name: "Java", icon: "code" },
          { name: "SQL", icon: "database" },
        ],
        images: [],
      },
      {
        title: "AI & Machine Learning",
        description: (
          <>
            Pandas, NumPy, Scikit-Learn, PyTorch, TensorFlow, NLP,
            Large Language Models, Model Evaluation, Prompt Engineering,
            Retrieval-Augmented Generation, LangChain, LangGraph, and
            Vector Databases.
          </>
        ),
        tags: [
          { name: "Machine Learning", icon: "sparkle" },
          { name: "LLMs", icon: "sparkle" },
          { name: "RAG", icon: "database" },
        ],
        images: [],
      },
      {
        title: "Backend Development",
        description: (
          <>
            Django, Spring Boot, Flask, REST APIs, Microservices, and
            FastAPI with basic working knowledge.
          </>
        ),
        tags: [
          { name: "Django", icon: "server" },
          { name: "Spring Boot", icon: "server" },
          { name: "REST APIs", icon: "server" },
        ],
        images: [],
      },
      {
        title: "Cloud & Infrastructure",
        description: (
          <>
            AWS, Docker, Infrastructure Monitoring, Automated
            Remediation, application health monitoring, and incident
            handling workflows.
          </>
        ),
        tags: [
          { name: "AWS", icon: "cloud" },
          { name: "Docker", icon: "box" },
          { name: "Monitoring", icon: "chart" },
        ],
        images: [],
      },
      {
        title: "Databases & Tools",
        description: (
          <>
            PostgreSQL, MySQL, MongoDB, Git, GitHub, VS Code,
            Jupyter Notebook, and Power BI.
          </>
        ),
        tags: [
          { name: "PostgreSQL", icon: "database" },
          { name: "GitHub", icon: "github" },
          { name: "Power BI", icon: "chart" },
        ],
        images: [],
      },
      {
        title: "Achievements",
        description: (
          <>
            Published IEEE conference paper: Prediction of Knee
            Osteoarthritis Severity from X-Ray Images Using Ensemble
            Learning.
            <br />
            <br />
            Awardee of the Ericsson Empowering Scholarship Programme
            2022.
            <br />
            <br />
            Completed IBM SkillsBuild AI Fundamentals certification.
            <br />
            <br />
            Completed IamNeo Java Full Stack certification.
            <br />
            <br />
            Completed Oracle Application Development certification.
          </>
        ),
        tags: [
          { name: "IEEE", icon: "book" },
          { name: "Scholarship", icon: "sparkle" },
          { name: "Certifications", icon: "checkCircle" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "",
  title: "",
  description: "",
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Software engineering, backend, AI, and cloud projects by ${person.name}.`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "",
  title: "",
  description: "",
  images: [],
};

export {
  person,
  social,
  newsletter,
  home,
  about,
  blog,
  work,
  gallery,
};
