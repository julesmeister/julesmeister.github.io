// @ts-check
import backgroundSpr from "~/assets/Airline-Crew-Scheduling.png";
import airlineCrews from "~/assets/acs-crews.png";
import airlineCrewSchedulingTimeline from "~/assets/acs-timeline.png";
import airlineCrewSchedulingNewAssignment from "~/assets/acs-new-assignment.png";
import flightMap from "~/assets/flight-map.png";
import udemyCertificate from "~/assets/UC-0f64e9d6-3334-4a59-aec6-56dd7a7204de.pdf";
import assignmentsCode from "./createAssignments.txt?raw";
import availabilityTriggerCode from "./availabilityTrigger.txt?raw";

const wide = { width: 1280, height: 800 };

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const airlineProject = {
  title: "Airline Crew Scheduling",
  description:
    "This is just a very basic project about scheduling crews for flights. The user can create flight assignments and assign crews to them. I built this project to demonstrate some skills using Lightning Web Components just right after I finished the Udemy course on how to Pass PD1. There's only two Custom Objects I created, Crew and Crew Assignments, or could be called Flight Assignments if you want. ",
  roles: ["Lightning Web Components", "Apex Classes", "Apex Triggers", "Salesforce"],
  url: "https://github.com/julesmeister/Airline-Crew-Scheduling-App",
  linkLabel: "View on Github",
  pdfUrl: udemyCertificate,
  pdfLinkLabel: "View Udemy Certificate",
  backgroundImage: backgroundSpr,
  imageViewer: true,
  sections: [
    {
      id: "timeline", type: "image-text", heading: "Assignment timeline",
      imageOptions: wide,
      paragraphs: [
        "\"Crews who are available for flight assignments are dropped in these assignment boxes. A crew can also be removed from the assignment by clicking the 'X' button.\"",
      ],
      images: [{ src: airlineCrewSchedulingTimeline, alt: "These are the assignment boxes or flight schedules" }],
    },
    {
      id: "new-assignment", type: "image-text", heading: "New assignment",
      imageOptions: wide,
      paragraphs: [
        "\"Quite simply how those crew assignments are created. I managed to squeeze this create button between the previous and next buttons. The crew members can also be set here instead of dragging them in.\"",
      ],
      images: [{ src: airlineCrewSchedulingNewAssignment, alt: "This is how those assignment boxes are created" }],
    },
    {
      id: "challenge", type: "text", heading: "The Challenge",
      paragraphs: [
        "This timeline was the hardest part to design. It took me a couple of days to wrap my head around how to make the CSS dynamic. Probably spent more time designing than just throwing around some lightning components. Only LWC is the easy part because it doesn't require much CSS.",
        "The main struggle was to make sure the assignment boxes were aligned with the timeline. Another struggle was that the width of each box had to be calculated based on the duration of the flight.",
        "And man, debugging in Salesforce is a whole different beast compared to React. There are so many limitations on building things in Salesforce.",
        "But hey, I made it work! I found some workarounds and practices that are way more suitable for making those features happen anyway. This project was a great learning experience for me, indeed.",
        "Next up, I'm thinking of adding maps to this project so users can see where the flights are headed. That'd be a sick feature to add, right? I'll be breaking that component out from the main timeline component, but I'll be using pub/sub to allow the two components to communicate to each other.",
      ],
    },
    {
      id: "crews", type: "image-text", heading: "Crews",
      imageOptions: { width: 440, height: 790 },
      paragraphs: [
        "Crews can be either a Pilot or a Flight Attendant. The reason why I separated them into two types is because I need to know which one is which because the number of Pilots and Flight Attendants required for a flight must be different.",
        "This was much easier to design because it's only a list and some basic fetching of data. I was able to get away with not using any of the complex features of LWC like the lightning-tree-grid component. I was able to just use a simple list and it worked great. Although now that I've mentioned it, I'm planning to use the lightning-tree-grid component for another project in the future just to demonstrate how it works.",
        "But there's also a challenge here where I have to make these boxes draggable and drop them in the timeline, on the assignment boxes to be exact.",
      ],
      images: [{ src: airlineCrews, alt: "Crews" }],
    },
    {
      id: "custom-attributes", type: "code", heading: "Custom Attributes",
      paragraphs: [
        "Surprisingly, I was also able to add custom attributes to Crew Assignments. Fields that weren't part of the Crew Assignment object.",
      ],
      code: assignmentsCode, language: "javascript",
    },
    {
      id: "trigger", type: "code", heading: "Trigger",
      paragraphs: [
        "The crew's availability is updated whenever a crew is assigned or removed from a flight simply by the use of Apex Triggers.",
      ],
      code: availabilityTriggerCode, language: "javascript",
    },
    {
      id: "flight-map", type: "image-text", heading: "Flight map",
      imageOptions: wide,
      paragraphs: [
        "\"Flight Map is a map that visualizes the origin and destination of each flight. It's a separate LWC component from the scheduling timeline, and yet they are connected by way of pub/sub communication.\"",
      ],
      images: [{ src: flightMap, alt: "This is how those assignment boxes are created" }],
    },
  ],
};
