(() => {
  function choose(scene, title, body, action, labels, correct, hint, result, change) {
    return {
      scene, title, body, action, hint, result, change,
      controls: labels.map(label => ({ label, value: label })),
      correct
    };
  }

  function enter(scene, title, body, action, placeholder, example, accept, hint, result, change) {
    return { scene, title, body, action, hint, result, change, input: { placeholder, example, accept } };
  }

  (window.lessons ||= []).push(
    {
      id: 4,
      title: "Bring a page to life",
      short: "Media and themes",
      desc: "Add a photo and a video to the home page, then give the whole site a common style.",
      icon: "media",
      color: "mint",
      goal: "Make a school tour that visitors can see and watch.",
      know: [
        "The body holds the main content of a page. Open the side panel’s Insert tab to add text, photos, videos and other items.",
        "Images can come from a saved file or an online picture. Insert a YouTube video by searching, choosing a result and confirming with Select.",
        "A selected item can be moved within the body or resized using its handles. A theme sets a shared style for the whole site."
      ],
      steps: [
        choose("editor", "Open the content tools", "The editor’s side panel has a tab for adding things to a page.", "Open the tab for adding a photo.",
          ["Pages", "Insert", "Themes"], "Insert", "Look for the tab that adds a new item.", "The Insert panel opens."),
        choose("editor", "Add a body photo", "A photo below the welcome message will show visitors the school courtyard.", "Choose the tool for a still picture.",
          ["Text box", "YouTube", "Images"], "Images", "Images lets you upload or select a picture.", "The picture picker opens."),
        choose("editor", "Choose the picture", "The practice picture picker has three saved files.", "Pick the photo of the courtyard.",
          ["Library.jpg", "Courtyard.jpg", "Music-room.jpg"], "Courtyard.jpg", "Read the filename to see what each picture shows.", "The courtyard photo is in the page body.", { key: "image", value: "School courtyard" }),
        choose("editor", "Add a video", "Visitors will watch a tour right on the page.", "Open the video picker in the Insert panel.",
          ["Map", "YouTube", "Social links"], "YouTube", "Choose the tool named after the video service.", "The YouTube picker opens on Video search."),
        enter("editor", "Search the video library", "Video search uses words from a title. This practice library contains a school tour.", "Search for school tour.",
          "Search videos", "school tour", ["school tour", "campus tour", "school campus tour"], "Enter the two words school tour.", "The matching practice videos appear."),
        choose("editor", "Pick a matching video", "Read the results and choose the video that shows the campus.", "Choose the campus tour.",
          ["Meet the choir", "Our school tour", "Make a paper windmill"], "Our school tour", "A tour shows visitors around a place.", "Our school tour is selected."),
        choose("editor", "Place the video", "The picker waits for confirmation before placing the selected video on the home page.", "Confirm your video choice.",
          ["Back", "Select", "Cancel"], "Select", "Select adds the chosen result.", "The school tour is now in the body of the home page.", { key: "video", value: "Our school tour" }),
        choose("editor", "Find the site’s style", "A theme changes the look of all the pages together.", "Open the site-wide style controls.",
          ["Insert", "Pages", "Themes"], "Themes", "Look for Themes in the side panel.", "The theme choices appear."),
        choose("theme", "Apply a theme", "Each theme combines fonts and colours into one style.", "Apply the Impression theme.",
          ["Simple", "Impression", "Vision"], "Impression", "Find the theme named Impression.", "The pages now share the Impression theme.", { key: "theme", value: "Impression" })
      ],
      quiz: [
        { q: "A science club wants visitors to watch a YouTube demonstration on its home page. Which tool adds it?", options: ["Insert → YouTube", "Pages → New page", "Themes → Simple"], answer: 0, why: "The YouTube tool embeds a video in the page body." },
        { q: "You found three videos and highlighted the right one. Which action puts it on the page?", options: ["Search again", "Select", "Close the picker"], answer: 1, why: "Highlighting chooses the result. Select confirms that choice and places it on the page." },
        { q: "The library photo fills too much of a page. How can you make just that photo smaller?", options: ["Select another site theme", "Create a smaller page title", "Select the photo and drag a resize handle inward"], answer: 2, why: "The resize handles change the size of the selected photo." },
        { q: "A club wants the same fonts and colours on Home, News and Contact. Where should it make the change?", options: ["The site’s Themes tab", "One page’s header image", "The New page dialog"], answer: 0, why: "A site theme applies a coordinated style across pages." },
        { q: "A photo should appear between two paragraphs in an article. Where does it belong?", options: ["The site title", "The body", "The navigation menu"], answer: 1, why: "An article’s paragraphs and the images that go with them belong in the page body." },
        { q: "A student has written a caption and wants it above a photo. What can they do in the editor?", options: ["Rename the site", "Publish a second website", "Move the text box into the position above the photo"], answer: 2, why: "Content blocks can be repositioned in the page body." }
      ]
    },
    {
      id: 5,
      title: "Give each page a job",
      short: "Pages and navigation",
      desc: "Build About Us and Contact Us pages and make them easy for visitors to find.",
      icon: "layers",
      color: "lilac",
      goal: "Create two pages and give the About Us page a mission.",
      know: [
        "Home, About Us and Contact Us can be different pages in one site. Navigation lets visitors move between them.",
        "In the Pages tab, use the plus menu and choose New page. Give it a short name and choose Done.",
        "The page name labels its navigation link. A heading inside the page can say something more specific, such as Our mission."
      ],
      steps: [
        choose("editor", "Find the page list", "The side panel groups page management, content and styles into tabs.", "Open the tab that lists the pages in your site.",
          ["Themes", "Pages", "Insert"], "Pages", "Use Pages to manage the site’s page list.", "Home appears in the page list."),
        choose("pages", "Open the plus menu", "The plus button offers ways to extend the site’s navigation.", "Open the menu for adding a page.",
          ["Home", "+", "Preview"], "+", "The plus sign opens the add menu.", "The menu includes New page, New link and New menu section."),
        choose("pages", "Add a page", "The school’s story needs a place of its own.", "Create a page for the school’s story.",
          ["New link", "New menu section", "New page"], "New page", "A page has its own body for text and pictures.", "A name field opens."),
        enter("pages", "Name the page", "Choose the short name visitors will see in the site navigation.", "Enter About Us as the page name.",
          "Page name", "About Us", ["about us"], "Type the two words About Us.", "The new page has a name ready to confirm."),
        choose("pages", "Create About Us", "Confirm the page name to open the new page for editing.", "Finish creating About Us.",
          ["Cancel", "Done"], "Done", "Done confirms the page name.", "About Us opens and appears in the navigation.", { key: "sitePage", value: "About Us" }),
        enter("editor", "Write the school’s mission", "The About Us page has an Our mission heading and a body text box. Use the mission supplied by the practice school.", "Enter We learn by doing. in the mission box.",
          "School mission", "We learn by doing.", ["we learn by doing.", "we learn by doing"], "Copy the school’s four-word mission into its text box.", "The mission now appears on About Us.", { key: "aboutText", value: "$input" }),
        choose("pages", "Start a contact page", "Back in the Pages tab, the plus menu is open again. Visitors also need a place to find the school.", "Add another page inside this site.",
          ["New page", "New link", "New menu section"], "New page", "Choose the option that gives the site another body for content.", "The name field opens again."),
        enter("pages", "Label the destination", "A short navigation label will tell visitors where to look for a map and address.", "Name this page Contact Us.",
          "Page name", "Contact Us", ["contact us"], "Use Contact Us as the page name.", "The contact page name is ready."),
        choose("pages", "Create Contact Us", "Save the new name to finish adding the contact page.", "Confirm the new page.",
          ["Done", "Cancel"], "Done", "Done adds the named page.", "Contact Us opens and joins Home and About Us in navigation.", { key: "sitePage", value: "Contact Us" })
      ],
      quiz: [
        { q: "A music club needs a new page called Concerts. Which sequence creates it?", options: ["Themes → Simple → Concerts", "Pages → plus → New page → Concerts → Done", "Insert → Text box → Concerts"], answer: 1, why: "The Pages menu creates and names a separate page. A text box adds content to the current page." },
        { q: "The top of a school site has links called Home, Projects and Contact Us. What do these links form?", options: ["Navigation", "A body paragraph", "A theme"], answer: 0, why: "Navigation links let visitors move between the site’s pages." },
        { q: "A page has the menu label About Us and the heading Our mission. What will a visitor click in the menu?", options: ["Our mission", "The site’s theme name", "About Us"], answer: 2, why: "The navigation uses the page name. The heading introduces content inside that page." },
        { q: "A parent wants directions to the school. Which page name would help them find those details?", options: ["About this photograph", "Contact Us", "School values"], answer: 1, why: "A Contact Us page groups information such as the school’s address and map." },
        { q: "You want to add one sentence to the existing About Us page. What should you do?", options: ["Create another page with the same name", "Change the theme", "Open About Us and insert or edit a text box"], answer: 2, why: "A text box adds or changes content inside the page you already have." }
      ]
    },
    {
      id: 6,
      title: "Put the school on the map",
      short: "Maps and social links",
      desc: "Help a visitor find the school with a map, a written address and a link.",
      icon: "pin",
      color: "peach",
      goal: "Finish Contact Us for a fictional school on Willow Road.",
      know: [
        "A map shows a location. In the Insert panel, Map opens a place search. Choose the matching place and confirm with Select.",
        "A text box beside or below a map gives visitors the address in words. You can resize or move this box.",
        "Social links are clickable shortcuts to online profiles. Enter the profile’s web address and choose Insert. You can also add a logo."
      ],
      steps: [
        choose("pages", "Choose the destination", "Put travel details on the page a visitor would open for directions.", "Open the page for addresses and directions.",
          ["Home", "About Us", "Contact Us"], "Contact Us", "The contact page holds information about reaching the school.", "You are editing Contact Us.", { key: "sitePage", value: "Contact Us" }),
        choose("editor", "Add a map", "The Insert panel has a tool for placing a searchable location on the page.", "Choose the location tool.",
          ["Social links", "Map", "Images"], "Map", "Choose Map to open the place picker.", "The map picker opens."),
        enter("map", "Search for a place", "The Maps tab searches for a location by its name or address. This practice map has three saved places.", "Search for Willow Road.",
          "Search a place or address", "Willow Road", ["willow road", "willow rd", "willow rd."], "Type Willow Road into the map search.", "The practice map lists places on Willow Road."),
        choose("map", "Find the right pin", "The school office gave you this address: Fern School, 12 Willow Road.", "Choose the matching place.",
          ["Fern Library, 12 Willow Road", "Fern School, 12 Willow Road", "Fern School, 21 Willow Road"], "Fern School, 12 Willow Road", "Check the place name and the street number.", "The picker marks Fern School at number 12."),
        choose("map", "Place the map", "A pin in the picker shows which result you chose.", "Confirm the marked location.",
          ["Cancel", "Search again", "Select"], "Select", "Select embeds the marked location in the page.", "A map for Fern School appears on Contact Us.", { key: "map", value: "Fern School, 12 Willow Road" }),
        choose("editor", "Add a written address", "Some visitors will copy the street address from the page.", "Choose an Insert tool for a line of writing.",
          ["Text box", "Map", "Image carousel"], "Text box", "A text box holds written words.", "An address box opens beside the map."),
        enter("editor", "Enter the street address", "The map marks the school at number 12 on Willow Road.", "Copy 12 Willow Road into the address box.",
          "Street address", "12 Willow Road", ["12 willow road", "12 willow road.", "12 willow rd", "12 willow rd."], "Include the number, street name and road type.", "Visitors can now read the street address.", { key: "contactText", value: "$input" }),
        choose("editor", "Open social links", "The school also shares news on a club profile. Add an icon that visitors can click.", "Choose the tool for profile links.",
          ["YouTube", "Social links", "Divider"], "Social links", "Look for Social links in the Insert panel.", "The social link editor opens."),
        enter("social", "Enter the destination", "A social link needs a web address. The school has supplied a practice address for its profile.", "Paste https://example.org/fernclub into the link field.",
          "Profile web address", "https://example.org/fernclub", ["https://example.org/fernclub", "https://example.org/fernclub/"], "Use the practice address shown in the instruction.", "The practice profile address is ready."),
        choose("social", "Insert the social link", "The link editor can hold more profiles or place the current link on the page.", "Place this profile link on Contact Us.",
          ["Add link", "Insert", "Cancel"], "Insert", "Insert confirms the link and adds its icon.", "Contact Us now has a profile link as well as a map and address.", { key: "social", value: "https://example.org/fernclub" })
      ],
      quiz: [
        { q: "You need a map of Blue School at 4 River Lane. Which search result should you use?", options: ["Blue School, 14 River Lane", "Blue Pool, 4 River Lane", "Blue School, 4 River Lane"], answer: 2, why: "Match both the place name and the street address before confirming the pin." },
        { q: "The right pin is marked in the map picker. What places the map on the contact page?", options: ["Select", "New page", "Themes"], answer: 0, why: "Select confirms the marked location and embeds the map." },
        { q: "Visitors can see a map but need a street address they can copy. What should you add?", options: ["A second map", "A text box containing the address", "A different theme"], answer: 1, why: "A text box presents the address as readable, selectable words." },
        { q: "An art club wants a clickable icon that takes visitors to its online profile. Which item should it insert?", options: ["A picture with no link", "A map pin", "A social link using the profile’s web address"], answer: 2, why: "A social link connects its icon to the profile’s web address." },
        { q: "An icon should open the school’s news profile. Which entry belongs in its link field?", options: ["The profile’s complete web address", "The word News", "The school’s street number"], answer: 0, why: "The link field needs a destination such as a profile URL. Its label or street number cannot give the browser that destination." },
        { q: "The written address sits too far below the map. What can you do?", options: ["Make the page private", "Move the address text box closer to the map", "Change the school’s pin"], answer: 1, why: "Moving the text box changes its position while keeping the map’s location accurate." }
      ]
    }
  );
})();
