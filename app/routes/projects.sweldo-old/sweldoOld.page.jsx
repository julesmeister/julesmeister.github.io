import { ProjectTemplate, createProjectMeta } from "~/components/project-template";
import { sweldoOldProject } from "./sweldoOld.project";

export const meta = createProjectMeta(sweldoOldProject.title, sweldoOldProject.description);

export const Sweldo = () => <ProjectTemplate {...sweldoOldProject} />;
