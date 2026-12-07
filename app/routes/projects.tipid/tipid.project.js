// @ts-check
import pantry from "~/assets/tipid/pantry_ingredients_mobile.jpg";
import calendar from "~/assets/tipid/calendar_mobile.jpg";
import nextGrocery from "~/assets/tipid/next_grocery_mobile.jpg";
import mealIdeas from "~/assets/tipid/meal_ideas_mobile.jpg";
import mealPhotos from "~/assets/tipid/recipe_mobile.jpg";
import switchView from "~/assets/tipid/switch_view_mobile.jpg";
import tabletPantry from "~/assets/tipid/pantry_ingredients.jpg";
import tabletCalendar from "~/assets/tipid/calendar.jpg";
import teamRole from "~/assets/tipid/role.png";

const phone = { width: 462, height: 1000 };
const tablet = { width: 1000, height: 657 };
const diagram = { width: 1920, height: 1060 };

/** @type {import("~/components/project-template/project-definition").ProjectDefinition} */
export const tipidProject = {
  title: "Tipid",
  description:
    "Tipid (Filipino for thrifty) is an offline-first Android app that helps a household " +
    "spend less on food. It tracks the pantry, plans meals on a calendar, builds the next " +
    "grocery list from those plans, and compares prices recorded from receipts.",
  roles: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Apollo GraphQL", "Android"],
  backgroundImage: nextGrocery,
  backgroundOptions: { srcSet: `${nextGrocery} 462w`, width: 462, height: 1000, opacity: 0.8 },
  theme: { primary: "#8BD17C", secondary: "#2F7D4A" },
  imageViewer: true,
  sections: [
    {
      id: "plan-loop", type: "timeline", layout: "horizontal", offsets: [50, 25, 60],
      imageOptions: phone, imageSizes: "(max-width: 768px) 90vw, 45vw",
      items: [
        { id: "pantry", stepNumber: 1, image: pantry, title: "Know the Pantry",
          description: "Ingredients grouped by category with search, All, Expiring and Frozen " +
            "filters, with the days left shown for each item. Edit mode keeps the list current.",
          alt: "Tipid pantry on a phone listing ingredients by category with days left" },
        { id: "plan", stepNumber: 2, image: calendar, title: "Plan the Meals",
          description: "Day, Week and Month views with four meal slots a day: breakfast, lunch, " +
            "snack and dinner. Swipe a planned meal to remove it, with undo.",
          alt: "Tipid day calendar on a phone with four meal slots" },
        { id: "shop", stepNumber: 3, image: nextGrocery, title: "Buy Only What Is Missing",
          description: "Pick meals from a photo gallery and set servings. Next grocery subtracts " +
            "the pantry and grocery list, then estimates the trip by store, for a list or a week.",
          alt: "Tipid Next grocery on a phone with chosen meals and a trip estimate" },
      ],
    },
    {
      id: "phone-tools", type: "features", layout: "alternating", delays: [0.2, 0.4, 0.6],
      heading: "Connected Household Tools",
      description: "Recipes drive plans, plans drive the grocery list, and receipts feed " +
        "the prices behind every estimate. All of it works on a phone, offline.",
      imageOptions: phone, imageSizes: "(max-width: 768px) 85vw, 40vw",
      items: [
        { id: "meal-ideas", featureNumber: 4, image: mealIdeas, title: "Cook From What You Have",
          description: "Recommendations use pantry quantity, compatible units, freshness and " +
            "recorded prices, with an Almost There list for meals one or two items short. " +
            "Instead of browsing recipes without context, you start from the ingredients " +
            "already at home. The Almost There list makes the missing items visible, so one " +
            "small purchase can turn into a full meal. " +
            "It links pantry tracking to the daily question of what to cook.",
          alt: "Tipid Meal ideas on a phone with Ask AI, Paste and New recipe actions" },
        { id: "meal-photos", featureNumber: 5, image: mealPhotos, title: "Meal Photos, Offline",
          description: "Long-press a meal to open its gallery. Add photos, paste an image, set a " +
            "cover, caption and reorder. Photos stay on the device, even offline. " +
            "One meal can hold several photos, so you can keep each attempt and choose the " +
            "cover that represents it best. " +
            "Photos are compressed JPEG files in app-private storage, with one Room row per " +
            "photo. Cloud storage for meal photos is still planned, and the sync-state " +
            "fields on each photo are already in place.",
          alt: "Tipid meal photo gallery on a phone with a cover photo" },
        { id: "switch-view", featureNumber: 6, image: switchView, title: "Switch Views Fast",
          description: "A bottom sheet lists the six Discover views, from Dashboard and Cook " +
            "today to Meal ideas, Store prices and Next grocery, and marks the current one. " +
            "It puts all six views in one sheet instead of scattering them across separate " +
            "screens. Marking the current view keeps you oriented as you move between " +
            "cooking, pricing and shopping. " +
            "The sheet is built from the shared Tipid components, so it matches the other " +
            "bottom sheets in the app.",
          alt: "Tipid Switch view sheet on a phone listing the Discover views" },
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
        { src: mealPhotos, alt: "Tipid meal photo saved on the device, available offline" },
        { src: pantry, alt: "Tipid pantry list stored locally in Room" },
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
      id: "receipts-household", type: "text", heading: "Receipts, Prices and Household",
      paragraphs: [
        "Capture or import receipts, browse purchase history, and swipe to remove non-food " +
          "receipts or single items. Recorded prices are compared by product and store in pesos.",
        "The profile shows cooking stats, a weekly food budget and reminders, plus a local " +
          "household saved on the device.",
      ],
    },
    {
      id: "tablet-layouts", type: "image-text", heading: "Purpose-Built for Landscape Tablets",
      paragraphs: [
        "Tablets get their own layouts instead of a stretched phone screen. The pantry " +
          "spreads categories across columns, the calendar pairs a month grid with the " +
          "day plan, and a detail panel opens beside the list.",
      ],
      imageOffsets: [6, -6], imageOptions: tablet, imageSizes: "(max-width: 696px) 88vw, 41vw",
      images: [
        { src: tabletPantry, alt: "Tipid pantry on a landscape tablet in three columns" },
        { src: tabletCalendar, alt: "Tipid calendar on a landscape tablet with a month grid" },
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
      id: "team-role", type: "features", layout: "grid", delays: [0.2],
      heading: "My Role on a Full-Stack Team",
      description: "Tipid is built by a seven-person team across an Android app, a Spring Boot backend and an Angular web app. This is where my part sits.",
      imageOptions: diagram, imageSizes: "(max-width: 768px) 92vw, 800px",
      items: [
        { id: "team-diagram", featureNumber: 7, image: teamRole,
          title: "Android and Authentication Lead",
          description: "I own the Android app and its OAuth 2.0 with PKCE sign-in through Amazon Cognito, plus the JWT validation on the Spring Boot API. The Angular web app shares the same sign-in. Every request follows one path: sign in with Cognito, receive an access token, send it as a bearer token to GraphQL, then read and write DynamoDB. Open the diagram to enlarge it.",
          alt: "Tipid team diagram. Jules Lee, Android developer and authentication lead, owns the Android app (Kotlin, Jetpack Compose, Material 3, Room, Hilt), OAuth 2.0 with PKCE, and JWT validation on the Spring Boot backend. Amazon Cognito sign-in connects the Android app, the Spring Boot, GraphQL and DynamoDB backend, and the Angular web app." },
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
