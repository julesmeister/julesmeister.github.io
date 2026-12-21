import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link as RouterLink } from '@remix-run/react';
import { Button } from '~/components/button';
import { Icon } from '~/components/icon';
import { Link } from '~/components/link';
import { TechIcon } from '~/components/tech-icon';
import styles from './project-catalog.module.css';

const CodeBlock = lazy(() => import('./code-block').then(module => ({ default: module.CodeBlock })));

const OVERVIEW_ID = 'overview';

const pad = value => String(value).padStart(2, '0');

// Turn each project section into one catalog tab: a label, the screens it shows
// and the typed entries that describe them.
const optionRatio = section =>
  section.imageOptions?.width && section.imageOptions?.height
    ? section.imageOptions.width / section.imageOptions.height
    : undefined;

const toTab = section => {
  const ratio = optionRatio(section);

  if (section.type === 'timeline' || section.type === 'features') {
    return {
      id: section.id,
      label:
        section.heading ||
        (section.items.length === 1
          ? section.items[0].title
          : section.type === 'timeline'
            ? 'Walkthrough'
            : 'Features'),
      heading: section.heading,
      intro: section.description,
      entries: section.items.map((item, index) => ({
        id: item.id || `${section.id}-${index + 1}`,
        title: item.title,
        text: item.description,
        image: item.image,
        alt: item.alt || item.title,
        ratio,
      })),
      images: [],
    };
  }

  if (section.type === 'image-text') {
    return {
      id: section.id,
      label: section.heading,
      heading: section.heading,
      paragraphs: section.paragraphs,
      entries: [],
      images: section.images.map((image, index) => ({
        id: `${section.id}-${index + 1}`,
        image: image.src,
        alt: image.alt,
        ratio,
      })),
    };
  }

  if (section.type === 'code') {
    return {
      id: section.id,
      label: section.heading,
      heading: section.heading,
      paragraphs: section.paragraphs,
      code: section.code,
      language: section.language,
      entries: [],
      images: [],
    };
  }

  return {
    id: section.id,
    label: section.heading || section.blocks?.find(block => block.type === 'heading')?.text || section.id,
    heading: section.heading,
    paragraphs: section.paragraphs,
    blocks: section.blocks,
    entries: [],
    images: [],
  };
};

const renderContent = content =>
  Array.isArray(content)
    ? content.map((segment, index) =>
        typeof segment === 'string' ? (
          segment
        ) : (
          <Link href={segment.href} key={`${segment.href}-${index}`}>
            {segment.text}
          </Link>
        )
      )
    : content;

const Screen = ({ image, alt, getImageHandlers, active, caption, index }) => {
  // Size the frame to the real image so wide screenshots don't sit in a tall empty box.
  const [ratio, setRatio] = useState();

  return (
    <figure className={styles.screen} data-active={active} data-screen={index}>
      <img
        className={styles.screenImage}
        src={image}
        alt={alt}
        loading="eager"
        decoding="async"
        style={ratio ? { aspectRatio: ratio } : undefined}
        onLoad={event => {
          const { naturalWidth, naturalHeight } = event.currentTarget;
          if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
        }}
        {...getImageHandlers?.(image, alt)}
      />
      {caption && <figcaption className={styles.screenCaption}>{caption}</figcaption>}
    </figure>
  );
};

