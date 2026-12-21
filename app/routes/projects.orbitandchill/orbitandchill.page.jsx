import { ProjectTemplate, createProjectMeta } from '~/components/project-template';
import { orbitAndChillProject } from './orbitandchill.project';

export const meta = createProjectMeta(orbitAndChillProject.title, orbitAndChillProject.description);

export const OrbitAndChill = () => <ProjectTemplate {...orbitAndChillProject} />;
