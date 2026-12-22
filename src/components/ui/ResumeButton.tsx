import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { bundledResume } from "@/lib/assets";
import { useToast } from "@/providers/Toast";

export function ResumeButton({ className }: { className?: string }) {
  const toast = useToast();
  const href = siteConfig.resume.url || bundledResume;
  const icon = <Download aria-hidden className="size-4" />;

  if (!href) {
    return (
      <Button
        label="Download Resume"
        icon={icon}
        variant="glass"
        className={className}
        onClick={() => toast("The resume file hasn’t been added yet. You can request it through the contact form.")}
      />
    );
  }

  const external = /^https?:/.test(href);
  return (
    <Button
      label="Download Resume"
      icon={icon}
      variant="glass"
      className={className}
      href={href}
      download={siteConfig.resume.fileName}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    />
  );
}
