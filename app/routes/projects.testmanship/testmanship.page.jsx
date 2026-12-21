import { ProjectTemplate, createProjectMeta } from '~/components/project-template';
import { testmanshipProject } from './testmanship.project';

export const meta = createProjectMeta(testmanshipProject.title, testmanshipProject.description);

export const Testmanship = () => <ProjectTemplate {...testmanshipProject} />;
