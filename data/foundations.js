(window.lessons ||= []).push(
  {
    id: 1,
    title: 'Explore a website',
    short: 'Website basics',
    desc: 'Visit a school site and find the page a visitor needs.',
    icon: 'globe',
    color: 'peach',
    goal: 'Find your way around a school website as a visitor.',
    know: [
      'A website can bring several web pages together at one address. Home is usually the starting page.',
      'Google Sites is a free tool for building a website without writing code. A class project, a personal project or a business can each have a site.',
      'Navigation links take visitors from page to page. Viewers can read the site. Editors can change it.',
      'A site can rearrange its layout to fit a phone or a laptop while keeping the same content.',
      'While you are still working on a site, Google Sites keeps your work safe: it saves your changes as you go, and visitors see nothing until you publish.'
    ],
    steps: [
      {
        scene: 'browser', title: 'Visit a site',
        body: 'A browser opens web addresses. Opening a school website brings its home page into view.',
        action: 'Open the school website from the bookmarks.',
        hint: 'Look for the bookmark named for a school.',
        controls: [
          { label: 'Class calendar', value: 'calendar' },
          { label: 'School website', value: 'school' },
          { label: 'School newsletter PDF', value: 'newsletter' }
        ], correct: 'school',
        result: 'You opened the website. Home is the starting page.'
      },
      {
        scene: 'live', title: 'Follow the navigation',
        body: 'Navigation is a group of links. Home introduces the school, About Us explains its purpose, and Contact Us gives ways to reach it.',
        action: 'Find the page a visitor would use to locate the school.',
        hint: 'Which link would you follow for the school address?',
        controls: [
          { label: 'Home', value: 'home' }, { label: 'About Us', value: 'about' },
          { label: 'Contact Us', value: 'contact' }
        ], correct: 'contact', result: 'Contact Us is another page on the same school website.'
      },
      {
        scene: 'preview', title: 'Change the screen size',
        body: 'The same page can fit a wide laptop or a narrow phone. A designer uses device preview to inspect each layout.',
        action: 'Switch the sample page to the narrowest screen.',
        hint: 'A phone held upright has the narrowest display here.',
        controls: [
          { label: 'Laptop', value: 'laptop' }, { label: 'Phone', value: 'phone' },
          { label: 'Tablet', value: 'tablet' }
        ], correct: 'phone', result: 'Phone preview uses a narrower layout. The page still belongs to the same site.'
      }
    ],
    quiz: [
      { q: 'The eco club wants visitors to browse its news and projects online. Which tool can build that website without code?',
        options: ['Google Sites', 'A PDF reader', 'A media player'], answer: 0,
        why: 'Google Sites lets the club build web pages and connect them as one website.' },
      { q: 'You go from Home to About Us on the same school website. What did you change?',
        options: ['The whole website', 'The page you are viewing', 'Your editing permissions'], answer: 1,
        why: 'Home and About Us are different pages within one site.' },
      { q: 'A visitor needs the opening hours of the school office. Which navigation link would you try first?',
        options: ['Student Art', 'Our Mission', 'Contact Us'], answer: 2,
        why: 'Contact Us is where a school can put office hours, directions and contact details.' },
      { q: 'A family should be able to read the school site. Only staff should change the text. What access fits the family?',
        options: ['Editor', 'Viewer', 'Owner'], answer: 1,
        why: 'Viewer access lets families read. Editor access would also let them change the site.' },
      { q: 'On a phone, a picture moves below the paragraph that sat beside it on a laptop. Why?',
        options: ['The site was deleted', 'The phone became an editor', 'The layout adjusted to a narrower screen'], answer: 2,
        why: 'A responsive layout arranges the same content to fit the screen.' }
    ]
  },
  {
    id: 2,
    title: 'Open Google Sites',
    short: 'Getting started',
    desc: 'Use a practice account to reach the site builder.',
    icon: 'compass',
    color: 'mint',
    goal: 'Reach the Google Sites start screen using the pretend class account.',
    know: [
      'Chrome, Edge and Firefox are web browsers. A browser’s address bar opens a web address when you press Enter.',
      'The Google Sites start address is sites.google.com. You need a Google account to create a site.',
      'During sign-in, first identify the account by its email or phone number. Then use the account’s sign-in method. This practice screen supplies pretend details.'
    ],
    steps: [
      {
        scene: 'browser', title: 'Enter the builder’s address',
        body: 'To reach a known site directly, type its address in the browser’s address bar. Google Sites opens at sites.google.com.',
        action: 'Type the Google Sites address in the practice address bar.',
        hint: 'Use sites.google.com. The https:// prefix is optional here.',
        input: { placeholder: 'Web address', example: 'sites.google.com',
          accept: ['sites.google.com', 'sites.google.com/', 'https://sites.google.com', 'https://sites.google.com/'] },
        result: 'The practice browser opened the Google Sites sign-in screen.'
      },
      {
        scene: 'signin', title: 'Choose the practice account',
        body: 'The first sign-in screen identifies the account. Here, selecting a supplied entry fills the email field for you.',
        action: 'Use the pretend class email for the email or phone field.',
        hint: 'An email address has a name, an @ sign and a domain.',
        controls: [
          { label: 'sites.google.com', value: 'site' },
          { label: 'class@example.test', value: 'class' },
          { label: 'Welcome to Our School', value: 'heading' }
        ], correct: 'class', result: 'The email field now contains the pretend class account.'
      },
      {
        scene: 'signin', title: 'Move to the password screen',
        body: 'After entering the account email, Next opens the next sign-in step.',
        action: 'Continue with the account you just selected.',
        hint: 'The practice account already exists. Choose the control that advances sign-in.',
        controls: [
          { label: 'Create account', value: 'create' }, { label: 'Next', value: 'next' },
          { label: 'Use another account', value: 'switch' }
        ], correct: 'next', result: 'The practice sign-in now asks for this account’s password.'
      },
      {
        scene: 'signin', title: 'Finish practice sign-in',
        body: 'On a real password screen, the account holder enters their own password privately and chooses Next. A pretend password has been filled in for this exercise.',
        action: 'Continue to Google Sites with the supplied practice password.',
        hint: 'The password is already in place. Continue to the builder.',
        controls: [
          { label: 'Show password', value: 'show' }, { label: 'Back', value: 'back' },
          { label: 'Next', value: 'next' }
        ], correct: 'next', result: 'You reached the Google Sites start screen.'
      }
    ],
    quiz: [
      { q: 'You have opened Firefox and know the website address. Where should you type it?',
        options: ['The page title', 'The address bar', 'The password box'], answer: 1,
        why: 'The browser opens the address you enter in its address bar.' },
      { q: 'Which address opens the Google Sites builder?',
        options: ['docs.google.com', 'slides.google.com', 'sites.google.com'], answer: 2,
        why: 'sites.google.com is the address for Google Sites.' },
      { q: 'Which detail identifies your Google account on the first sign-in screen?',
        options: ['Your email or phone number', 'The title of your website', 'The photo you want to upload'], answer: 0,
        why: 'Google uses the email or phone number to find your account.' },
      { q: 'The practice account email has been entered. What opens the password step?',
        options: ['Publish', 'Next', 'Create account'], answer: 1,
        why: 'Next continues signing in to the account you entered.' },
      { q: 'A classmate wants to practise this pretend sign-in. What should they use here?',
        options: ['Your real password', 'A family member’s password', 'The supplied practice account details'], answer: 2,
        why: 'The simulator supplies everything needed for practice. Real passwords stay private.' }
    ]
  },
  {
    id: 3,
    title: 'Build the home page',
    short: 'Your first page',
    desc: 'Give a school site a name, a welcome message and a header image.',
    icon: 'layout',
    color: 'lilac',
    goal: 'Turn a blank site into a school home page.',
    know: [
      'Blank opens an empty starting layout. A template gives you a prepared design that you can change.',
      'The site name identifies the whole website. A page title introduces one page in its header, the top area.',
      'Add the main information in the body. The side panel contains editing tools. Its Insert tab offers text boxes, images, Google Docs, Forms and Slides.',
      'You can drag items to move them and change fonts, colours and images. Undo reverses the latest edit. Redo reapplies an edit you just undid.'
    ],
    steps: [
      {
        scene: 'templates', title: 'Start with an empty page',
        body: 'The template gallery offers prepared layouts. To design a school home page from scratch, choose Blank.',
        action: 'Create a site with an empty starting layout.',
        hint: 'Blank is the starting tile marked with a plus.',
        controls: [
          { label: 'Project template', value: 'project' }, { label: '+ Blank', value: 'blank' },
          { label: 'Portfolio template', value: 'portfolio' }
        ], correct: 'blank', change: { key: 'template', value: 'Blank' },
        result: 'A new site opened in the editor.'
      },
      {
        scene: 'editor', title: 'Name the whole site',
        body: 'The site name identifies the school across its pages. For example, a school could name its site “Cedar Grove School”.',
        action: 'Type a name for your pretend school in the site name field.',
        hint: 'Use an invented name such as Cedar Grove School.',
        input: { placeholder: 'School site name', example: 'Cedar Grove School' },
        change: { key: 'siteName', value: '$input' }, result: 'Your school site has its own name.'
      },
      {
        scene: 'editor', title: 'Title the home page',
        body: 'The big title in the header introduces this page. A welcoming title can tell visitors they have reached the school home page.',
        action: 'Write a welcome title for the home page.',
        hint: 'Try a short greeting such as Welcome to Our School.',
        input: { placeholder: 'Home page title', example: 'Welcome to Our School' },
        change: { key: 'heading', value: '$input' }, result: 'The home page now has a title in its header.'
      },
      {
        scene: 'editor', title: 'Make space for an introduction',
        body: 'The body holds the main content below the header. In the Insert panel, Text box creates a place to write.',
        action: 'Insert a space for a paragraph in the body.',
        hint: 'Pick the Insert tool for writing.',
        controls: [
          { label: 'Images', value: 'images' }, { label: 'Embed', value: 'embed' },
          { label: 'Text box', value: 'text' }
        ], correct: 'text', result: 'A text box is ready in the body of your home page.'
      },
      {
        scene: 'editor', title: 'Introduce the school',
        body: 'A useful introduction tells a visitor something specific. For example, “Our school has a reading club and a garden.”',
        action: 'Write one sentence about your pretend school.',
        hint: 'Mention something visitors could find there, such as a library, club or garden.',
        input: { placeholder: 'One sentence about the school', example: 'Our school has a library and a science club.' },
        change: { key: 'body', value: '$input' }, result: 'Your introduction is part of the page body.'
      },
      {
        scene: 'editor', title: 'Choose a header picture',
        body: 'Selecting the header reveals its image controls. Image → Upload lets you choose a picture from your device.',
        action: 'Use the header’s Image menu to pick a file from the practice device.',
        hint: 'Upload opens the device’s file picker.',
        controls: [
          { label: 'Upload', value: 'upload' }, { label: 'Select image', value: 'gallery' }
        ], correct: 'upload', result: 'The practice file picker opened.'
      },
      {
        scene: 'editor', title: 'Place the campus picture',
        body: 'Choose the image file you want, then use Open to place it in the header. The practice picker combines the two actions.',
        action: 'Open the campus photo as your header background.',
        hint: 'Look for the school-campus image file.',
        controls: [
          { label: 'Open club-logo.png', value: 'logo' },
          { label: 'Open school-campus.jpg', value: 'campus' },
          { label: 'Open library-shelves.jpg', value: 'shelves' }
        ], correct: 'campus', change: { key: 'headerImage', value: 'School campus' },
        result: 'The campus photo now belongs to the header above your introduction.'
      }
    ],
    quiz: [
      { q: 'A club wants to start with a prepared site design. Which starting point should it choose?',
        options: ['A text box', 'A template', 'A header image'], answer: 1,
        why: 'A template gives the club an existing layout to adapt.' },
      { q: 'The site is called River School. Its library page should say “Explore the Library” at the top. What should you edit?',
        options: ['The library page title', 'The site name', 'The browser address'], answer: 0,
        why: 'The page title introduces just that page. The site name identifies the whole website.' },
      { q: 'Where should a paragraph about the science club go?',
        options: ['Browser address bar', 'Site name field', 'A text box in the page body'], answer: 2,
        why: 'The body holds a page’s main content. Insert a text box there for a paragraph.' },
      { q: 'Which path puts a photo from your device behind the page title?',
        options: ['Pages → New page', 'Header → Image → Upload', 'Insert → Text box'], answer: 1,
        why: 'Start in the header and upload an image to use as its background.' },
      { q: 'You accidentally moved a photo. Which control reverses your last edit?',
        options: ['Undo', 'Redo', 'Preview'], answer: 0,
        why: 'Undo reverses the last edit. Redo reapplies an edit you have just undone.' },
      { q: 'A class wants to place a Google Form inside a page. Where should the editor look?',
        options: ['Browser bookmarks', 'Page title field', 'The Insert panel'], answer: 2,
        why: 'The Insert panel adds items such as Forms, Docs, Slides and images to the page.' }
    ]
  }
);
