import { basePath } from "@/app/_lib/site";

// Uses the PNG as a mask so the icon takes on the current text color.
export default function Icon({ src, className = "size-5" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ mask: `url(${basePath}${src}) center / contain no-repeat` }}
    />
  );
}
