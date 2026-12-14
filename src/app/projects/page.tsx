import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectsGallery } from "@/components/sections/ProjectsGallery";
import { ContactSection } from "@/components/sections/ContactSection";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects – Completed Workspace Installations",
  description: "Explore workplaces furnished by SpaceMS: corporate offices, workstations, executive cabins, conference rooms and collaborative spaces.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Workplaces, delivered."
        text="More than 5,000 workspace projects delivered. Here is a selection of completed SpaceMS installations."
        image="/assets/projects/spacems-projects-banner.jpg"
        imageAlt="Office interior furnished with SpaceMS workstations"
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">Project gallery</p>
              <h2 className="display-lg mt-5">Browse by space.</h2>
            </div>
            <p className="body lg:col-span-5">
              Photographs marked “SpaceMS project” are from real completed installations, as published on spacems.com. A separate inspiration set of licensed stock
              imagery is clearly labelled “Illustrative image”.
            </p>
          </Reveal>
          <div className="mt-14">
            <ProjectsGallery />
          </div>
        </div>
      </section>
      <ContactSection title="Have a workspace in mind?" text="Reach out to us anytime. Tell us about your project and we will help you plan it." />
    </>
  );
}
