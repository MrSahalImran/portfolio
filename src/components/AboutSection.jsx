import { ClipboardList, Code, Rocket } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              From first idea to customer results
            </h3>

            <p className="text-gray-700 dark:text-gray-300">
              I'm a full stack product engineer. At CloudKeeper, I'm one of three
              founding members of the Azure team. I join customer calls, find
              where people struggle, write the specs, and build the product. I
              architected Azure Tuner, a platform with 43 automated engines that
              find savings in a customer's cloud, and an engine that works out
              what customers really saved and prepares their monthly invoices.
            </p>

            <p className="text-gray-700 dark:text-gray-300">
              I build with React, Node.js, Python, and Go, and add LLM features
              where they help. After launch, I stay with the customer: I join
              onboarding calls, explain results, fix problems, and help teams
              make the changes, across US, European, and Indian time zones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href="/Sahal_imran_resume.pdf"
                download="Sahal_Imran_resume.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <ClipboardList className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Plan</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Join customer calls, find the real problem, and write clear
                    specs for what to build.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Build</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Ship the whole product: web and mobile apps, APIs, data
                    pipelines, and cloud deployment.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Launch &amp; measure
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    Onboard customers, watch how it runs, and check the results
                    against live systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
