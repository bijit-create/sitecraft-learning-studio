// Course 2, lessons 4-9: building the HelloWorld app in MIT App Inventor
// (IT PLANET-8, PM Publishers, pages 102-113). Each step's `build` word tells
// appsim.js what has been made so far; `where` tells it where the choices sit.
(window.appLessons ||= []).push(
  {
    id: 4,
    title: 'Start MIT App Inventor',
    short: 'Getting started',
    desc: 'Open App Inventor, start the HelloWorld project and find the four areas.',
    icon: 'compass',
    color: 'peach',
    goal: 'Open MIT App Inventor, start a project called HelloWorld, and name the four areas of the Component Designer.',
    know: [
      'MIT App Inventor is a free, open-source web application. It was first provided by Google and is now looked after by MIT, the Massachusetts Institute of Technology. It lets you make Android apps in a web browser.',
      'It has three key parts: the Component Designer, to choose components and set their properties; the Blocks Editor, to say how the components will work; and an Android phone or tablet, or the Android emulator, to run and test the app.',
      'It works in Google Chrome, Mozilla Firefox and Safari. The book uses Google Chrome.',
      'You need a Google account to sign in. This practice studio signs in a pretend account for you.',
      'The Component Designer has four areas: the Palette, the Viewer, the Components list and Properties.'
    ],
    steps: [
      {
        scene: 'browser', where: 'address', title: 'Open App Inventor',
        body: 'Type a web address in the address bar and press Enter to open that site.',
        action: 'Type www.appinventor.mit.edu in the practice address bar.',
        hint: 'Type www.appinventor.mit.edu exactly, with dots between the parts.',
        input: { placeholder: 'Web address', example: 'www.appinventor.mit.edu',
          accept: ['www.appinventor.mit.edu', 'appinventor.mit.edu', 'www.appinventor.mit.edu/', 'appinventor.mit.edu/',
            'https://www.appinventor.mit.edu', 'https://appinventor.mit.edu', 'http://www.appinventor.mit.edu', 'http://appinventor.mit.edu'] },
        build: 'home',
        result: 'The home page of App Inventor appears.'
      },
      {
        scene: 'browser', where: 'page', title: 'Start making apps',
        body: 'The home page has a button that takes you into App Inventor.',
        action: 'Start making an app.',
        hint: 'Look for the orange button on the page itself.',
        controls: [ { label: 'Back', value: 'back' }, { label: 'Create Apps!', value: 'create' }, { label: 'New tab', value: 'tab' } ],
        correct: 'create', build: 'signin',
        result: 'The Google Sign in page appears.'
      },
      {
        scene: 'browser', where: 'page', title: 'Sign in',
        body: 'On a real computer you type your own username and password here. In this practice studio the pretend account is already filled in.',
        action: 'Sign in with the practice account.',
        hint: 'The account already exists, so you do not need a new one.',
        controls: [ { label: 'Create account', value: 'create' }, { label: 'Sign in', value: 'signin' } ],
        correct: 'signin', build: 'welcome',
        result: 'The Welcome to MIT App Inventor page appears.'
      },
      {
        scene: 'browser', where: 'page', title: 'Go past the welcome page',
        body: 'The welcome page appears once. Move on to App Inventor itself.',
        action: 'Go on to the next page.',
        hint: 'Choose the button that moves forward.',
        controls: [ { label: 'Back', value: 'back' }, { label: 'Next', value: 'next' } ],
        correct: 'next', build: 'started',
        result: 'App Inventor opens. You have no projects yet.'
      },
      {
        scene: 'designer', where: 'menu', title: 'Open the Projects menu',
        body: 'The menu bar at the top has Projects, Connect, Build and Settings. A new app starts as a new project.',
        action: 'Open the menu for starting a project.',
        hint: 'A new app is a new project.',
        controls: [ { label: 'Projects', value: 'Projects' }, { label: 'Connect', value: 'Connect' }, { label: 'Build', value: 'Build' }, { label: 'Settings', value: 'Settings' } ],
        correct: 'Projects', build: 'projmenu',
        result: 'A menu appears.'
      },
      {
        scene: 'designer', where: 'dropdown', title: 'Start a new project',
        body: 'The Projects menu lists things you can do with projects.',
        action: 'Start a new project.',
        hint: 'You are not saving or deleting a project. You are starting one.',
        controls: [ { label: 'Start new project', value: 'new' }, { label: 'Move To Trash', value: 'trash' }, { label: 'Save project', value: 'save' } ],
        correct: 'new', build: 'newbox',
        result: 'The Create new App Inventor project box appears.'
      },
      {
        scene: 'designer', where: 'dialog', title: 'Name the project',
        body: 'Type a name for your project in the Project name box. The book’s app is called HelloWorld.',
        action: 'Type HelloWorld in the Project name box.',
        hint: 'Type HelloWorld as one word, with no space.',
        input: { placeholder: 'Project name', example: 'HelloWorld', accept: ['HelloWorld'] },
        build: 'named',
        result: 'The project name is HelloWorld.'
      },
      {
        scene: 'designer', where: 'dialog', title: 'Make the project',
        body: 'The box has two buttons. One makes the project, one closes the box.',
        action: 'Make the HelloWorld project.',
        hint: 'Cancel would close the box without making anything.',
        controls: [ { label: 'Cancel', value: 'cancel' }, { label: 'OK', value: 'ok' } ],
        correct: 'ok', build: 'project',
        result: 'App Inventor opens the Component Designer window.'
      },
      {
        scene: 'designer', where: 'areas', title: 'Find the phone screen',
        body: 'The Component Designer has four areas. The Palette holds components you can add. The Viewer shows your app’s phone screen. The Components list names what you added. Properties shows the settings of the chosen component.',
        action: 'Choose the area that shows your app’s phone screen.',
        hint: 'Look for the picture of a phone called Screen1.',
        controls: [ { label: 'Palette', value: 'Palette' }, { label: 'Viewer', value: 'Viewer' }, { label: 'Components list', value: 'Components' }, { label: 'Properties', value: 'Properties' } ],
        correct: 'Viewer',
        result: 'The Viewer shows Screen1, the phone screen of your app.'
      },
      {
        scene: 'designer', where: 'areas', title: 'Find the components to add',
        body: 'Components are the parts of an app, such as buttons and labels.',
        action: 'Choose the area that holds the components you can add.',
        hint: 'It lists Button, Label, TextBox and more.',
        controls: [ { label: 'Palette', value: 'Palette' }, { label: 'Viewer', value: 'Viewer' }, { label: 'Components list', value: 'Components' }, { label: 'Properties', value: 'Properties' } ],
        correct: 'Palette',
        result: 'The Palette holds components such as Button, Label and TextBox.'
      }
    ],
    quiz: [
      { q: 'Which part of App Inventor do you use to choose components and set their properties?',
        options: ['Component Designer', 'Blocks Editor', 'Android emulator'], answer: 0,
        why: 'The Component Designer is for choosing components and setting their properties.' },
      { q: 'Which part of App Inventor says how the components will work?',
        options: ['Component Designer', 'Blocks Editor', 'Viewer'], answer: 1,
        why: 'The Blocks Editor is where you say how the components will work.' },
      { q: 'You have no Android phone. How can you still test your app?',
        options: ['Use the Android emulator', 'Rename the project', 'Open the Palette'], answer: 0,
        why: 'Without an Android device, you can test your app with the Android emulator.' },
      { q: 'Which web address opens MIT App Inventor?',
        options: ['sites.google.com', 'www.appinventor.mit.edu', 'www.wikipedia.org'], answer: 1,
        why: 'App Inventor opens at www.appinventor.mit.edu.' },
      { q: 'In the Component Designer, which area shows the phone screen of your app?',
        options: ['Palette', 'Viewer', 'Properties'], answer: 1,
        why: 'The Viewer shows Screen1, your app’s phone screen.' }
    ]
  },
  {
    id: 5,
    title: 'Place the components',
    short: 'Component Designer',
    desc: 'Add a text box, a Welcome button and a label to the phone screen.',
    icon: 'layout',
    color: 'mint',
    goal: 'Place a TextBox, a Button named WelcomeButton that shows Welcome, and a Label on the phone screen.',
    know: [
      'Your HelloWorld app has five components: TextBox, Button, Label, TextToSpeech and Image.',
      'A TextBox is used to type text. A Button starts an action. A Label shows text on the screen.',
      'TextBox, Button, Label and Image are in the User Interface drawer of the Palette. TextToSpeech is in the Media drawer.',
      'In App Inventor you drag a component from the Palette to the Viewer. In this practice studio, clicking the component places it.',
      'In the book’s app the button is called WelcomeButton, and it shows the word Welcome.'
    ],
    steps: [
      {
        scene: 'designer', where: 'palette-groups', title: 'Open a drawer',
        body: 'The Palette keeps components in drawers. TextBox, Button and Label are in the User Interface drawer.',
        action: 'Open the User Interface drawer.',
        hint: 'Buttons, labels and text boxes are what the user sees and uses: the user interface.',
        controls: [ { label: 'User Interface', value: 'ui' }, { label: 'Layout', value: 'layout' }, { label: 'Media', value: 'media' } ],
        correct: 'ui', build: 'ui',
        result: 'The User Interface drawer opens and shows its components.'
      },
      {
        scene: 'designer', where: 'palette', title: 'Add a text box',
        body: 'A TextBox lets the person using the app type text.',
        action: 'Place a TextBox on the phone screen.',
        hint: 'Find TextBox in the open drawer.',
        controls: [ { label: 'Button', value: 'Button' }, { label: 'Image', value: 'Image' }, { label: 'Label', value: 'Label' }, { label: 'TextBox', value: 'TextBox' } ],
        correct: 'TextBox', build: 'textbox',
        result: 'TextBox1 appears in the Viewer and in the Components list.'
      },
      {
        scene: 'designer', where: 'palette', title: 'Add a button',
        body: 'A Button starts an action when it is pressed.',
        action: 'Place a Button on the phone screen.',
        hint: 'Find Button in the open drawer.',
        controls: [ { label: 'Button', value: 'Button' }, { label: 'Image', value: 'Image' }, { label: 'Label', value: 'Label' }, { label: 'TextBox', value: 'TextBox' } ],
        correct: 'Button', build: 'button',
        result: 'Button1 appears under TextBox1.'
      },
      {
        scene: 'designer', where: 'components', title: 'Choose the button',
        body: 'To change a component, first choose it in the Components list. Its settings then show in Properties.',
        action: 'Choose Button1 in the Components list.',
        hint: 'Screen1 is the whole screen. TextBox1 is the text box.',
        controls: [ { label: 'Screen1', value: 'Screen1' }, { label: 'TextBox1', value: 'TextBox1' }, { label: 'Button1', value: 'Button1' } ],
        correct: 'Button1', build: 'selbtn',
        result: 'Button1 is chosen. Its settings now show in Properties.'
      },
      {
        scene: 'designer', where: 'rename', title: 'Name the button',
        body: 'A clear name tells you what a component is for. The Rename button under the Components list opens a box for the new name.',
        action: 'Rename Button1 to WelcomeButton.',
        hint: 'Type WelcomeButton as one word, with no space.',
        input: { placeholder: 'New name', example: 'WelcomeButton', accept: ['WelcomeButton'] },
        build: 'btnname',
        result: 'The button is now called WelcomeButton.'
      },
      {
        scene: 'designer', where: 'properties', field: 'Text', title: 'Change the button’s words',
        body: 'The Text property is the words shown on the button.',
        action: 'Make the button show the word Welcome.',
        hint: 'Type Welcome in the Text box of Properties.',
        input: { placeholder: 'Text', example: 'Welcome', accept: ['Welcome'] },
        build: 'btntext',
        result: 'The button on the phone screen now says Welcome.'
      },
      {
        scene: 'designer', where: 'palette', title: 'Add a label',
        body: 'A Label shows text on the screen. Your app will show its message here.',
        action: 'Place a Label on the phone screen.',
        hint: 'Find Label in the open drawer.',
        controls: [ { label: 'Button', value: 'Button' }, { label: 'Image', value: 'Image' }, { label: 'Label', value: 'Label' }, { label: 'TextBox', value: 'TextBox' } ],
        correct: 'Label', build: 'label',
        result: 'Label1 appears under the button.'
      }
    ],
    quiz: [
      { q: 'Which component lets the person using the app type their name?',
        options: ['Label', 'TextBox', 'Button'], answer: 1,
        why: 'A TextBox is used to enter text.' },
      { q: 'Which component shows text on the screen?',
        options: ['Label', 'Button', 'TextToSpeech'], answer: 0,
        why: 'A Label is used to show text on the screen.' },
      { q: 'Which component starts an action when it is pressed?',
        options: ['TextBox', 'Label', 'Button'], answer: 2,
        why: 'A Button is used to start an action.' },
      { q: 'In which Palette drawer is the Label?',
        options: ['User Interface', 'Media', 'Layout'], answer: 0,
        why: 'TextBox, Button, Label and Image are all in the User Interface drawer.' },
      { q: 'You want to change the word shown on a button. Where do you change it?',
        options: ['In its Text property', 'In the Palette', 'In the address bar'], answer: 0,
        why: 'The Text property in Properties sets the words on the button.' }
    ]
  },
  {
    id: 6,
    title: 'Add speech and a picture',
    short: 'Media',
    desc: 'Add the TextToSpeech tool and a welcome picture to the app.',
    icon: 'media',
    color: 'lilac',
    goal: 'Add TextToSpeech, and an Image that shows an uploaded picture.',
    know: [
      'TextToSpeech lets your Android device speak text out loud. It is in the Media drawer.',
      'TextToSpeech does not show on the phone screen. It goes under Non-visible components, because it is a tool the app uses, not something you see.',
      'An Image makes the app look better. It is in the User Interface drawer.',
      'To show a picture, upload a picture file, then choose it in the Image’s Picture property.',
      'Upload a small picture. A big picture covers the whole screen.'
    ],
    steps: [
      {
        scene: 'designer', where: 'palette-groups', title: 'Open the Media drawer',
        body: 'Sound, speech and pictures are kept in the Media drawer.',
        action: 'Open the Media drawer.',
        hint: 'Speech is a kind of media.',
        controls: [ { label: 'User Interface', value: 'ui' }, { label: 'Layout', value: 'layout' }, { label: 'Media', value: 'media' } ],
        correct: 'media', build: 'media',
        result: 'The Media drawer opens.'
      },
      {
        scene: 'designer', where: 'palette', title: 'Add speech',
        body: 'TextToSpeech turns text into spoken words.',
        action: 'Place the component that speaks text out loud.',
        hint: 'You want text turned into speech, not speech turned into text.',
        controls: [ { label: 'Player', value: 'Player' }, { label: 'SpeechRecognizer', value: 'SpeechRecognizer' }, { label: 'TextToSpeech', value: 'TextToSpeech' } ],
        correct: 'TextToSpeech', build: 'tts',
        result: 'TextToSpeech1 does not appear on the phone screen. It drops under Non-visible components.'
      },
      {
        scene: 'designer', where: 'palette-groups', title: 'Back to User Interface',
        body: 'The Image component is in the User Interface drawer.',
        action: 'Open the User Interface drawer.',
        hint: 'Image is with Button, Label and TextBox.',
        controls: [ { label: 'User Interface', value: 'ui' }, { label: 'Layout', value: 'layout' }, { label: 'Media', value: 'media' } ],
        correct: 'ui', build: 'ui2',
        result: 'The User Interface drawer opens again.'
      },
      {
        scene: 'designer', where: 'palette', title: 'Add an image',
        body: 'An Image makes the app look better.',
        action: 'Place an Image on the phone screen.',
        hint: 'Find Image in the open drawer.',
        controls: [ { label: 'Button', value: 'Button' }, { label: 'Image', value: 'Image' }, { label: 'Label', value: 'Label' }, { label: 'TextBox', value: 'TextBox' } ],
        correct: 'Image', build: 'image',
        result: 'Image1 appears in the Viewer. It has no picture yet.'
      },
      {
        scene: 'designer', where: 'upload', panel: 'Upload File', title: 'Upload a picture',
        body: 'Upload File in the Media section opens a box for choosing a picture from your computer. A small picture fits the screen. A very large one covers the whole screen.',
        action: 'Choose the picture that will fit the phone screen.',
        hint: 'Pick the small picture.',
        controls: [ { label: 'poster.png (very large picture)', value: 'poster' }, { label: 'welcome.png (small picture)', value: 'welcome' } ],
        correct: 'welcome', build: 'upload',
        result: 'welcome.png is uploaded. Its name appears in the Media section.'
      },
      {
        scene: 'designer', where: 'components', title: 'Choose the image',
        body: 'To give the image its picture, first choose it in the Components list.',
        action: 'Choose Image1 in the Components list.',
        hint: 'You want the image component, not the label or the whole screen.',
        controls: [ { label: 'Screen1', value: 'Screen1' }, { label: 'Label1', value: 'Label1' }, { label: 'Image1', value: 'Image1' } ],
        correct: 'Image1', build: 'selimg',
        result: 'Image1 is chosen. Its settings now show in Properties.'
      },
      {
        scene: 'designer', where: 'properties', field: 'Picture', title: 'Show the picture',
        body: 'The Picture property says which uploaded picture the image shows.',
        action: 'Set Picture to the picture you uploaded.',
        hint: 'None means no picture. Choose the file you uploaded.',
        controls: [ { label: 'None', value: 'none' }, { label: 'welcome.png', value: 'welcome' } ],
        correct: 'welcome', build: 'picture',
        result: 'The picture appears in the Viewer.'
      }
    ],
    quiz: [
      { q: 'Where does TextToSpeech1 appear after you add it?',
        options: ['Under Non-visible components', 'In the middle of the phone screen', 'In the address bar'], answer: 0,
        why: 'TextToSpeech is not shown on the app’s screen, so it drops under Non-visible components.' },
      { q: 'Which Palette drawer holds TextToSpeech?',
        options: ['User Interface', 'Media', 'Layout'], answer: 1,
        why: 'TextToSpeech is in the Media drawer.' },
      { q: 'Why should you upload a small picture?',
        options: ['A big picture covers the whole screen', 'A small picture can speak', 'Big pictures cannot be uploaded'], answer: 0,
        why: 'The book warns that a bigger picture covers the whole screen.' },
      { q: 'You uploaded a picture. Which property of Image1 do you set to show it?',
        options: ['Picture', 'Text', 'Name'], answer: 0,
        why: 'The Picture property chooses which uploaded picture the image shows.' },
      { q: 'What does TextToSpeech let the device do?',
        options: ['Speak text out loud', 'Take a photo', 'Show a picture'], answer: 0,
        why: 'TextToSpeech enables your Android device to speak the text.' }
    ]
  },
  {
    id: 7,
    title: 'Make the button work',
    short: 'Blocks Editor',
    desc: 'Use blocks to tell the app what to do when Welcome is clicked.',
    icon: 'bolt',
    color: 'peach',
    goal: 'Build a block that sets the label’s text when WelcomeButton is clicked.',
    know: [
      'The Blocks Editor tells the components what to do and when to do it.',
      'Built-in Blocks are always there for any app. Component Blocks belong to the components you added. The Block Viewer is where you put blocks together.',
      'Trash deletes blocks you do not want. Backpack keeps copies of blocks to use later, even in another app.',
      'A block that starts with when runs when something happens, such as a button click. It is called an event handler.',
      'set Label1.Text to changes the words the label shows. join sticks pieces of text together into one piece.'
    ],
    steps: [
      {
        scene: 'blocks', where: 'tabs', title: 'Open the Blocks Editor',
        body: 'The Designer is for placing components. Blocks is for saying what they do.',
        action: 'Switch to the Blocks Editor.',
        hint: 'You want to work with blocks.',
        controls: [ { label: 'Designer', value: 'Designer' }, { label: 'Blocks', value: 'Blocks' } ],
        correct: 'Blocks', build: 'blocks',
        result: 'The Blocks Editor opens.'
      },
      {
        scene: 'blocks', where: 'parts', title: 'The place to build',
        body: 'The Blocks Editor has five main parts: Built-in Blocks, Component Blocks, the Block Viewer, Trash and Backpack.',
        action: 'Choose the place where you put blocks together.',
        hint: 'It is the big space in the middle.',
        controls: [ { label: 'Built-in Blocks', value: 'builtin' }, { label: 'Component Blocks', value: 'component' }, { label: 'Block Viewer', value: 'viewer' }, { label: 'Trash', value: 'trash' }, { label: 'Backpack', value: 'backpack' } ],
        correct: 'viewer',
        result: 'The Block Viewer is where you assemble the blocks for your app.'
      },
      {
        scene: 'blocks', where: 'list', title: 'Open the button’s blocks',
        body: 'Each component has its own drawer of blocks. Something must happen when WelcomeButton is clicked.',
        action: 'Open the blocks for WelcomeButton.',
        hint: 'Click the button’s name in the list.',
        controls: [ { label: 'TextBox1', value: 'TextBox1' }, { label: 'WelcomeButton', value: 'WelcomeButton' }, { label: 'Label1', value: 'Label1' } ],
        correct: 'WelcomeButton',
        result: 'The WelcomeButton drawer opens with its blocks.'
      },
      {
        scene: 'blocks', where: 'drawer', drawer: 'WelcomeButton', title: 'Choose the click block',
        body: 'Your app should do something when the button is clicked.',
        action: 'Choose the block that runs when WelcomeButton is clicked.',
        hint: 'A click is a quick tap. A long click is pressing and holding.',
        controls: [ { label: 'when WelcomeButton.Click do', value: 'click', kind: 'event' }, { label: 'when WelcomeButton.LongClick do', value: 'long', kind: 'event' }, { label: 'when WelcomeButton.GotFocus do', value: 'focus', kind: 'event' } ],
        correct: 'click', build: 'when',
        result: 'The when WelcomeButton.Click block is in the Block Viewer. It is an event handler: it runs when the button is clicked.'
      },
      {
        scene: 'blocks', where: 'list', title: 'Open the label’s blocks',
        body: 'When the button is clicked, the label should show a message.',
        action: 'Open the blocks for Label1.',
        hint: 'The label is the component that shows the message.',
        controls: [ { label: 'TextBox1', value: 'TextBox1' }, { label: 'WelcomeButton', value: 'WelcomeButton' }, { label: 'Label1', value: 'Label1' } ],
        correct: 'Label1',
        result: 'The Label1 drawer opens.'
      },
      {
        scene: 'blocks', where: 'drawer', drawer: 'Label1', title: 'Choose the set block',
        body: 'A set block changes a setting. Text is the setting for the words a label shows.',
        action: 'Choose the block that changes the words Label1 shows.',
        hint: 'You want to set the Text, not read it and not hide the label.',
        controls: [ { label: 'Label1.Text', value: 'get', kind: 'get' }, { label: 'set Label1.Text to', value: 'set', kind: 'set' }, { label: 'set Label1.Visible to', value: 'visible', kind: 'set' } ],
        correct: 'set', build: 'setloose',
        result: 'The set Label1.Text to block appears in the Block Viewer.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Snap it into place',
        body: 'Blocks inside the do gap of the when block run when the button is clicked.',
        action: 'Snap set Label1.Text to into the when WelcomeButton.Click block.',
        hint: 'It must go inside the when block, in its do gap.',
        controls: [ { label: 'Snap above the when block', value: 'above' }, { label: 'Snap into the do gap', value: 'do' } ],
        correct: 'do', build: 'set',
        result: 'The set block clicks into place. It will run when the button is clicked.'
      },
      {
        scene: 'blocks', where: 'list', title: 'Open the Text blocks',
        body: 'The label needs a message made of pieces of text. Text is one of the Built-in Blocks.',
        action: 'Open the Text drawer in Built-in Blocks.',
        hint: 'The message is text.',
        controls: [ { label: 'Control', value: 'Control' }, { label: 'Logic', value: 'Logic' }, { label: 'Math', value: 'Math' }, { label: 'Text', value: 'Text' } ],
        correct: 'Text',
        result: 'The Text drawer opens.'
      },
      {
        scene: 'blocks', where: 'drawer', drawer: 'Text', title: 'Choose join',
        body: 'join sticks pieces of text together into one piece of text.',
        action: 'Choose the block that sticks pieces of text together.',
        hint: 'Its name means to put things together.',
        controls: [ { label: 'length', value: 'length', kind: 'text' }, { label: 'join', value: 'join', kind: 'text' }, { label: 'is empty', value: 'empty', kind: 'text' } ],
        correct: 'join', build: 'joinloose',
        result: 'The join block appears in the Block Viewer.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Connect join to the label',
        body: 'The to gap of set Label1.Text says what words the label will show.',
        action: 'Snap join into set Label1.Text to.',
        hint: 'join gives words, so it goes in the gap after to.',
        controls: [ { label: 'Snap into the to gap', value: 'to' }, { label: 'Snap into the do gap, under the set block', value: 'under' } ],
        correct: 'to', build: 'join',
        result: 'join is connected to set Label1.Text to. It has two gaps for now.'
      }
    ],
    quiz: [
      { q: 'What does a when block do?',
        options: ['Runs its blocks when something happens, such as a click', 'Deletes blocks you do not want', 'Keeps blocks for another app'], answer: 0,
        why: 'A when block is an event handler. It runs when something happens, such as a button click.' },
      { q: 'Which part of the Blocks Editor deletes blocks you do not want?',
        options: ['Backpack', 'Trash', 'Block Viewer'], answer: 1,
        why: 'Trash is used for deleting unwanted blocks.' },
      { q: 'Which part keeps copies of blocks so you can use them in another app?',
        options: ['Backpack', 'Trash', 'Built-in Blocks'], answer: 0,
        why: 'Backpack keeps a copy of your blocks, even after you leave App Inventor.' },
      { q: 'What does the join block do?',
        options: ['Sticks pieces of text together into one', 'Speaks text out loud', 'Adds a new button'], answer: 0,
        why: 'join appends all of its inputs to make a single piece of text.' },
      { q: 'Which block changes the words a label shows?',
        options: ['when WelcomeButton.Click', 'Label1.Text', 'set Label1.Text to'], answer: 2,
        why: 'A set block changes a setting. set Label1.Text to changes the label’s words.' }
    ]
  },
  {
    id: 8,
    title: 'Build the message',
    short: 'Text blocks',
    desc: 'Make join say Hello, the typed name, and How are you!!',
    icon: 'blocks',
    color: 'mint',
    goal: 'Give join three pieces: Hello, the name from the text box, and How are you!!',
    know: [
      'The message has three pieces: Hello, the name typed in the text box, and How are you!! So join needs three gaps.',
      'The blue setting icon on join opens a balloon where you add one more gap.',
      'A text block, also called a string, holds letters and other characters. You type its words inside it.',
      'Right-click a block and choose Duplicate to make a copy of it.',
      'TextBox1.Text gives whatever the person typed in the text box.',
      'join puts pieces right next to each other. A space after Hello and a comma before How keep the words apart.'
    ],
    steps: [
      {
        scene: 'blocks', where: 'mutator', panel: 'join block', title: 'Add a third gap',
        body: 'join has two gaps, but the message has three pieces.',
        action: 'Give join a third gap.',
        hint: 'The blue setting icon on join changes how many gaps it has.',
        controls: [ { label: 'Blue setting icon', value: 'gear' }, { label: 'Trash', value: 'trash' }, { label: 'Backpack', value: 'backpack' } ],
        correct: 'gear', build: 'join3',
        result: 'In the balloon, a third string was snapped under the two strings. join now has three gaps.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Start with a text block',
        body: 'From the Text drawer you took an empty text block. The message starts with Hello, so this block goes first.',
        action: 'Snap the text block into the first gap of join.',
        hint: 'Hello comes at the start of the message.',
        controls: [ { label: 'Snap into the first gap', value: 'gap1' }, { label: 'Snap into the second gap', value: 'gap2' }, { label: 'Snap into the third gap', value: 'gap3' } ],
        correct: 'gap1', build: 'str1',
        result: 'The text block sits in the first gap.'
      },
      {
        scene: 'blocks', where: 'context', panel: 'Right-click menu', title: 'Copy the text block',
        body: 'The message also ends with text. You can copy the text block instead of fetching a new one.',
        action: 'Make a copy of the text block.',
        hint: 'Duplicate makes a copy.',
        controls: [ { label: 'Add Comment', value: 'comment' }, { label: 'Duplicate', value: 'duplicate' }, { label: 'Delete Block', value: 'delete' } ],
        correct: 'duplicate', build: 'duploose',
        result: 'A copy of the text block appears.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Place the copy',
        body: 'The middle gap will hold the typed name. The end of the message goes last.',
        action: 'Snap the copy into the gap for the end of the message.',
        hint: 'The end of the message goes in the last gap.',
        controls: [ { label: 'Snap into the second gap', value: 'gap2' }, { label: 'Snap into the third gap', value: 'gap3' } ],
        correct: 'gap3', build: 'str3',
        result: 'The copy sits in the third gap.'
      },
      {
        scene: 'blocks', where: 'str1', title: 'Type Hello',
        body: 'join puts its pieces right next to each other and adds nothing between them. So the space after Hello must be inside this text block, or Hello will touch the name.',
        action: 'Type Hello and then one space in the first text block.',
        hint: 'Type Hello, then press the space bar once. Without the space the message reads Hellostudents.',
        input: { placeholder: 'First text block', example: 'Hello ', accept: ['Hello '], exact: true },
        build: 'hello',
        result: 'The first text block holds Hello followed by one space.'
      },
      {
        scene: 'blocks', where: 'str3', title: 'Type the ending',
        body: 'The message ends with How are you!! A comma and a space go in front of How so the words stay apart.',
        action: 'Type How are you!! in the last text block.',
        hint: 'Start with a comma and a space, then How are you!! with two exclamation marks.',
        input: { placeholder: 'Last text block', example: ', How are you!!', accept: [', How are you!!'], exact: true },
        build: 'howru',
        result: 'The last text block says ", How are you!!".'
      },
      {
        scene: 'blocks', where: 'list', title: 'Open the text box’s blocks',
        body: 'The middle of the message is the name typed in the text box.',
        action: 'Open the blocks for TextBox1.',
        hint: 'The name is typed in the text box.',
        controls: [ { label: 'TextBox1', value: 'TextBox1' }, { label: 'WelcomeButton', value: 'WelcomeButton' }, { label: 'Label1', value: 'Label1' } ],
        correct: 'TextBox1',
        result: 'The TextBox1 drawer opens.'
      },
      {
        scene: 'blocks', where: 'drawer', drawer: 'TextBox1', title: 'Choose the typed text',
        body: 'TextBox1.Text gives the text the person typed in the text box.',
        action: 'Choose the block that gives what was typed.',
        hint: 'You want to read what was typed, not change it.',
        controls: [ { label: 'set TextBox1.Text to', value: 'set', kind: 'set' }, { label: 'TextBox1.Text', value: 'get', kind: 'get' }, { label: 'TextBox1.Hint', value: 'hint', kind: 'get' } ],
        correct: 'get', build: 'tbloose',
        result: 'The TextBox1.Text block appears in the Block Viewer.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Put the name in the middle',
        body: 'Hello is first and How are you!! is last. The name goes between them.',
        action: 'Snap TextBox1.Text into the empty gap of join.',
        hint: 'The first and third gaps are already full.',
        controls: [ { label: 'Snap into the first gap', value: 'gap1' }, { label: 'Snap into the second gap', value: 'gap2' }, { label: 'Snap into the third gap', value: 'gap3' } ],
        correct: 'gap2', build: 'tbtext',
        result: 'join now makes one message: Hello, the typed name, then How are you!!'
      }
    ],
    quiz: [
      { q: 'Why does join need three gaps in this app?',
        options: ['The message has three pieces', 'The app has three screens', 'The button is clicked three times'], answer: 0,
        why: 'Hello, the typed name and How are you!! are three pieces, so join needs three gaps.' },
      { q: 'How do you make a copy of a block?',
        options: ['Right-click it and choose Duplicate', 'Drag it to the Trash', 'Open the Designer'], answer: 0,
        why: 'Duplicate, in the right-click menu, makes a copy of a block.' },
      { q: 'Which block gives the name typed in the text box?',
        options: ['set TextBox1.Text to', 'TextBox1.Text', 'Label1.Text'], answer: 1,
        why: 'TextBox1.Text gives what the person typed in TextBox1.' },
      { q: 'join gets the pieces "Hi", "Mona" and "!" with no spaces in them. What does it make?',
        options: ['HiMona!', 'Hi Mona !', 'Hi, Mona!'], answer: 0,
        why: 'join puts the pieces right next to each other, with nothing added between them.' },
      { q: 'What can a text block (string) hold?',
        options: ['Letters and other characters', 'Only pictures', 'Only buttons'], answer: 0,
        why: 'A string block contains characters, such as letters, spaces and marks.' }
    ]
  },
  {
    id: 9,
    title: 'Speak and run the app',
    short: 'Run the app',
    desc: 'Make the app speak, connect a phone and run HelloWorld.',
    icon: 'rocket',
    color: 'lilac',
    goal: 'Make the message spoken too, then run the app on a connected phone.',
    know: [
      'call TextToSpeech1.Speak message makes the phone or device speak out the text.',
      'Put it inside the when WelcomeButton.Click block, under set Label1.Text, so it runs when the button is clicked.',
      'A copy of the join block gives Speak the same message as the label.',
      'To test on an Android phone, install MIT AI2 Companion from the Play Store. In App Inventor choose Connect, then AI Companion. On the phone, scan the QR code or type the 6-character code. The code is made of letters, even where a book calls it a six-digit code.',
      'The phone needs an Internet connection to connect. Once it is connected, changes you make in App Inventor show on the phone straight away.',
      'Then type a name in the text box and tap Welcome. The app shows the message Hello, the name, How are you!! and says it out loud.'
    ],
    steps: [
      {
        scene: 'blocks', where: 'list', title: 'Open the speech blocks',
        body: 'The app should also say the message out loud.',
        action: 'Open the blocks for the speaking component.',
        hint: 'Which component turns text into speech?',
        controls: [ { label: 'Label1', value: 'Label1' }, { label: 'TextToSpeech1', value: 'TextToSpeech1' }, { label: 'Image1', value: 'Image1' } ],
        correct: 'TextToSpeech1',
        result: 'The TextToSpeech1 drawer opens.'
      },
      {
        scene: 'blocks', where: 'drawer', drawer: 'TextToSpeech1', title: 'Choose Speak',
        body: 'A call block tells a component to do something now. Speak says a message out loud.',
        action: 'Choose the block that speaks a message.',
        hint: 'Look for Speak.',
        controls: [ { label: 'when TextToSpeech1.AfterSpeaking', value: 'after', kind: 'event' }, { label: 'call TextToSpeech1.Speak message', value: 'speak', kind: 'call' }, { label: 'TextToSpeech1.Language', value: 'lang', kind: 'get' } ],
        correct: 'speak', build: 'speakloose',
        result: 'The call TextToSpeech1.Speak block appears in the Block Viewer.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Run it on the click',
        body: 'Blocks inside the when block run when the button is clicked. Blocks outside it do not.',
        action: 'Snap Speak where it will run when WelcomeButton is clicked.',
        hint: 'It must be inside the when block, under the set block.',
        controls: [ { label: 'Snap outside, below the when block', value: 'outside' }, { label: 'Snap inside, under set Label1.Text', value: 'under' } ],
        correct: 'under', build: 'speak',
        result: 'The Speak block is inside the button block, so it runs when the button is clicked.'
      },
      {
        scene: 'blocks', where: 'context', panel: 'Right-click menu on join', title: 'Copy the message',
        body: 'Speak needs the same message as the label. Copy the join block with all three pieces.',
        action: 'Make a copy of the join block.',
        hint: 'Duplicate makes a copy.',
        controls: [ { label: 'Delete Block', value: 'delete' }, { label: 'Duplicate', value: 'duplicate' }, { label: 'Add Comment', value: 'comment' } ],
        correct: 'duplicate', build: 'joincopy',
        result: 'A copy of join with all three pieces appears.'
      },
      {
        scene: 'blocks', where: 'slots', title: 'Give Speak its message',
        body: 'The label’s gap is already full. Speak still needs a message.',
        action: 'Snap the copy of join into the Speak block.',
        hint: 'Look for the message gap on the Speak block.',
        controls: [ { label: 'Snap into the to gap of set Label1.Text', value: 'to' }, { label: 'Snap into the message gap of Speak', value: 'msg' } ],
        correct: 'msg', build: 'join2',
        result: 'Now whatever the label shows is also spoken.'
      },
      {
        scene: 'blocks', where: 'menu', title: 'Get ready to connect',
        body: 'You test the app on an Android phone that has MIT AI2 Companion installed from the Play Store.',
        action: 'Open the menu for connecting a phone.',
        hint: 'You want to connect.',
        controls: [ { label: 'Projects', value: 'Projects' }, { label: 'Connect', value: 'Connect' }, { label: 'Build', value: 'Build' }, { label: 'Settings', value: 'Settings' } ],
        correct: 'Connect', build: 'connmenu',
        result: 'The Connect menu opens.'
      },
      {
        scene: 'blocks', where: 'dropdown', title: 'Connect to the Companion',
        body: 'AI Companion links App Inventor to the Companion app on your phone.',
        action: 'Connect to the Companion app.',
        hint: 'The phone app is called MIT AI2 Companion.',
        controls: [ { label: 'AI Companion', value: 'ai' }, { label: 'Emulator', value: 'emulator' }, { label: 'USB', value: 'usb' } ],
        correct: 'ai', build: 'companion',
        result: 'The Connect to Companion box shows a QR code and a 6-character code.'
      },
      {
        scene: 'phone', where: 'code', title: 'Connect the phone',
        body: 'On the phone, open MIT AI2 Companion. You can scan the QR code, or type the code shown on the computer.',
        action: 'Type the code from the computer screen into the phone.',
        hint: 'Copy the six letters exactly as the computer shows them: bxqmle.',
        input: { placeholder: '6-character code', example: 'bxqmle', accept: ['bxqmle'] },
        build: 'connected',
        result: 'The phone is connected. HelloWorld runs on it.'
      },
      {
        scene: 'phone', where: 'textbox', title: 'Type a name',
        body: 'On the phone you use your finger to tap. Tapping the text box brings up a keyboard.',
        action: 'Type a name in the text box, such as your own name.',
        hint: 'Type any name.',
        input: { placeholder: 'Type a name', example: 'students' },
        change: { key: 'runName', value: '$input' }, build: 'typed',
        result: 'The name is in the text box.'
      },
      {
        scene: 'phone', where: 'phone', speak: true, title: 'Tap Welcome',
        body: 'The blocks run when the button is clicked or tapped.',
        action: 'Tap the button that runs your blocks.',
        hint: 'Your blocks start with when WelcomeButton.Click.',
        controls: [ { label: 'Text box', value: 'textbox' }, { label: 'Welcome', value: 'welcome' }, { label: 'Picture', value: 'picture' } ],
        correct: 'welcome', build: 'tapped',
        result: 'The label shows the message, and the phone says it out loud.'
      }
    ],
    quiz: [
      { q: 'Where must the Speak block go so that it runs when the button is clicked?',
        options: ['Inside the when WelcomeButton.Click block', 'Below the when block, outside it', 'In the Backpack'], answer: 0,
        why: 'Blocks inside the when block run when the button is clicked.' },
      { q: 'Which app do you install on the Android phone to test your app?',
        options: ['MIT AI2 Companion', 'Google Sites', 'A calculator'], answer: 0,
        why: 'You install MIT AI2 Companion from the Play Store.' },
      { q: 'In App Inventor, which menu has AI Companion?',
        options: ['Projects', 'Connect', 'Build'], answer: 1,
        why: 'Connect, then AI Companion, shows the QR code and the code.' },
      { q: 'Someone types Ravi in the text box and taps Welcome. What does the label show?',
        options: ['Welcome', 'Ravi', 'Hello Ravi, How are you!!'], answer: 2,
        why: 'join makes Hello, then the typed name, then , How are you!!' },
      { q: 'What are two ways to connect the phone to App Inventor?',
        options: ['Scan the QR code or type the code', 'Rename the project or upload a picture', 'Open the Trash or the Backpack'], answer: 0,
        why: 'In MIT AI2 Companion you can scan the QR code or type the code shown on the computer.' }
    ]
  }
);
