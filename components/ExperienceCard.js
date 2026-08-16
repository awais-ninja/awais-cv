import ElectricBorder from "@/components/react-bits/ElectricBorder";
import SpotlightCard from "@/components/react-bits/SpotlightCard";

export default function ExperienceCard({ role }) {
  const card = (
    <SpotlightCard
      className={`h-full p-6 sm:p-7 ${role.featured ? "border-gold/30" : ""}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {role.featured ? (
            <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              Key professional role
            </p>
          ) : null}
          <h3 className="text-xl font-semibold text-white">{role.role}</h3>
          <p className="mt-1 text-gold-light">{role.company}</p>
          {role.formerly ? (
            <p className="mt-1 text-sm text-muted">Formerly {role.formerly}</p>
          ) : null}
        </div>
        <div className="shrink-0 text-sm text-muted sm:text-right">
          <p>{role.date}</p>
          {role.arrangement ? <p className="mt-1">{role.arrangement}</p> : null}
        </div>
      </div>

      <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{role.description}</p>

      <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
        {role.responsibilities.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold/80" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {role.skills?.length ? (
        <ul className="mt-6 flex flex-wrap gap-2">
          {role.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-edge px-3 py-1 text-xs text-muted"
            >
              {skill}
            </li>
          ))}
        </ul>
      ) : null}
    </SpotlightCard>
  );

  if (role.featured) {
    return <ElectricBorder>{card}</ElectricBorder>;
  }

  return card;
}
