import { ProjectTemplate, createProjectMeta } from "~/components/project-template";
import { airlineProject } from "./airline.project";

export const meta = createProjectMeta(airlineProject.title, airlineProject.description);

export const Airline = () => <ProjectTemplate {...airlineProject} />;
