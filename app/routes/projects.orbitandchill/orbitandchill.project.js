// @ts-check
import electionalImg from '~/assets/orbitandchill/electional.png';
import natalChartImg from '~/assets/orbitandchill/Screenshot 2025-08-18 195310.png';
import photo1 from '~/assets/orbitandchill/photo_1_2025-08-18_18-13-46.jpg';
import photo3 from '~/assets/orbitandchill/photo_3_2025-08-18_18-13-46.jpg';
import photo4 from '~/assets/orbitandchill/photo_4_2025-08-18_18-13-46.jpg';
import photo5 from '~/assets/orbitandchill/photo_5_2025-08-18_18-13-46.jpg';
import photo6 from '~/assets/orbitandchill/photo_6_2025-08-18_18-13-46.jpg';
import photo7 from '~/assets/orbitandchill/photo_7_2025-08-18_18-13-46.jpg';

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const orbitAndChillProject = {
  title: 'Orbit and Chill',
  description:
    'A modern astrology platform combining precise natal chart generation with community engagement. Built with Next.js 15, TypeScript, and Tailwind CSS, featuring free natal chart generation, location search, user persistence, and a comprehensive forum system with threaded discussions.',
  roles: ['Next.js', 'TypeScript', 'TurboDB', 'Astrology'],
  url: 'https://orbitandchill.com',
  linkLabel: 'Visit website',
  secondaryUrl: 'https://github.com/julesmeister/orbit-and-chill',
  secondaryLinkLabel: 'View on Github',
  backgroundImage: photo1,
  backgroundOptions: {
    srcSet: `${photo1} 1280w, ${photo1} 2560w`,
    width: 1280,
    height: 800,
    opacity: 0.8,
  },
  imageViewer: true,
  sections: [
    {
      id: 'intro',
      type: 'timeline',
      layout: 'horizontal',
      imageOptions: { width: 600, height: 400 },
      imageSizes: '(max-width: 768px) 90vw, 45vw',
      items: [
        {
          id: 'explore-tools',
          stepNumber: 1,
          image: photo7,
          title: 'Explore Tools',
          description:
            'Start with our free natal chart calculator and comprehensive astrology toolkit. Access powerful features designed for both beginners and experienced practitioners.',
          alt: 'Explore Tools',
        },
        {
          id: 'learn-connect',
          stepNumber: 2,
          image: photo1,
          title: 'Learn & Connect',
          description:
            'Access featured articles and cosmic wisdom from astrology experts. Join our vibrant community to discuss insights and share your astrological journey.',
          alt: 'Learn & Connect',
        },
        {
          id: 'matrix-destiny',
          stepNumber: 3,
          image: photo5,
          title: 'Matrix Destiny',
          description:
            'Explore matrix destiny charts using numerological calculations based on your birth date. This alternative system reveals life patterns and spiritual insights through sacred number combinations.',
          alt: 'Matrix Destiny',
        },
      ],
    },
    {
      id: 'features',
      type: 'features',
      layout: 'alternating',
      heading: 'Advanced Features',
      description:
        'Orbit and Chill combines precise astronomical calculations with modern web technologies to deliver a comprehensive astrology platform. The application features free natal chart generation using the astronomy-engine library, providing ±1 arcminute precision for professional-grade accuracy.',
      imageOptions: { width: 500, height: 350 },
      imageSizes: '(max-width: 768px) 85vw, 40vw',
      items: [
        {
          id: 'interpretation',
          featureNumber: 4,
          image: photo6,
          title: 'Chart Interpretation',
          description:
            'Unlock deep insights with comprehensive personality analysis, stellium details, and astrological meanings',
          alt: 'Chart Interpretation',
        },
        {
          id: 'community',
          featureNumber: 5,
          image: photo4,
          title: 'Community Discussions',
          description:
            'Connect with fellow astrology enthusiasts, share insights, and explore cosmic wisdom together',
          alt: 'Community Discussions',
        },
        {
          id: 'timing',
          featureNumber: 6,
          image: photo3,
          title: 'Optimal Timing',
          description:
            'Make decisions with confidence using 24-hour planetary schedules and electional astrology guidance',
          alt: 'Optimal Timing',
        },
      ],
    },
    {
      id: 'natal-chart',
      type: 'image-text',
      heading: 'Natal Chart Generation',
      paragraphs: [
        'At the heart of Orbit and Chill is our professional-grade natal chart generator. This comprehensive astrological chart maps the exact positions of celestial bodies at the moment of birth, providing deep insights into personality traits, life patterns, and cosmic influences.',
        'Each natal chart includes detailed planetary placements, house positions, and aspect patterns, calculated with ±1 arcminute precision using advanced astronomical algorithms. The interactive visualization allows users to explore their cosmic blueprint and understand the astrological influences that shape their lives.',
      ],
      imageOptions: { width: 800, height: 600 },
      imageSizes: '(max-width: 768px) 95vw, 80vw',
      images: [
        {
          src: natalChartImg,
          alt: 'Professional natal chart showing planetary positions, houses, and astrological aspects',
        },
      ],
    },
    {
      id: 'tech-stack',
      type: 'image-text',
      heading: 'Technology Stack',
      paragraphs: [
        'Built with Next.js 15 and TypeScript for robust frontend architecture, the platform leverages Tailwind CSS 4.1 for modern styling and Zustand for efficient state management. The backend utilizes TurboDB for fast data operations and the astronomy-engine library for precise chart calculations.',
        'Key features include free natal chart generation with ±1 arcminute precision, electional astrology for optimal timing, comprehensive chart interpretation with personality analysis, and a vibrant community forum. The platform offers anonymous user persistence, intelligent location search, and features like 24-hour planetary schedules and detailed stellium analysis.',
      ],
      imageOptions: { width: 350, height: 750 },
      imageSizes: '(max-width: 768px) 200px, 343px',
      images: [
        {
          src: electionalImg,
          alt: 'Orbit and Chill: Electional astrology calendar for planning optimal timing of events',
        },
        {
          src: photo5,
          alt: 'Orbit and Chill: Detailed natal chart with birth information and sharing capabilities',
        },
      ],
    },
  ],
};
