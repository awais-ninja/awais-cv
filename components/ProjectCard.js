"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import GlareHover from "@/components/react-bits/GlareHover";
import { isExternalUrl } from "@/lib/utils";

export default function ProjectCard({ project }) {
  const hasLink = isExternalUrl(project.url);
  const hasImage = Boolean(project.image);

  return (
    <GlareHover
      className="h-full"
      background="transparent"
      borderRadius="1rem"
      glareColor="#E5C77A"
      glareOpacity={0.16}
    >
      <article className="card card-hover flex h-full flex-col overflow-hidden">
        {hasImage ? (
          <div className="relative aspect-[16/9] border-b border-edge bg-surface">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="flex flex-1 flex-col p-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
            {project.category}
          </p>
          <h3 className="mt-3 text-xl font-semibold text-white">{project.name}</h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-muted">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-edge px-3 py-1 text-xs text-muted"
              >
                {skill}
              </li>
            ))}
          </ul>

          {hasLink ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary mt-6 w-fit"
            >
              View Project
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </article>
    </GlareHover>
  );
}
