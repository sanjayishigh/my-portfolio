import gmailSvg from "@/assets/gmail.svg";
import linkedinSvg from "@/assets/linkedin.svg";
import githubSvg from "@/assets/github.svg";

export function GmailIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <img src={gmailSvg} alt="Gmail" className={className} aria-hidden="true" />;
}

export function LinkedInIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <img src={linkedinSvg} alt="LinkedIn" className={className} aria-hidden="true" />;
}

export function GitHubIcon({ className = "h-6 w-6" }: { className?: string }) {
  return <img src={githubSvg} alt="GitHub" className={className} aria-hidden="true" />;
}
