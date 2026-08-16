import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export default function DownloadCvButton({
  available,
  className = "",
  variant = "primary",
  children = "Download CV",
}) {
  // Hidden until public/Awais-Ahmad-CV.pdf is added. Do not link a missing file.
  if (!available) {
    return null;
  }

  return (
    <a
      href={site.cvPath}
      download
      className={cn(
        "btn",
        variant === "primary" && "btn-primary",
        variant === "secondary" && "btn-secondary",
        className,
      )}
    >
      <Download className="size-4" aria-hidden="true" />
      {children}
    </a>
  );
}
