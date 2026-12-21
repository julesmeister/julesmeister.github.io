import { ProjectTemplate, createProjectMeta } from "~/components/project-template";
import { sweldoProject } from "./sweldo.project";

export const meta = createProjectMeta(sweldoProject.title, sweldoProject.description);

export const Sweldo = () => <ProjectTemplate {...sweldoProject} />;
