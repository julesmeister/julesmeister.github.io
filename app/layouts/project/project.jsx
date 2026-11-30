import { Button } from '~/components/button';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Icon } from '~/components/icon';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { useParallax } from '~/hooks';
import { forwardRef, useRef, useState } from 'react';
import { classes, cssProps, msToNum, numToMs } from '~/utils/style';
import { TechIcon } from '~/components/tech-icon';
import styles from './project.module.css';
import { Modal } from '~/components/Modal/Modal';
import { Link as RouterLink } from '@remix-run/react';

const initDelay = 300;

export const ProjectHeader = forwardRef(
  (
    {
      title,
      description,
      linkLabel = 'Visit website',
      url,
      secondaryLinkLabel,
      secondaryUrl,
      pdfLinkLabel,
      pdfUrl,
      roles,
      className,
    },
    ref
  ) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
      <Section
        className={classes(styles.header, className)}
        as="section"
        ref={ref}
      >
        <div className={styles.headerShell}>
          <div className={styles.systemLine}>
            <RouterLink
              className={styles.backLink}
              to="/#projects"
              aria-label="Back to projects"
            >
              <Icon icon="arrow-left-line" size={12} />
              <span>Projects</span>
            </RouterLink>

            <span className={styles.systemName}>
              <b aria-hidden="true">&gt;_</b> PROJECT.SYSTEM
            </span>

            <span className={styles.systemMeta}>
              CASE FILE / 2026
            </span>
          </div>

          <div
            className={styles.headerContent}
            style={cssProps({
              initDelay: numToMs(initDelay),
            })}
          >
            <div className={styles.details}>
              <p className={styles.headerEyebrow}>
                PROJECT / CASE STUDY
              </p>

              <Heading
                className={styles.title}
                level={2}
                as="h1"
              >
                {title}
              </Heading>

              <Text
                className={styles.description}
                size="xl"
                as="p"
              >
                {description}
              </Text>

              <div className={styles.headerActions}>
                {!!url && (
                  <Button
                    secondary
                    iconHoverShift
                    className={styles.linkButton}
                    icon="chevron-right"
                    href={url}
                  >
                    {linkLabel}
                  </Button>
                )}

                {!!secondaryUrl && (
                  <Button
                    secondary
                    iconHoverShift
                    className={styles.linkButton}
                    icon="chevron-right"
                    href={secondaryUrl}
                  >
                    {secondaryLinkLabel}
                  </Button>
                )}

                {!!pdfUrl && (
                  <>
                    <Button
                      secondary
                      iconHoverShift
                      className={styles.linkButton}
                      icon="chevron-right"
                      onClick={() => setIsModalOpen(true)}
                    >
                      {pdfLinkLabel}
                    </Button>

                    <Modal
                      isOpen={isModalOpen}
                      onClose={() => setIsModalOpen(false)}
                    >
                      <iframe
                        src={pdfUrl}
                        style={{
                          width: '100vh',
                          height: '80vh',
                          border: 'none',
                        }}
                        title="PDF"
                      />
                    </Modal>
                  </>
                )}
              </div>
            </div>

            {!!roles?.length && (
              <aside
                className={styles.metaPanel}
                aria-label="Project technologies"
              >
                <p className={styles.metaLabel}>
                  TECH STACK / INDEX
                </p>

                <ul className={styles.meta}>
                  {roles.map((role, index) => (
                    <li
                      className={styles.metaItem}
                      style={cssProps({
                        delay: numToMs(
                          initDelay +
                            300 +
                            index * 140
                        ),
                      })}
                      key={role}
                    >
                      <span className={styles.metaIndex}>
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <TechIcon name={role} className={styles.metaIcon} />

                      <Text secondary>
                        {role}
                      </Text>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </Section>
    );
  }
);

export const ProjectContainer = ({
  className,
  ...rest
}) => (
  <article
    className={classes(styles.project, className)}
    {...rest}
  />
);

export const ProjectSection = forwardRef(
  (
    {
      className,
      light,
      padding = 'both',
      fullHeight,
      backgroundOverlayOpacity = 0.9,
      backgroundElement,
      children,
      ...rest
    },
    ref
  ) => (
    <section
      className={classes(styles.section, className)}
      data-light={light}
      data-full-height={fullHeight}
      ref={ref}
      {...rest}
    >
      <span
        className={styles.sectionIndex}
        aria-hidden="true"
      />

      {!!backgroundElement && (
        <div
          className={styles.sectionBackground}
          style={cssProps({
            opacity: backgroundOverlayOpacity,
          })}
        >
          {backgroundElement}
        </div>
      )}

      <Section
        className={styles.sectionInner}
        data-padding={padding}
      >
        {children}
      </Section>
    </section>
  )
);

export const ProjectBackground = ({
  opacity = 0.7,
  className,
  ...rest
}) => {
  const imageRef = useRef();

  useParallax(0.6, value => {
    if (!imageRef.current) {
      return;
    }

    imageRef.current.style.setProperty(
      '--offset',
      `${value}px`
    );
  });

  return (
    <Transition
      in
      timeout={msToNum(tokens.base.durationM)}
    >
      {({ visible, nodeRef }) => (
        <div
          className={classes(
            styles.backgroundImage,
            className
          )}
          data-visible={visible}
          ref={nodeRef}
        >
          <div
            className={styles.backgroundImageElement}
            ref={imageRef}
          >
            <Image
              cover
              alt=""
              role="presentation"
              {...rest}
            />
          </div>

          <div
            className={styles.backgroundScrim}
            style={cssProps({
              opacity,
            })}
          />
        </div>
      )}
    </Transition>
  );
};

export const ProjectImage = ({
  className,
  alt,
  ...rest
}) => (
  <div
    className={classes(styles.image, className)}
  >
    <Image
      reveal
      alt={alt}
      delay={300}
      {...rest}
    />
  </div>
);

export const ProjectImageColumns = ({
  images,
}) => (
  <div className={styles.imageColumns}>
    {images.map((image, index) => (
      <div
        key={index}
        className={styles.imageColumn}
      >
        <Image
          reveal
          alt={image.alt}
          delay={300}
          {...image}
        />
      </div>
    ))}
  </div>
);

export const ProjectSectionContent = ({
  className,
  width = 'l',
  ...rest
}) => (
  <div
    className={classes(
      styles.sectionContent,
      className
    )}
    data-width={width}
    {...rest}
  />
);

export const ProjectSectionHeading = ({
  className,
  level = 3,
  as = 'h2',
  ...rest
}) => (
  <Heading
    className={classes(
      styles.sectionHeading,
      className
    )}
    as={as}
    level={level}
    align="auto"
    {...rest}
  />
);

export const ProjectSectionText = ({
  className,
  ...rest
}) => (
  <Text
    className={classes(
      styles.sectionText,
      className
    )}
    size="l"
    as="p"
    {...rest}
  />
);

export const ProjectTextRow = ({
  center,
  stretch,
  justify = 'center',
  width = 'm',
  noMargin,
  className,
  centerMobile,
  ...rest
}) => (
  <div
    className={classes(
      styles.textRow,
      className
    )}
    data-center={center}
    data-stretch={stretch}
    data-center-mobile={centerMobile}
    data-no-margin={noMargin}
    data-width={width}
    data-justify={justify}
    {...rest}
  />
);

export const ProjectSectionColumns = ({
  className,
  centered,
  ...rest
}) => (
  <ProjectSectionContent
    className={classes(
      styles.sectionColumns,
      className
    )}
    data-centered={centered}
    {...rest}
  />
);