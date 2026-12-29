import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";

const workExperience = [
  {
    id: 1,
    company: "CloudKeeper",
    position: "DevOps Product Engineer",
    duration: "Jul 2026 – Present",
    location: "Noida, India",
    description:
      "One of three founding members of the Azure team. I take the product from customer calls and specs to launch, onboarding, and results.",
    achievements: [
      "Planning: join customer calls, find where customers struggle, and write the specs for new features",
      "Platform: architected Azure Tuner, an optimization platform with 43 automated engines, and moved Python engines to Go for 15–20× faster scans",
      "Invoicing: built a Python engine that checks which recommendations customers carried out, prices the real saving from billing data in Snowflake, and creates the lines for monthly invoices, across 18 Azure resource types",
      "Onboarding: built a React and Node.js app that sets up access, storage, and billing exports for new customers, and tells them what to fix when a step fails",
      "User experience: redesigned the results page as a working React demo that makes 2,295 recommendations easy to scan",
      "Customer reach: pitch the platform, join onboarding calls, explain results, and help customers make the changes, across US, European, and Indian time zones",
      "Trust: audited 5,000+ recommendations against live systems and fixed the root causes of errors",
      "Results: identified $2.7M+ a year in savings",
    ],
    isRecent: true,
    ongoing: true,
  },

  {
    id: 7,
    company: "CloudKeeper",
    position: "DevOps (CRE) Engineer",
    duration: "Jan 2026 – Jul 2026",
    location: "Noida, India",
    description:
      "Built CloudPulse, a platform that groups live cloud alerts into incidents and uses LLMs to find the root cause.",
    achievements: [
      "Designed the multi-tenant backend in Go, PostgreSQL, and Redis, with pgvector search over similar past incidents",
      "Built event-driven pipelines that take in AWS and GCP alerts, with background workers and structured logging",
      "Deployed the services with Docker and AWS ECS",
    ],
    isRecent: false,
  },

  {
    id: 2,
    company: "InstaDigii",
    position: "React Native Developer",
    duration: "Sep 2025 – Jan 2026",
    location: "Remote (Norway-based)",
    description:
      "Built and delivered a restaurant ordering app, and redesigned client websites.",
    achievements: [
      "Built the ordering app in React Native (Expo Router, Zustand), and a React dashboard where staff manage orders and menus",
      "Built the REST APIs in Node.js, Express, and MongoDB, with JWT sign-in, email OTP verification, and password reset",
      "Redesigned and rebuilt two production websites with responsive interfaces",
    ],
    isRecent: false,
  },
  {
    id: 3,
    company: "Naman Digital Pvt. Ltd.",
    position: "Cloud and Web Development Intern",
    duration: "Jul 2025 – Nov 2025",
    location: "Remote",
    description: "Built and deployed full stack web apps.",
    achievements: [
      "Built a Node.js e-commerce app with payment integration and an admin dashboard",
      "Built a blog platform on Cloudflare Workers",
      "Deployed Docker apps on AWS EC2 with automated CI/CD pipelines",
    ],
    isRecent: false,
  },
  {
    id: 6,
    company: "FIL Industries Pvt. Ltd.",
    position: "Business Analytics Intern",
    duration: "May 2023 – Jul 2023",
    location: "On-Premise",
    description: "Focused on IT data management and process improvement.",
    achievements: [
      "Digitized enterprise records from hardcopy into structured formats, improving data accessibility",
      "Performed data cleaning and validation to raise record accuracy",
    ],
    isRecent: false,
  },
];

const WorkExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Work <span className="text-primary">Experience</span>
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          Where I've worked, what I built, and what changed because of it.
        </p>

        <div className="space-y-8">
          {workExperience.map((job, index) => (
            <div
              key={job.id}
              className="relative bg-card p-6 md:p-8 rounded-lg shadow-xs card-hover gradient-border"
            >
              {/* Timeline line for visual connection */}
              {index !== workExperience.length - 1 && (
                <div className="absolute left-4 md:left-8 top-full w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent" />
              )}

              {/* Recent badge */}
              {job.isRecent && (
                <div className="absolute top-4 right-4 md:top-6 md:right-6">
                  <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                    Recent
                  </span>
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Company icon */}
                <div className="flex-shrink-0">
                  <div className="p-3 rounded-full bg-primary/10 w-fit">
                    <Briefcase className="h-6 w-6 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4 text-left">
                  {/* Header */}
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-semibold">
                      {job.position}
                    </h3>
                    <h4 className="text-lg text-primary font-medium">
                      {job.company}
                    </h4>

                    {/* Duration and location */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{job.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {job.description}
                  </p>

                  {/* Live "currently working" indicator (ongoing roles) + achievements */}
                  <div className="space-y-2">
                    {job.ongoing && (
                      <div className="flex items-center gap-2 text-sm mb-1">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="font-medium text-green-600">
                          Current role
                        </span>
                      </div>
                    )}
                    <p className="font-medium text-sm uppercase tracking-wide text-primary">
                      Key Achievements
                    </p>
                    <ul className="space-y-2">
                      {job.achievements.map((achievement, achievementIndex) => (
                        <li
                          key={achievementIndex}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Interested in working together or learning more about my experience?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="cosmic-button">
              Get In Touch
            </a>
            <a
              href="/Sahal_imran_resume.pdf"
              download="Sahal_Imran_resume.pdf"
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <span>Download Resume</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperienceSection;
