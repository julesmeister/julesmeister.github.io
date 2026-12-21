// @ts-check
import sweldoHome from "~/assets/Sweldo-Home-Cut.png";
import sweldoPDF from "~/assets/PDF-Sweldo.png";
import attendanceEditor from "~/assets/attendance-editor.png";

const screen = { width: 1280, height: 800 };

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const sweldoOldProject = {
  title: "Sweldo Salary System",
  description:
    "We use the ZKTeco biometric scanner to capture attendance. This app allows the upload of time sheet data and has a dashboard to track employee performance.",
  roles: ["Supabase", "Flutterflow", "Firebase", "No-Code"],
  backgroundImage: sweldoHome,
  backgroundOptions: { srcSet: `${sweldoHome} 1280w, ${sweldoHome} 2560w`, width: 1280, height: 800, opacity: 0.8 },
  imageViewer: true,
  sections: [
    {
      id: "time-sheet", type: "timeline", layout: "vertical", imageOptions: screen,
      items: [
        { id: "time-sheet-screen", stepNumber: 1, image: sweldoHome, title: "Time Sheet",
          description: "\"Time Sheet shows the time in and out of each employee. With this, their summary can be easily calculated. Don't worry, none of the data on the sidebar is real. It's just a mockup to show the flow of the app.\"",
          alt: "Sweldo Time Sheet" },
      ],
    },
    {
      id: "the-problem", type: "text", heading: "The problem",
      paragraphs: [
        "This is very intensive with database queries, so I opted to split my usage into two databases. Firestore and Supabase. It is a pain to work with two databases but it's the only way to go given the constraints of the projects I'm working on.",
        "I'm afraid I can't share the link to the actual app because the information is sensitive. I don't want other people to alter the data especially for this project.",
      ],
    },
    {
      id: "pay-slip", type: "timeline", layout: "vertical", imageOptions: screen,
      items: [
        { id: "pay-slip-pdf", stepNumber: 2, image: sweldoPDF, title: "Pay Slip PDF",
          description: "\"Once the pay slips are generated for each employee, it can be downloaded as a PDF.\"",
          alt: "Sweldo Time Sheet" },
      ],
    },
    {
      id: "attendance-editor", type: "image-text", heading: "Attendance Editor",
      imageOptions: { width: 440, height: 790 },
      paragraphs: [
        "Not all attendance data from the biometric scanner is reliable. It's possible that some data is missing or incorrect or the employee forgot to clock in or out. This allows HR to correct the data.",
        "This also takes into account the holiday of that day, leave of absence of the employee and other calculations needed to calculate the employee's pay of that particular day",
      ],
      images: [{ src: attendanceEditor, alt: "" }],
    },
  ],
};
