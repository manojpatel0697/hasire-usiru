import Image from "next/image";
import team from "@/assets/team.webp";

export function TeamPicture({ className = "" }: { className?: string }) {
  return (
    <Image
      src={team}
      alt="Concept picture of students, teachers, a gardener and a school helper in green T-shirts with The Green Gang logo, each holding a seedling"
      placeholder="blur"
      sizes="(min-width: 1024px) 46vw, 100vw"
      className={`rounded-card ${className}`.trim()}
    />
  );
}
