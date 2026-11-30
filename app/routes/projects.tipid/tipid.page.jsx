import { ProjectTemplate, createProjectMeta } from "~/components/project-template";
import { tipidProject } from "./tipid.project";

export const meta = createProjectMeta(tipidProject.title, tipidProject.description);

export const Tipid = () => <ProjectTemplate {...tipidProject} />;
