/* eslint-disable react/no-unescaped-entities */
import usesBackgroundPlaceholder from '~/assets/uses-background-placeholder.jpg';
import usesBackground from '~/assets/uses-background.mp4';
import { Footer } from '~/components/footer';
import { Link } from '~/components/link';
import { List, ListItem } from '~/components/list';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from '~/layouts/project';
import { baseMeta } from '~/utils/meta';
import { gearItems } from '~/utils/gear';
import styles from './uses.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Uses',
    description: 'A list of hardware and software I use to do my thing',
  });
};

export const Uses = () => {
  const browser = gearItems.find(({ label }) => label === 'Browser')?.value;

  return (
    <>
      <ProjectContainer className={styles.uses}>
        <ProjectBackground
          src={usesBackground}
          placeholder={usesBackgroundPlaceholder}
          opacity={0.7}
        />
        <ProjectHeader
          title="Uses"
          description="A somewhat comprehensive list of tools, apps, hardware, and more that I use on a daily basis to design and code things."
        />
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent className={styles.overviewGrid} width="l">
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Design</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>My intention is to have a
                    presentable portfolio and not market design skills. I do not have the
                    intention to apply for design positions but if the employer demands it
                    or needs my assistance on design tasks, I'll do what I can. I'm a
                    developer and my focus
                    is on developing software.
                  </ListItem>
                  <ListItem>At times, I design a bit but not professionally. I would leverage online resources and design communities like Dribbble to
                    explore different visual approaches and gather inspiration for my
                    projects. I then use AI-powered tools to help me
                    generate ideas and then refining them to fit the needs of the project.</ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>Development</ProjectSectionHeading>
              <ProjectSectionText as="div">
                <List>
                  <ListItem>
                    I use <Link href="https://claude.com/product/claude-code">Claude Code</Link>{' '}
                    as my main coding tool, with Consolas as my typeface of choice.
                  </ListItem>
                  <ListItem>
                    I currently use {browser} for development and general browsing.
                  </ListItem>
                  <ListItem>
                    I've used <Link href="https://react.dev/">React</Link> in some of my
                    projects, though it's no longer my front end library of choice.
                  </ListItem>
                  <ListItem>
                    For CSS I use <Link href="https://tailwindcss.com/">Tailwind CSS</Link>,
                    it’s great for utility-first CSS and has a really good community and
                    ecosystem.
                  </ListItem>
                  <ListItem>
                    For JavaScript animations I sometimes use{' '}
                    <Link href="https://threejs.org/">Three.js</Link>.
                  </ListItem>
                  <ListItem>
                    For building and testing UI components in isolation I use{' '}
                    <Link href="https://boardui.com/">BoardUI</Link>, which extends{' '}
                    <Link href="https://github.com/shadcn/ui">shadcn/ui</Link>.
                  </ListItem>
                </List>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow stretch width="l">
              <ProjectSectionHeading>System</ProjectSectionHeading>
              <dl className={styles.systemGrid}>
                {gearItems.map(({ label, value }) => (
                  <div className={styles.systemItem} key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </>
  );
};
