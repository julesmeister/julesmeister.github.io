import { getTechIcon } from "./tech-icons";

export const TechIcon = ({ name, className }) => {
  const icon = getTechIcon(name);

  return (
    <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      {icon.stroke ? (
        <path d={icon.path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d={icon.path} fill={icon.hex ? "#" + icon.hex : "currentColor"} />
      )}
    </svg>
  );
};
