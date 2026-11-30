// @ts-check
import calendar from "~/assets/tipid/calendar.jpg";
import nextGrocery from "~/assets/tipid/next_grocery.jpg";
import pantry from "~/assets/tipid/pantry_ingredients.jpg";
import household from "~/assets/tipid/profile_and_household.jpg";
import recipe from "~/assets/tipid/recipe.jpg";
import storePrices from "~/assets/tipid/store_prices.jpg";

const phone = { width: 473, height: 1024 };

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const tipidProject = {
  title: "Tipid",
  description:
    "Tipid (Filipino for thrifty) is an offline-first Android app that helps a household " +
    "spend less on food. It tracks the pantry, plans meals on a calendar, builds the next " +
    "grocery list from those plans, and compares prices recorded from receipts.",
  roles: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Apollo GraphQL", "Android"],
  backgroundImage: nextGrocery,
  backgroundOptions: { srcSet: `${nextGrocery} 473w`, width: 473, height: 1024, opacity: 0.8 },
  theme: { primary: "#8BD17C", secondary: "#2F7D4A" },
  imageViewer: true,
  sections: [
    {
      id: "plan-loop", type: "timeline", layout: "horizontal", offsets: [50, 25, 60],
      imageOptions: phone, imageSizes: "(max-width: 768px) 90vw, 45vw",
      items: [
        { id: "pantry", stepNumber: 1, image: pantry, title: "Know the Pantry",
          description: "Ingredients grouped by category with search, All, Expiring and " +
            "Frozen filters, and expiry tracking. Tablets show a detail panel beside the list.",
          alt: "Tipid pantry screen listing ingredients by category" },
        { id: "plan", stepNumber: 2, image: calendar, title: "Plan the Meals",
          description: "Day, Week and Month views with four meal slots per day. Swipe a " +
            "planned meal to remove it, with undo.",
          alt: "Tipid calendar showing planned meals across meal slots" },
        { id: "shop", stepNumber: 3, image: nextGrocery, title: "Buy Only What Is Missing",
          description: "Next grocery subtracts the pantry and grocery list from planned " +
            "meals, then estimates the trip by store for one list or the whole week.",
          alt: "Tipid Next grocery screen with items to buy and a store estimate" },
      ],
    },
    {
      id: "household-tools", type: "features", layout: "alternating", delays: [0.2, 0.4, 0.6],
      heading: "Connected Household Tools",
      description: "Recipes drive plans, plans drive the grocery list, and receipts feed " +
        "the prices used for every estimate.",
      imageOptions: phone, imageSizes: "(max-width: 768px) 85vw, 40vw",
      items: [
        { id: "meal-ideas", featureNumber: 4, image: recipe, title: "Meal Ideas and Recipes",
          description: "Recipes stored in Room with favorites, ratings, archive and delete. " +
            "Missing ingredients can be swiped to mark as available, with quantity and price.",
          alt: "Tipid recipe screen with ingredients" },
        { id: "store-prices", featureNumber: 5, image: storePrices, title: "Store Prices",
          description: "Capture or import receipts, browse purchase history, and compare " +
            "recorded prices by product and store in Philippine pesos.",
          alt: "Tipid store prices screen comparing recorded prices" },
        { id: "household", featureNumber: 6, image: household, title: "Profile and Household",
          description: "Cooking stats, a weekly food budget, reminders, and a local " +
            "household saved on the device.",
          alt: "Tipid profile screen with cooking stats and household" },
      ],
    },
    {
      id: "offline-first", type: "image-text", heading: "Offline First by Design",
      paragraphs: [
        "Pantry, grocery, recipes, meal plans, receipts, prices, ratings and households " +
          "live in a Room database, so the app is useful without a network.",
        "Meal photos are compressed JPEG files in app-private storage with one Room row " +
          "per photo. Plans, recipes and photos already carry household, author, revision " +
          "and sync-state fields, so sync can be added without reshaping the data.",
      ],
      imageOffsets: [7, -7], imageOptions: phone, imageSizes: "(max-width: 768px) 82vw, 36vw",
      images: [
        { src: pantry, alt: "Tipid pantry list stored locally" },
        { src: calendar, alt: "Tipid meal calendar available offline" },
      ],
    },
    {
      id: "ask-ai", type: "text", heading: "Ask AI, Then Confirm",
      paragraphs: [
        "Ask AI copies a prompt built from the pantry and saved meals. The JSON reply from " +
          "any external AI is pasted back and previewed; nothing is saved until confirmed.",
        "Tipid itself does not call an AI service.",
      ],
    },
    {
      id: "architecture", type: "text", heading: "Layered Android Architecture",
      paragraphs: [
        "Compose screens talk to ViewModels, ViewModels depend on domain repository " +
          "interfaces, and Room implementations live in the data layer, with Apollo " +
          "GraphQL reserved for planned sync.",
        "Hilt wires the layers and KSP runs the Room and Hilt processors. Shared Tipid " +
          "sheets, form fields, chips, list rows and buttons keep phone and landscape " +
          "tablet layouts consistent.",
        "A project-local Gradle generator scaffolds new features, from domain model to " +
          "ViewModel and screen, and never overwrites an existing file.",
      ],
    },
    {
      id: "status", type: "text", heading: "Status and Backend Boundary",
      paragraphs: [
        "Working on the device: pantry, calendar planning, Next grocery with pricing, meal " +
          "ideas with AI import, meal photos, receipts, price comparison and ratings.",
        "Next: sync through Apollo Kotlin, households shared between accounts, cloud " +
          "storage for meal photos, and community ratings.",
        "The app never talks to a database directly. Requests go through Apollo Kotlin to " +
          "a Spring Boot GraphQL API backed by DynamoDB, and identity always comes from " +
          "the Amazon Cognito token on the server.",
      ],
    },
  ],
};
