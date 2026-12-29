import {
  Activity,
  FlaskConical,
  Github,
  HardDrive,
  PiggyBank,
  Receipt,
  UserPlus,
} from "lucide-react";

const products = [
  {
    id: 1,
    icon: PiggyBank,
    title: "Azure Tuner",
    problem: "Companies pay for cloud resources they don't need.",
    description:
      "43 automated engines scan a customer's Azure account and find unused, oversized, and outdated resources. I architected the platform and moved Python engines to Go for 15–20× faster scans.",
    result: "$2.7M+ a year in savings identified",
    tags: ["Go", "Python", "Azure", "Kubernetes"],
  },
  {
    id: 2,
    icon: Receipt,
    title: "Change Detection & Invoicing Engine",
    problem: "Finding a saving isn't the same as proving it happened.",
    description:
      "Checks live Azure to see which recommendations customers carried out, prices the real saving from billing data, and creates the lines for monthly customer invoices.",
    result: "Covers 18 Azure resource types",
    tags: ["Python", "Snowflake", "SQL", "Azure"],
  },
  {
    id: 3,
    icon: UserPlus,
    title: "Customer Onboarding App",
    problem: "Setting up a new customer takes many steps, and any can fail.",
    description:
      "Customers sign in with Microsoft, and the app sets up access roles, storage, and billing exports for them.",
    result: "Shows live progress and what to fix when a step fails",
    tags: ["React", "Node.js", "OAuth 2.0", "Azure"],
  },
  {
    id: 4,
    icon: Activity,
    title: "CloudPulse",
    problem: "One outage can set off many alerts at the same time.",
    description:
      "Takes in live AWS and GCP alerts, groups related ones into incidents, and uses LLMs and a search over similar past incidents to find the root cause.",
    result: "Multi-tenant backend, deployed on AWS ECS",
    tags: ["Go", "PostgreSQL", "pgvector", "Redis", "LLMs"],
  },
  {
    id: 5,
    icon: FlaskConical,
    title: "Pharma R&D Platform",
    problem: "When AI agents do the work, a person must approve it.",
    description:
      "Backend services with human approval steps and an audit trail, tested so that crashes or repeated requests can't approve the same step twice. In development.",
    result: "2,900+ automated tests",
    tags: ["Python", "Django", "PostgreSQL", "RabbitMQ", "Celery"],
  },
  {
    id: 6,
    icon: HardDrive,
    title: "Storage Insights",
    problem: "Teams can't see what is filling up their storage.",
    description:
      "An Azure-hosted dashboard that ranks storage use, so teams can find what takes up the most space.",
    result: "From the whole account down to a single file",
    tags: ["Python", "Azure"],
  },
];

const personalProjects = [
  {
    id: 1,
    title: "Leet Lab",
    description: "Coding practice platform that runs code with Judge0.",
    githubUrl: "https://github.com/MrSahalImran/leetLab",
  },
  {
    id: 2,
    title: "E-commerce Platform",
    description: "Online shop with user accounts and payments.",
    githubUrl: "https://github.com/MrSahalImran/ecom-shop",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          What I&apos;ve <span className="text-primary">Built</span>
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          The problem, what I built, and the result. This code is private, but
          I&apos;m happy to walk you through it on a call.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className="bg-card p-6 rounded-lg shadow-xs card-hover gradient-border text-left flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{product.title}</h3>
                </div>

                <p className="font-medium mb-2">{product.problem}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>
                <p className="text-primary font-semibold mb-4">
                  {product.result}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <h3 className="text-2xl font-semibold mt-16 mb-6 text-center">
          Personal projects
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personalProjects.map((project) => (
            <a
              key={project.id}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card p-5 rounded-lg shadow-xs card-hover text-left flex items-start gap-4"
            >
              <Github size={20} className="mt-1 shrink-0 text-primary" />
              <span>
                <span className="block font-semibold">{project.title}</span>
                <span className="block text-sm text-gray-600 dark:text-gray-400">
                  {project.description}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