export const ProjectCatalog = ({
  title,
  description,
  roles,
  url,
  linkLabel = 'Visit website',
  secondaryUrl,
  secondaryLinkLabel,
  pdfUrl,
  pdfLinkLabel,
  sections,
  getImageHandlers,
}) => {
  const tabs = useMemo(() => sections.map(toTab), [sections]);
  const overviewScreens = useMemo(() => {
    const screens = [];
    tabs.forEach(tab => {
      tab.entries.forEach(entry => {
        if (entry.image) screens.push({ id: entry.id, image: entry.image, alt: entry.alt, ratio: entry.ratio });
      });
      tab.images.forEach(entry => screens.push(entry));
    });
    // Wide screenshots lead alone; tall phone screens show up to three side by side.
    const landscape = (screens[0]?.ratio ?? 0) > 1.15;
    return landscape ? screens.slice(0, 1) : screens.filter(screen => (screen.ratio ?? 0) <= 1.15).slice(0, 3);
  }, [tabs]);

  const [activeId, setActiveId] = useState(OVERVIEW_ID);
  const [activeEntry, setActiveEntry] = useState(0);
  const tabRefs = useRef({});
  const stripRef = useRef(null);

  const order = useMemo(() => [OVERVIEW_ID, ...tabs.map(tab => tab.id)], [tabs]);
  const activeIndex = order.indexOf(activeId);
  const activeTab = tabs.find(tab => tab.id === activeId);

  // A hash like #pantry or #plan-loop/pantry opens that tab (and entry) directly.
  useEffect(() => {
    const [tabId, entryId] = decodeURIComponent(window.location.hash.slice(1)).split('/');
    const tab = tabs.find(item => item.id === tabId);
    if (!tab) return;
    setActiveId(tab.id);
    const entryIndex = tab.entries.findIndex(entry => entry.id === entryId);
    if (entryIndex > -1) setActiveEntry(entryIndex);
  }, [tabs]);

  const selectTab = useCallback((id, entryIndex = 0) => {
    setActiveId(id);
    setActiveEntry(entryIndex);
    const hash = id === OVERVIEW_ID ? window.location.pathname + window.location.search : `#${id}`;
    window.history.replaceState(null, '', hash);
    tabRefs.current[id]?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }, []);

  const selectEntry = useCallback(
    index => {
      setActiveEntry(index);
      if (activeTab) {
        window.history.replaceState(null, '', `#${activeTab.id}/${activeTab.entries[index].id}`);
      }
    },
    [activeTab]
  );

  // Keep the active screen in view when an entry is picked.
  useEffect(() => {
    const strip = stripRef.current;
    const target = strip?.querySelector(`[data-screen="${activeEntry}"]`);
    if (!strip || !target) return;
    strip.scrollTo({
      left: target.offsetLeft - strip.offsetLeft - (strip.clientWidth - target.clientWidth) / 2,
      behavior: 'smooth',
    });
  }, [activeEntry, activeId]);

  const onTabKeyDown = event => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = order[(activeIndex + step + order.length) % order.length];
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  const nextId = order[(activeIndex + 1) % order.length];
  const tabLabel = id => (id === OVERVIEW_ID ? 'Overview' : tabs.find(tab => tab.id === id)?.label);

  const links = (
    <div className={styles.actions}>
      {!!url && (
        <Button secondary iconHoverShift icon="chevron-right" href={url}>
          {linkLabel}
        </Button>
      )}
      {!!secondaryUrl && (
        <Button secondary iconHoverShift icon="chevron-right" href={secondaryUrl}>
          {secondaryLinkLabel}
        </Button>
      )}
      {!!pdfUrl && (
        <Button secondary iconHoverShift icon="chevron-right" href={pdfUrl}>
          {pdfLinkLabel || 'Read the PDF'}
        </Button>
      )}
    </div>
  );

  return (
    <section className={styles.catalog} aria-label={`${title} case study`}>
      <div className={styles.strip}>
        <RouterLink className={styles.back} to="/#projects" aria-label="Back to projects">
          <Icon icon="arrow-left-line" size={12} />
          <span>Projects</span>
        </RouterLink>
        <span className={styles.stripName}>
          <b aria-hidden="true">&gt;_</b> PROJECT.CATALOG
        </span>
        <span className={styles.stripMeta}>
          CARD {pad(activeIndex + 1)} / {pad(order.length)}
        </span>
      </div>

      <div className={styles.tabs} role="tablist" aria-label={`${title} sections`}>
        {order.map((id, index) => (
          <button
            key={id}
            ref={node => {
              tabRefs.current[id] = node;
            }}
            id={`tab-${id}`}
            className={styles.tab}
            type="button"
            role="tab"
            aria-selected={id === activeId}
            aria-controls="catalog-card"
            tabIndex={id === activeId ? 0 : -1}
            data-active={id === activeId}
            onClick={() => selectTab(id)}
            onKeyDown={onTabKeyDown}
          >
            <span className={styles.tabIndex}>{pad(index + 1)}</span>
            <span className={styles.tabLabel}>{tabLabel(id)}</span>
          </button>
        ))}
      </div>

      <div className={styles.card} id="catalog-card" role="tabpanel" aria-labelledby={`tab-${activeId}`}>
        {activeId === OVERVIEW_ID ? (
          <>
            <div className={styles.plate}>
              <div className={styles.screens}>
                {overviewScreens.map((screen, index) => (
                  <Screen
                    key={screen.id}
                    image={screen.image}
                    alt={screen.alt}
                    getImageHandlers={getImageHandlers}
                    index={index}
                  />
                ))}
              </div>
            </div>
            <div className={styles.entry}>
              <p className={styles.eyebrow}>PROJECT / CASE STUDY</p>
              <h1 className={styles.title}>{title}</h1>
              <p className={styles.lede}>{description}</p>
              {!!roles?.length && (
                <dl className={styles.rows}>
                  <div className={styles.row}>
                    <dt>STACK</dt>
                    <dd>
                      <ul className={styles.stack}>
                        {roles.map(role => (
                          <li key={role}>
                            <TechIcon name={role} className={styles.stackIcon} />
                            <span>{role}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              )}
              <div className={styles.foot}>
                {links}
                <button className={styles.next} type="button" onClick={() => selectTab(nextId)}>
                  Next: {tabLabel(nextId)} <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {(activeTab.entries.length > 0 || activeTab.images.length > 0) && (
              <div className={styles.plate}>
                <div className={styles.screens} ref={stripRef} data-scroll="true">
                  {(activeTab.entries.length ? activeTab.entries : activeTab.images).map((entry, index) => (
                    <Screen
                      key={entry.id}
                      image={entry.image}
                      alt={entry.alt}
                      getImageHandlers={getImageHandlers}
                      active={activeTab.entries.length ? index === activeEntry : undefined}
                      index={index}
                      caption={activeTab.entries.length ? pad(index + 1) : undefined}
                    />
                  ))}
                </div>
              </div>
            )}
            <div
              className={styles.entry}
              data-wide={activeTab.entries.length === 0 && activeTab.images.length === 0}
            >
              <p className={styles.eyebrow}>
                {title.toUpperCase()} / CARD {pad(activeIndex + 1)}
              </p>
              <h2 className={styles.heading}>{activeTab.heading || activeTab.label}</h2>
              {activeTab.intro && <p className={styles.lede}>{activeTab.intro}</p>}
              {activeTab.paragraphs?.map(paragraph => (
                <p className={styles.body} key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {activeTab.blocks?.map((block, index) =>
                block.type === 'heading' ? (
                  <h3 className={styles.subheading} key={index}>
                    {block.text}
                  </h3>
                ) : (
                  <p className={styles.body} key={index}>
                    {renderContent(block.content)}
                  </p>
                )
              )}
              {activeTab.code && (
                <div className={styles.code}>
                  <Suspense fallback={<p className={styles.body}>Loading code&hellip;</p>}>
                    <CodeBlock code={activeTab.code} language={activeTab.language} />
                  </Suspense>
                </div>
              )}
              {activeTab.entries.length > 0 && (
                <ol className={styles.list}>
                  {activeTab.entries.map((entry, index) => (
                    <li key={entry.id} data-active={index === activeEntry}>
                      <button
                        className={styles.item}
                        type="button"
                        aria-current={index === activeEntry}
                        aria-expanded={index === activeEntry}
                        onClick={() => selectEntry(index)}
                      >
                        <span className={styles.itemIndex}>{pad(index + 1)}</span>
                        <span className={styles.itemTitle}>{entry.title}</span>
                      </button>
                      {index === activeEntry && <p className={styles.itemText}>{entry.text}</p>}
                    </li>
                  ))}
                </ol>
              )}
              <div className={styles.foot}>
                <button className={styles.next} type="button" onClick={() => selectTab(nextId)}>
                  Next: {tabLabel(nextId)} <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
