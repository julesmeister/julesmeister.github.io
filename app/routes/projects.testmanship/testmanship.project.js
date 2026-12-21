// @ts-check
import backgroundSpr from '~/assets/spr-background.jpg';
import backgroundSprLarge from '~/assets/spr-background-large.jpg';
import testChallengeDark from '~/assets/Test-Dark.jpg';
import testChallengeLight from '~/assets/Test.jpg';
import challengeGeneratorDark from '~/assets/Challenge-Generator-Dark.png';
import challengeGeneratorLight from '~/assets/Challenge-Generator.png';
import writingComparisonDark from '~/assets/Writing-Comparison-Dark.png';
import writingComparisonLight from '~/assets/Writing-Comparison.png';
import testmanshipScreenShotDark from '~/assets/Testmanship-Dark.jpg';
import testmanshipScreenShotLight from '~/assets/Testmanship-Light.jpg';
import testExercisesDark from '~/assets/test-exercises-dark.png';
import testExercisesLight from '~/assets/test-exercises.png';

const comparisonAlt = 'How it looks when a user reviews their writing from a challenge they just completed.';
const challengeText =
  "The challenge generator is utilized to create practice tests when the user doesn't see a specific challenge they prefer to write about in the challenge selection area. Users can either manually create a challenge by typing it themselves or leverage the AI to generate one for them.";
const dashboardAlt = "Testmanship dashboard showing a student's progress";

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const testmanshipProject = {
  title: 'Testmanship',
  description:
    'I initially thought of this project as a future SaaS, because I saw a demand when I was studying german language and I thought there was a need for a tool that would help people track their progress in writing and speaking German. This web app is basically an AI wrapper as well as a repository for practice tests.',
  roles: ['Supabase', 'Next.js', 'React', 'shadcn/ui', 'Tailwind', 'Openrouter AI', 'Vercel'],
  url: 'https://testmanship.vercel.app/',
  linkLabel: 'View website',
  secondaryUrl: 'https://github.com/julesmeister/testmanship',
  secondaryLinkLabel: 'View on Github',
  backgroundImage: backgroundSpr,
  backgroundOptions: {
    srcSet: `${backgroundSpr} 1080w, ${backgroundSprLarge} 2160w`,
    opacity: 0.8,
  },
  imageViewer: true,
  sections: [
    {
      id: 'dashboard',
      type: 'image-text',
      heading: 'Dashboard',
      paragraphs: [
        '"Upon completing challenges, users are presented with an exercise on their dashboard tailored to their identified weak points, facilitating targeted learning and improvement."',
      ],
      imageOptions: { width: 1280, height: 800 },
      imageSizes: '(max-width: 768px) 100vw, 1000px',
      images: [{ src: testmanshipScreenShotLight, alt: dashboardAlt }],
    },
    {
      id: 'the-problem',
      type: 'text',
      heading: 'The problem',
      paragraphs: [
        "While leveraging Openrouter's AI capabilities, I encountered some limitations. The chosen cost-effective models sometimes generate responses that deviate from the original prompt, which could lead to user confusion. Furthermore, the API occasionally truncates its response, impeding the tool's overall reliability. I have temporarily circumvented these issues by giving the user the option to retry their request. Lastly, the absence of Stripe as a payment gateway in the Philippines has presented a significant challenge.",
      ],
    },
    {
      id: 'taking-a-test',
      type: 'image-text',
      heading: 'Taking A Test',
      paragraphs: [
        'There are two types of taking a test:',
        "Practice mode allows the user to use AI as a guide to help them know if there's anything they need to improve on their writing. It also gives them suggestions on what to write next if they've been idle for 20 seconds so they don't get stuck.",
        'Exam mode only allows the user to take a test without AI assistance and see their evaluation when time is up or when they complete the word count threshold.',
      ],
      imageOptions: { width: 1024, height: 800 },
      imageSizes: '100vw',
      images: [{ src: testChallengeLight, alt: 'Taking a practice test in Testmanship' }],
    },
    {
      id: 'challenge-generator',
      type: 'image-text',
      heading: 'Challenge Generator',
      paragraphs: [challengeText],
      imageOptions: { width: 1280, height: 800 },
      imageSizes: '100vw',
      images: [{ src: challengeGeneratorLight, alt: challengeText }],
    },
    {
      id: 'writing-comparison',
      type: 'image-text',
      heading: 'Writing Comparison with AI',
      paragraphs: [
        "Upon completing a writing challenge, users can review their own writing alongside the AI's generated content. This allows them to identify areas for improvement and refine their writing skills.",
      ],
      imageOptions: { width: 1280, height: 800 },
      imageSizes: '100vw',
      images: [{ src: writingComparisonLight, alt: comparisonAlt }],
    },
    {
      id: 'exercises',
      type: 'image-text',
      heading: 'Exercises',
      paragraphs: [
        'This interactive section features a comprehensive set of carefully designed exercises that allow users to demonstrate and validate their understanding of the language. Through hands-on practice and real-world challenges, users can test their knowledge, improve their skills, and track their progress as they master various language concepts.',
      ],
      imageOptions: { width: 1280, height: 800 },
      imageSizes: '100vw',
      images: [{ src: testExercisesLight, alt: comparisonAlt }],
    },
    {
      id: 'dark-theme',
      type: 'features',
      layout: 'grid',
      heading: 'Dark theme',
      description: 'The same screens in the dark theme.',
      imageOptions: { width: 1280, height: 800 },
      imageSizes: '100vw',
      items: [
        { id: 'dark-dashboard', featureNumber: 1, image: testmanshipScreenShotDark, title: 'Dashboard', description: dashboardAlt, alt: dashboardAlt },
        { id: 'dark-test', featureNumber: 2, image: testChallengeDark, title: 'Taking A Test', description: 'Taking a practice test in Testmanship', alt: 'Taking a practice test in Testmanship' },
        { id: 'dark-generator', featureNumber: 3, image: challengeGeneratorDark, title: 'Challenge Generator', description: 'Create a challenge by typing it or leverage the AI to generate one.', alt: challengeText },
        { id: 'dark-comparison', featureNumber: 4, image: writingComparisonDark, title: 'Writing Comparison with AI', description: comparisonAlt, alt: comparisonAlt },
        { id: 'dark-exercises', featureNumber: 5, image: testExercisesDark, title: 'Exercises', description: comparisonAlt, alt: comparisonAlt },
      ],
    },
  ],
};
