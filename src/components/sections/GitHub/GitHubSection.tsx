import { FaGithub } from "react-icons/fa6";
import { RepoGrid } from "@/components/sections/GitHub/RepoGrid";
import { ContributionChart } from "@/components/sections/GitHub/ContributionChart";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { CONTACT } from "@/constants/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

interface GitHubSectionProps {
  locale: Locale;
  copy: Dictionary["github"];
}

export function GitHubSection({ locale, copy }: GitHubSectionProps) {
  return (
    <Section
      id="github"
      title={copy.title}
      intro={copy.intro}
      tone="forest"
      action={
        <Button href={CONTACT.github} external variant="gold" icon={<FaGithub aria-hidden />}>
          {copy.profileButton}
        </Button>
      }
    >
      <ContributionChart alt={copy.chartAlt} />
      <RepoGrid locale={locale} copy={copy} />
    </Section>
  );
}
