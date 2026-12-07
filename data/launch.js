(window.lessons ||= []).push(
  {
    id: 7,
    title: "Add a footer and preview",
    short: "Footer & preview",
    desc: "Give every page a shared sign-off and check how it fits on different screens.",
    icon: "monitor",
    color: "mint",
    know: [
      "A footer is the strip at the bottom of the site. Its message appears on every page.",
      "Preview shows how the draft will look to a visitor.",
      "The laptop, tablet and phone controls change the width of the preview."
    ],
    goal: "Add one shared message, then check it on a tablet and a phone.",
    steps: [
      {
        scene: "pages",
        title: "Start on Home",
        body: "In the Pages panel, choose Home. You can add a shared footer from this page.",
        action: "Open the Home page.",
        hint: "Look for the page a visitor sees first.",
        controls: [{label: "Contact Us", value: "contact"}, {label: "Home", value: "home"}, {label: "About Us", value: "about"}],
        correct: "home",
        result: "Home is open. Go to the bottom of the page to add a shared message.",
        change: {key: "sitePage", value: "Home"}
      },
      {
        scene: "footer",
        title: "Find the footer",
        body: "Scroll to the bottom of Home. The Add footer control appears at the lower edge.",
        action: "Create a space for the sign-off.",
        hint: "A footer sits below the page body.",
        controls: [{label: "Text box", value: "text"}, {label: "Add footer", value: "footer"}, {label: "Edit header", value: "header"}],
        correct: "footer",
        result: "A footer text box is ready for your message."
      },
      {
        scene: "footer",
        title: "Write a sign-off",
        body: "One footer can carry the same club name or sign-off across the whole site.",
        action: "Type a short sign-off you would like on every page.",
        hint: "Try a few words such as “Made by the Garden Club”.",
        input: {placeholder: "Your club’s sign-off", example: "Made by the Garden Club"},
        result: "Your sign-off now belongs to every page.",
        change: {key: "footer", value: "$input"}
      },
      {
        scene: "editor",
        title: "Open the visitor view",
        body: "Preview opens a view of the draft with the editing tools tucked away.",
        action: "Inspect the draft before publishing it.",
        hint: "Choose the tool for checking the site’s appearance.",
        controls: [{label: "Publish", value: "publish"}, {label: "Share", value: "share"}, {label: "Preview", value: "preview"}],
        correct: "preview",
        result: "The preview starts with a wide screen.",
        change: {key: "device", value: "laptop"}
      },
      {
        scene: "preview",
        title: "Check a tablet",
        body: "Tablet preview gives the same content a narrower space than a laptop screen.",
        action: "Check the layout on a tablet.",
        hint: "Select the middle-sized device.",
        controls: [{label: "Laptop", value: "laptop"}, {label: "Tablet", value: "tablet"}, {label: "Phone", value: "phone"}],
        correct: "tablet",
        result: "The page now fits a tablet-sized frame.",
        change: {key: "device", value: "tablet"}
      },
      {
        scene: "preview",
        title: "Check a phone",
        body: "Phone preview gives the text the least space across. Look at how the title and footer fit.",
        action: "Test the narrowest screen.",
        hint: "Choose the device small enough to fit in a pocket.",
        controls: [{label: "Laptop", value: "laptop"}, {label: "Tablet", value: "tablet"}, {label: "Phone", value: "phone"}],
        correct: "phone",
        result: "You can inspect the same site at phone width.",
        change: {key: "device", value: "phone"}
      },
      {
        scene: "preview",
        title: "Return to your draft",
        body: "Close preview when you are ready to edit again.",
        action: "Return to the editor.",
        hint: "The close control leaves the device view.",
        controls: [{label: "Tablet", value: "tablet"}, {label: "Close preview", value: "close"}, {label: "Laptop", value: "laptop"}],
        correct: "close",
        result: "The editor is open again.",
        change: {key: "view", value: "editor"}
      }
    ],
    quiz: [
      {q: "The school motto should appear at the bottom of Home, About Us and Contact Us. Where should you type it once?", options: ["A text box on Home", "The shared footer", "The Home page title"], answer: 1, why: "Google Sites repeats the shared footer at the bottom of every page."},
      {q: "A message belongs only on the About Us page. Where should it go?", options: ["In the shared footer", "In the site name", "In the body of About Us"], answer: 2, why: "A page body holds that page’s own content. A footer repeats across pages."},
      {q: "A friend will read your site on a phone. What is the best way to check how the heading wraps?", options: ["Open Preview and choose Phone", "Open Pages and choose Home", "Open Themes and change the colour"], answer: 0, why: "Phone preview shows the draft in a narrow frame, so you can inspect how the text fits."},
      {q: "The tablet preview shows a spelling mistake. Which action brings back the editing tools?", options: ["Switch to Laptop", "Close preview", "Switch to Phone"], answer: 1, why: "Closing preview returns to the editor so you can fix the text."},
      {q: "You switch from laptop to tablet preview. What should you expect?", options: ["A new tablet page is added", "Your footer text is deleted", "The same site fits a different screen width"], answer: 2, why: "Device controls change the preview width. Your site still has the same pages and content."}
    ]
  },
  {
    id: 8,
    title: "Publish your practice site",
    short: "Publish & visit",
    desc: "Choose a web address, publish a practice copy and open the visitor’s version.",
    icon: "rocket",
    color: "peach",
    know: [
      "Publishing makes a version of the site available to its allowed viewers at a web address.",
      "A new site needs an available web address. The site heading can be different from its address.",
      "View published site opens the visitor’s version in a new browser tab."
    ],
    goal: "Publish inside the simulator, then open the site as a visitor.",
    steps: [
      {
        scene: "editor",
        title: "Open the publishing box",
        body: "The draft is ready. Publish in the editor opens a box for the site’s web address.",
        action: "Start publishing your practice site.",
        hint: "Choose the control that opens the publishing settings.",
        controls: [{label: "Preview", value: "preview"}, {label: "Publish", value: "publish"}, {label: "Settings", value: "settings"}],
        correct: "publish",
        result: "The publishing box is open. Now choose an address."
      },
      {
        scene: "publish",
        title: "Give the site an address",
        body: "The web address tells visitors where to find the site. In this simulation, garden-club-27 is available.",
        action: "Enter the available address ending garden-club-27.",
        hint: "Use the two hyphens and both digits in garden-club-27.",
        input: {placeholder: "Site address ending", example: "garden-club-27", accept: ["garden-club-27"]},
        result: "That address is available for this practice site.",
        change: {key: "address", value: "$input"}
      },
      {
        scene: "publish",
        title: "Confirm publication",
        body: "Check your address. The Publish button in this box confirms the release.",
        action: "Publish your simulated site at the address you chose.",
        hint: "Choose Publish inside the publishing box.",
        controls: [{label: "Cancel", value: "cancel"}, {label: "Publish", value: "publish"}],
        correct: "publish",
        result: "Your practice site has a published version inside the simulator.",
        change: {key: "published", value: "yes"}
      },
      {
        scene: "editor",
        title: "Find the visitor link",
        body: "In the editor, the small menu beside Publish contains a link to the published site.",
        action: "Open the menu beside Publish.",
        hint: "Look for the down arrow beside Publish.",
        controls: [{label: "Preview", value: "preview"}, {label: "Pages", value: "pages"}, {label: "Down arrow beside Publish", value: "options"}],
        correct: "options",
        result: "The menu now offers a way to open the published version."
      },
      {
        scene: "publish",
        title: "Visit your site",
        body: "View published site opens the visitor’s version. In Google Sites it opens in a new tab.",
        action: "Open the published version of your practice site.",
        hint: "Choose the option that a visitor would see.",
        controls: [{label: "Publish settings", value: "settings"}, {label: "View published site", value: "visit"}],
        correct: "visit",
        result: "You are looking at your published practice site as a visitor.",
        change: {key: "view", value: "live"}
      }
    ],
    quiz: [
      {q: "You have finished editing a new site. Which action first opens the box for its web address?", options: ["Open Preview", "Choose Publish in the editor", "Choose Add page"], answer: 1, why: "Publish opens the box where you choose an address for a new site."},
      {q: "The web address art-show is already taken. How can you continue?", options: ["Keep the taken address and close the box", "Rename the Contact Us page", "Choose a different available web address"], answer: 2, why: "Each published site needs an available address so visitors reach the intended site."},
      {q: "The address is ready in the publishing box. Which action releases the site to its allowed viewers?", options: ["Select Publish in the box", "Close the box", "Switch the preview to Laptop"], answer: 0, why: "The Publish button in the box confirms publication at the chosen address."},
      {q: "You are back in the editor after publishing. How can you check the version a visitor sees?", options: ["Open Themes and select a colour", "Open the down arrow beside Publish and select View published site", "Choose Insert and select Text box"], answer: 1, why: "View published site opens the published version in a new tab."},
      {q: "A classmate has permission to visit your published site. Which information helps them find it?", options: ["The name of the theme", "The width of your preview", "The published web address"], answer: 2, why: "The web address takes an allowed visitor to the published site."}
    ]
  }
);
