(() => {
  const tours = {
    title: {
      name: "Site title",
      explanation: "The site name identifies the whole website. For example, Fern School can appear above both Home and About Us.",
      task: "Rename this website Fern School.",
      field: "Site name", answer: "Fern School", button: "Save name",
      help: "Enter Fern School in the site name field.",
      done: "The site is now called Fern School. Its home page still has its own heading."
    },
    history: {
      name: "Undo / Redo",
      explanation: "Undo takes back the latest edit. Redo puts that edit back. Watch the heading in this example.",
      task: "The heading changed from Garden Day to Spring Show. Bring back Garden Day, then restore Spring Show.",
      choices: ["Undo", "Redo"], correct: "Undo",
      help: "First reverse the change to Spring Show with Undo.", done: "Redo restored Spring Show, the edit you had just undone."
    },
    preview: {
      name: "Preview",
      explanation: "Preview lets you inspect a draft as a visitor would see it. A wide page may wrap onto more lines on a smaller screen.",
      task: "Choose the narrowest screen to check the home page.",
      choices: ["Laptop", "Phone", "Tablet"], correct: "Phone",
      help: "Compare the screen widths. A phone has the narrowest portrait screen.",
      done: "The phone preview shows the same heading and story in a narrower column."
    },
    link: {
      name: "Link",
      explanation: "A published site link opens the visitor’s version. Copying the link gives you an address to pass on to someone who has access.",
      task: "Put the visitor’s address for this practice site into the practice clipboard.",
      choices: ["Copy editor address", "Copy published site link"], correct: "Copy published site link",
      help: "The editor address opens the workspace for an editor. Choose the visitor’s version.",
      done: "The practice clipboard contains the published address. Visitors with permission can use it to open the site."
    },
    share: {
      name: "Share",
      explanation: "An editor can work on a draft. A published viewer can read the published site. Use Share to choose which person gets which role.",
      task: "A visiting parent only needs to read the school’s published site. Assign a role to the practice visitor.",
      choices: ["Editor", "Published viewer"], correct: "Published viewer",
      help: "Editor grants permission to change the draft. The parent only needs reading access.",
      done: "The practice visitor has the published viewer role and can read the school site."
    },
    settings: {
      name: "Settings",
      explanation: "Settings controls site-wide choices. For a site with several pages, Navigation mode can put the menu at the top or the side.",
      task: "Move the example site’s page menu to the left side.",
      choices: ["Top", "Side"], correct: "Side",
      help: "Choose Side in the navigation settings.",
      done: "The same page links now sit beside the page content."
    },
    more: {
      name: "More",
      explanation: "The three-dot More menu holds extra commands. Make a copy lets you start another site from the one you already built.",
      task: "The gardening club wants its own copy to edit. Pick the command that starts a copy.",
      choices: ["Version history", "Make a copy"], correct: "Make a copy",
      help: "Version history shows earlier states of the current file. The club needs another file.",
      done: "The copy is ready to name. In Google Sites you choose the pages to copy and confirm."
    },
    navigation: {
      name: "Navigation",
      explanation: "A site’s navigation is its menu of page links. Choosing About Us opens a different page within the same site.",
      task: "Follow the link that will take a visitor to the school’s mission.",
      choices: ["Contact Us", "About Us", "Home"], correct: "About Us",
      help: "About Us describes what the school stands for. Contact Us gives ways to reach it.",
      done: "The visitor is on About Us. The site name stays above the new page."
    },
    header: {
      name: "Header",
      explanation: "The header is the top part of a page. It can carry a page heading and a background image.",
      task: "Give the home page the heading Welcome to our school.",
      field: "Page heading", answer: "Welcome to our school", button: "Set heading",
      help: "Type Welcome to our school into the heading field.",
      done: "The new heading appears in the home page header."
    },
    body: {
      name: "Body",
      explanation: "The body holds a page’s main content. Put a story, photograph, map or video here. Content blocks can be moved.",
      task: "In this article, visitors should read the invitation before the photo caption. Move the invitation above the caption.",
      choices: ["Move invitation up", "Move invitation down"], correct: "Move invitation up",
      help: "Move the invitation towards the top of the body so people read it first.",
      done: "The invitation is now the first block in the page body."
    },
    panel: {
      name: "Side panel",
      explanation: "The side panel groups Insert, Pages and Themes. Insert can add a Google Doc to read, a Slides presentation to view or a Google Form to fill in.",
      task: "The club wants visitors to answer a short survey. Choose what to insert.",
      choices: ["Docs", "Forms", "Slides"], correct: "Forms",
      help: "A form has response fields for visitors to fill in.",
      done: "A sample form now appears in the page body."
    }
  };

  const skills = [
    ["Websites and their visitors", "Web addresses, navigation, viewing permissions and screen sizes."],
    ["Opening Google Sites", "Browser, address bar, Google account and sign-in sequence."],
    ["Building a home page", "Templates, site name, page heading, header image and body text."],
    ["Adding media and style", "Pictures, YouTube search and selection, resizing and themes."],
    ["Organising pages", "Create About Us and Contact Us, add a mission and follow navigation."],
    ["Helping visitors find you", "Choose a map pin, write an address and insert a social link."],
    ["Footers and preview", "Create a shared footer, inspect device sizes and return to the draft."],
    ["Publishing a site", "Choose a web address, publish for allowed viewers and visit the result."]
  ];

  function render(root) {
    let current = "title";
    let historyUndone = false;
    const samples = {
      home: ["Garden Day", "Join us in the school garden on Friday."],
      about: ["Our mission", "We learn by doing and help one another grow."]
    };
    function selector(key, contents, extra = "") {
      return '<button type="button" class="guide-selector ' + extra + '" data-guide-tool="' + key + '" aria-pressed="false">' + contents + '</button>';
    }
    const toolbar = ["history", "preview", "link", "share", "settings", "more"]
      .map(key => selector(key, tours[key].name)).join("");
    const index = skills.map(([name, detail], i) =>
      '<li><a href="#lesson/' + (i + 1) + '"><span class="guide-lesson-number">' + (i + 1) + '</span><span><strong>' + name + '</strong><small>' + detail + '</small></span></a></li>'
    ).join("");
    root.innerHTML = `
      <section class="guide-page" aria-labelledby="guide-heading">
        <header class="guide-intro"><h1 id="guide-heading">The editor guide</h1><p>Pick a part of the practice editor to see what it does. Try its task on the school website.</p></header>
        <div class="guide-workbench">
          <section class="guide-model" aria-label="Interactive Google Sites editor diagram">
            <div class="guide-toolbar" aria-label="Editor tools"><span class="guide-file-icon" aria-hidden="true"></span>${toolbar}</div>
            <div class="guide-workarea">
              <div class="guide-stage">
                <div class="guide-site">
                  ${selector("title", '<span>Site title</span><strong data-guide-name></strong>', "guide-sitename")}
                  <div class="guide-sheet">
                    ${selector("navigation", '<span>Navigation</span><strong>Home · About Us · Contact Us</strong>', "guide-menu")}
                    <div class="guide-content">
                      ${selector("header", '<span>Header</span><strong data-guide-heading></strong>', "guide-header")}
                      ${selector("body", '<span>Body</span><strong data-guide-first></strong><small data-guide-second></small>', "guide-body")}
                    </div>
                  </div>
                </div>
              </div>
              ${selector("panel", '<span>Side panel</span><strong>Insert</strong><strong>Pages</strong><strong>Themes</strong>', "guide-panel")}
            </div>
            <p class="guide-effect" data-guide-effect hidden></p>
          </section>
          <section class="guide-instruction" aria-labelledby="guide-tool-name">
            <h2 id="guide-tool-name"></h2><p data-guide-explanation></p><p class="guide-prompt" data-guide-task></p>
            <form class="guide-response" data-guide-response></form>
            <p class="guide-feedback" data-guide-feedback role="status" aria-live="polite"></p>
          </section>
        </div>
        <section class="guide-index" aria-labelledby="guide-index-title"><h2 id="guide-index-title">Find a chapter skill</h2><ol>${index}</ol></section>
      </section>`;
    const get = name => root.querySelector("[data-guide-" + name + "]");
    const response = get("response");
    const feedback = get("feedback");
    const effect = get("effect");
    const site = root.querySelector(".guide-site");
    const sheet = root.querySelector(".guide-sheet");
    function setTool(key) {
      current = key;
      historyUndone = false;
      const tour = tours[key];
      root.querySelectorAll("[data-guide-tool]").forEach(button =>
        button.setAttribute("aria-pressed", String(button.dataset.guideTool === key))
      );
      site.classList.remove("guide-phone", "guide-tablet");
      sheet.classList.remove("guide-side");
      get("name").textContent = "Garden Club";
      get("heading").textContent = key === "history" ? "Spring Show" : samples.home[0];
      get("first").textContent = key === "body" ? "Photo from last year’s garden." : samples.home[1];
      get("second").textContent = key === "body" ? samples.home[1] : "";
      effect.hidden = true;
      effect.textContent = "";
      feedback.textContent = "";
      feedback.classList.remove("guide-success");
      root.querySelector("#guide-tool-name").textContent = tour.name;
      get("explanation").textContent = tour.explanation;
      get("task").textContent = tour.task;
      if (tour.field) {
        response.innerHTML = '<label class="guide-field">' + tour.field + '<input name="entry" type="text" autocomplete="off" required maxlength="80"></label><button class="guide-action" type="submit">' + tour.button + '</button>';
      } else {
        response.innerHTML = tour.choices.map(choice => '<button class="guide-action" data-guide-choice="' + choice + '" type="button">' + choice + '</button>').join("");
      }
    }
    function showEffect(message) {
      effect.hidden = false;
      effect.textContent = message;
    }
    function check(value) {
      const tour = tours[current];
      const required = current === "history" && historyUndone ? "Redo" : (tour.answer || tour.correct);
      const correct = value.trim().toLowerCase() === required.toLowerCase();
      feedback.classList.toggle("guide-success", correct);
      if (current === "preview") {
        site.classList.toggle("guide-phone", value === "Phone");
        site.classList.toggle("guide-tablet", value === "Tablet");
        showEffect(value + " preview");
      }
      if (!correct) {
        feedback.textContent = current === "history" && historyUndone ? "The earlier heading is back. Use Redo to restore Spring Show." : tour.help;
        return;
      }
      if (current === "history" && !historyUndone) {
        historyUndone = true;
        get("heading").textContent = "Garden Day";
        feedback.textContent = "Undo restored Garden Day. Now put the Spring Show edit back.";
        return;
      }
      switch (current) {
        case "title": get("name").textContent = tour.answer; break;
        case "header": get("heading").textContent = tour.answer; break;
        case "history": get("heading").textContent = "Spring Show"; historyUndone = false; break;
        case "settings": sheet.classList.add("guide-side"); break;
        case "share": showEffect("Practice visitor · Published viewer"); break;
        case "link": showEffect("Practice clipboard · https://example.org/garden-club"); break;
        case "more": showEffect("Copy dialog · Suggested name: Copy of Garden Club"); break;
        case "navigation":
          get("heading").textContent = samples.about[0];
          get("first").textContent = samples.about[1];
          break;
        case "body":
          get("first").textContent = samples.home[1];
          get("second").textContent = "Photo from last year’s garden.";
          break;
        case "panel":
          get("first").textContent = "Garden club survey";
          get("second").textContent = "What would you like to grow?";
          break;
      }
      feedback.textContent = tour.done;
    }
    root.querySelectorAll("[data-guide-tool]").forEach(button =>
      button.addEventListener("click", () => setTool(button.dataset.guideTool))
    );
    response.addEventListener("click", event => {
      const button = event.target.closest("[data-guide-choice]");
      if (button) check(button.dataset.guideChoice);
    });
    response.addEventListener("submit", event => {
      event.preventDefault();
      const field = response.elements.namedItem("entry");
      if (field) check(field.value);
    });
    setTool(current);
  }
  window.studioGuide = { render };
})();
