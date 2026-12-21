import { ProjectTemplate, createProjectMeta } from "~/components/project-template";
import { cTraderProject } from "./cTrader.project";

export const meta = createProjectMeta(cTraderProject.title, cTraderProject.description);

export const Slice = () => <ProjectTemplate {...cTraderProject} />;
