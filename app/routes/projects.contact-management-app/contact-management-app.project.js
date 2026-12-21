// @ts-check
import dashboard from "~/assets/contact_management_app/contact-management-dashboard.png";
import tableView from "~/assets/contact_management_app/contact-management-table.png";

const screen = { width: 1600, height: 1000 };

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const contactManagementProject = {
  title: "Contact Management App",
  description:
    "A practical Angular contact manager with responsive card and table views, contact details, and complete create, edit, and delete workflows.",
  roles: ["Angular", "TypeScript", "Angular Material", "RxJS", "JSON Server"],
  url: "https://github.com/julesmeister/Angular-Contact-Management-Demo",
  linkLabel: "View on GitHub",
  backgroundImage: dashboard,
  imageViewer: true,
  sections: [
    {
      id: "contact-workspace", type: "image-text", heading: "Contact workspace",
      imageOptions: screen,
      paragraphs: [
        "Contacts can be browsed as cards or in a sortable-style table. Each view keeps the main actions close to the record, while the detail screen presents contact information clearly.",
      ],
      images: [{ src: dashboard, alt: "Contact Management App card dashboard with fictional sample contacts" }],
    },
    {
      id: "scan-records", type: "image-text", heading: "Two ways to scan records",
      imageOptions: screen,
      paragraphs: [
        "Angular Material powers the responsive controls and table, with JSON Server providing a lightweight local API for contact CRUD operations.",
      ],
      images: [{ src: tableView, alt: "Contact Management App table view with fictional sample contacts" }],
    },
  ],
};
