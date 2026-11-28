import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/About/AboutSection";
import { CertificationsSection } from "@/components/sections/Certifications/CertificationsSection";
import { ContactSection } from "@/components/sections/Contact/ContactSection";
import { GitHubSection } from "@/components/sections/GitHub/GitHubSection";
import { Hero } from "@/components/sections/Hero/Hero";
import { ProjectsSection } from "@/components/sections/Projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/Skills/SkillsSection";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

/** Página única del portafolio. Cada sección recibe solo su parte del diccionario. */
export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);

  return (
    <>
      <Navbar locale={locale} copy={t.nav} />
      <Hero copy={t.hero} />
      <main>
        <ProjectsSection copy={t.projects} />
        <SkillsSection copy={t.skills} />
        <AboutSection copy={t.about} />
        <CertificationsSection locale={locale} copy={t.certifications} />
        <GitHubSection locale={locale} copy={t.github} />
        <ContactSection copy={t.contact} />
      </main>
      <Footer copy={t.footer} />
    </>
  );
}
