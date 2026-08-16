import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

export default function DownloadCvButton({
  className = "",
  variant = "primary",
  children = "Download CV",
}) {
  return (
    <a
      href={site.cvPath}
      download="Awais-Ahmad-CV.pdf"
      className={cn(
        "btn cursor-pointer",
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
