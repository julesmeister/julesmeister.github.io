import { ProjectTemplate, createProjectMeta } from "~/components/project-template";
import { contactManagementProject } from "./contact-management-app.project";

export const meta = createProjectMeta(
  contactManagementProject.title,
  contactManagementProject.description
);

export const ContactManagementApp = () => <ProjectTemplate {...contactManagementProject} />;
