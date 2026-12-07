// Course 2, lessons 1-3: facts about apps (IT PLANET-8, PM Publishers, pages 99-101).
(window.appLessons ||= []).push(
  {
    id: 1,
    title: 'Apps and app stores',
    short: 'What apps are',
    desc: 'Learn what an app is, where apps come from, and the two systems most phones run.',
    icon: 'phone',
    color: 'peach',
    goal: 'Tell an app store from an operating system, and iOS from Android.',
    know: [
      'An app, also called application software, is a set of programs that helps people get work done or do personal tasks. It can run on a mobile phone, a computer, or any electronic device that connects to the Internet.',
      'App is a short, modern name for application.',
      'An app store is a place to get apps. Some apps are free; others must be bought. Apple’s App Store and Google’s Play Store are two popular app stores.',
      'An operating system is the main software that runs a phone or a computer. Most mobile phones run iOS or Android.',
      'iOS is made by Apple and is used only on Apple’s own iPhones and iPads. Android is made by Google and is used on many smartphones and tablet computers.'
    ],
    steps: [
      {
        scene: 'sort', title: 'What app is short for',
        body: 'App is a modern, short name for a longer word.',
        action: 'Sort the card: which word is app short for?',
        card: 'app',
        hint: 'Apps are also called application software.',
        controls: [
          { label: 'Apple', value: 'apple' }, { label: 'Application', value: 'application' },
          { label: 'Appearance', value: 'appearance' }
        ], correct: 'application',
        result: 'App is short for application.'
      },
      {
        scene: 'sort', title: 'A place to get apps',
        body: 'An app store is a place where you download apps. Some apps are free; some must be bought.',
        action: 'Sort the card: is it an app store or an operating system?',
        card: 'Apple’s App Store',
        hint: 'People download apps from it.',
        controls: [ { label: 'App store', value: 'store' }, { label: 'Operating system', value: 'os' } ],
        correct: 'store',
        result: 'Apple’s App Store is an app store. People get apps from it.'
      },
      {
        scene: 'sort', title: 'The software that runs the phone',
        body: 'An operating system is the main software that runs a phone. Most phones run iOS or Android.',
        action: 'Sort the card: is it an app store or an operating system?',
        card: 'Android',
        hint: 'Android runs the whole phone. You do not download apps from it.',
        controls: [ { label: 'App store', value: 'store' }, { label: 'Operating system', value: 'os' } ],
        correct: 'os',
        result: 'Android is an operating system. It runs the phone.'
      },
      {
        scene: 'sort', title: 'Another app store',
        body: 'Google has an app store too.',
        action: 'Sort the card: is it an app store or an operating system?',
        card: 'Google’s Play Store',
        hint: 'It has Store in its name. People download apps from it.',
        controls: [ { label: 'App store', value: 'store' }, { label: 'Operating system', value: 'os' } ],
        correct: 'store',
        result: 'Google’s Play Store is an app store.'
      },
      {
        scene: 'sort', title: 'Who makes iOS',
        body: 'Each operating system is made by one company.',
        action: 'Sort the card: which company makes it?',
        card: 'iOS',
        hint: 'iOS runs on iPhones and iPads.',
        controls: [ { label: 'Made by Apple', value: 'apple' }, { label: 'Made by Google', value: 'google' } ],
        correct: 'apple',
        result: 'iOS is made and supported by Apple.'
      },
      {
        scene: 'sort', title: 'Who makes Android',
        body: 'The other operating system comes from a different company.',
        action: 'Sort the card: which company makes it?',
        card: 'Android',
        hint: 'The company that makes the Play Store also makes Android.',
        controls: [ { label: 'Made by Apple', value: 'apple' }, { label: 'Made by Google', value: 'google' } ],
        correct: 'google',
        result: 'Android is made by Google.'
      },
      {
        scene: 'sort', title: 'Only on Apple devices',
        body: 'One operating system is used only on the company’s own devices.',
        action: 'Sort the card: which operating system is it?',
        card: 'Used only on iPhones and iPads',
        hint: 'iPhones and iPads are made by Apple.',
        controls: [ { label: 'iOS', value: 'ios' }, { label: 'Android', value: 'android' } ],
        correct: 'ios',
        result: 'iOS is used only on Apple’s own iPhones and iPads.'
      },
      {
        scene: 'sort', title: 'On many phones',
        body: 'The other operating system is found on phones and tablets from many makers.',
        action: 'Sort the card: which operating system is it?',
        card: 'Widely used on smartphones and tablet computers',
        hint: 'This one is not kept to one company’s devices.',
        controls: [ { label: 'iOS', value: 'ios' }, { label: 'Android', value: 'android' } ],
        correct: 'android',
        result: 'Android is widely used on smartphones and tablet computers.'
      }
    ],
    quiz: [
      { q: 'Riya wants a free drawing app for her phone. Where can she download it?',
        options: ['From an app store', 'From the operating system', 'From the phone’s camera'], answer: 0,
        why: 'Apps are downloaded from an app store. Some are free and some must be bought.' },
      { q: 'Which of these is an operating system?',
        options: ['Google’s Play Store', 'Android', 'Apple’s App Store'], answer: 1,
        why: 'Android runs the phone. The two stores are places to get apps.' },
      { q: 'Which company makes iOS?',
        options: ['Google', 'Apple', 'MIT'], answer: 1,
        why: 'iOS is developed and supported by Apple.' },
      { q: 'Arjun’s tablet is not made by Apple. Which operating system can it not run?',
        options: ['iOS', 'Android', 'Neither of them'], answer: 0,
        why: 'iOS is used only on Apple’s own iPhones and iPads.' },
      { q: 'What is an app?',
        options: ['A program that helps you do a task on a device', 'A shop that sells phones', 'A cable that joins a phone to the Internet'], answer: 0,
        why: 'An app is application software: programs that help you get work done or do personal tasks.' }
    ]
  },
  {
    id: 2,
    title: 'Native, web and hybrid apps',
    short: 'Types of apps',
    desc: 'Sort apps into the three types by how they are made and used.',
    icon: 'layers',
    color: 'mint',
    goal: 'Tell a native app, a web app and a hybrid app apart by what each can do.',
    know: [
      'Apps are divided into three types: native apps, web apps and hybrid apps.',
      'A native app is made for one platform, such as iOS or Android, and cannot be used on another; besides iOS and Android, there are native apps for Windows phone and Blackberry. It is downloaded from an app store and installed on the device. It is fast and reliable, can work even without the Internet, and can use phone features such as the camera, microphone, compass and address book. Most apps on a phone are native apps.',
      'A web app is a website that feels like an app. It is not in an app store. It is kept on a web server and opened in a web browser on any device with an Internet connection. Web apps are made with HTML, CSS and JavaScript.',
      'A website mostly gives information; a web app helps you do a task. Wikipedia is a website. Facebook, used in a web browser, is a web app.',
      'A hybrid app mixes the two. It is built with HTML, CSS and JavaScript, like a web app, but it is installed from an app store, like a native app. The same code works on Android and iOS, and it can use the camera. It may not always be as fast or smooth as a native app.'
    ],
    steps: [
      {
        scene: 'sort', title: 'Made for one platform',
        body: 'Some apps are built for one platform only, such as only Android or only iOS.',
        action: 'Sort the card into the right type of app.',
        card: 'Made for one platform only, such as Android',
        hint: 'This type cannot be used on a platform other than its own.',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'native', result: 'A native app is made for one platform.'
      },
      {
        scene: 'sort', title: 'Opened in a browser',
        body: 'Some apps are never installed. You open them in a web browser.',
        action: 'Sort the card into the right type of app.',
        card: 'Opened in a web browser, not installed from an app store',
        hint: 'This type is really a website that works like an app.',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'web', result: 'A web app is opened in a web browser.'
      },
      {
        scene: 'sort', title: 'Web code, installed',
        body: 'HTML, CSS and JavaScript are the languages of web pages. Look at how the app reaches the phone, too.',
        action: 'Sort the card into the right type of app.',
        card: 'Built with HTML, CSS and JavaScript, then installed from an app store',
        hint: 'It is built like a web app but installed like a native app. That mix has its own name.',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'hybrid', result: 'A hybrid app uses web languages but is installed from an app store.'
      },
      {
        scene: 'sort', title: 'No Internet needed',
        body: 'Think about which type lives fully on the phone.',
        action: 'Sort the card into the right type of app.',
        card: 'Made for one platform; can work without the Internet',
        hint: 'A web app needs the Internet. Which type is installed and made for the phone itself?',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'native', result: 'Native apps are fast, reliable and can work without the Internet.'
      },
      {
        scene: 'sort', title: 'Any device online',
        body: 'Think about which type is kept on a web server.',
        action: 'Sort the card into the right type of app.',
        card: 'Used from any device that has an Internet connection',
        hint: 'It runs in a browser, so the device only needs the Internet.',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'web', result: 'Web apps are used from any device with an Internet connection.'
      },
      {
        scene: 'sort', title: 'One code, two systems',
        body: 'Some installed apps share one set of code across Android and iOS.',
        action: 'Sort the card into the right type of app.',
        card: 'Installed from an app store, and the same code runs on Android and iOS',
        hint: 'A native app is made for one platform. This one is installed but works on both.',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'hybrid', result: 'A hybrid app works on Android and iOS with the same code. This saves developers time and money.'
      },
      {
        scene: 'sort', title: 'Not always as smooth',
        body: 'Mixing web code with an installed app has a cost.',
        action: 'Sort the card into the right type of app.',
        card: 'May not always be as fast or smooth as a native app',
        hint: 'It is compared with a native app, so it is not one. It is installed, so it is not a web app.',
        controls: [ { label: 'Native app', value: 'native' }, { label: 'Web app', value: 'web' }, { label: 'Hybrid app', value: 'hybrid' } ],
        correct: 'hybrid', result: 'Hybrid apps may not always be as fast or smooth as native apps.'
      },
      {
        scene: 'sort', title: 'Website or web app',
        body: 'Both run in a browser. A website mostly gives information. A web app helps you do a task.',
        action: 'Sort the card: website or web app?',
        card: 'Wikipedia',
        hint: 'You go to Wikipedia to read information.',
        controls: [ { label: 'Website', value: 'site' }, { label: 'Web app', value: 'webapp' } ],
        correct: 'site', result: 'Wikipedia is a website. It gives information.'
      },
      {
        scene: 'sort', title: 'A web app you know',
        body: 'A web app lets you do things, such as post and chat.',
        action: 'Sort the card: website or web app?',
        card: 'Facebook, used in a web browser',
        hint: 'On Facebook you do things: post, chat and share.',
        controls: [ { label: 'Website', value: 'site' }, { label: 'Web app', value: 'webapp' } ],
        correct: 'webapp', result: 'Facebook in a browser is a web app. It lets you do things.'
      }
    ],
    quiz: [
      { q: 'Which type of app is built using HTML, CSS and JavaScript and opened through a browser?',
        options: ['Native app', 'Web app', 'Hybrid app'], answer: 1,
        why: 'A web app is made with HTML, CSS and JavaScript and is used in a web browser.' },
      { q: 'Which type of app combines features of both native and web apps?',
        options: ['Native app', 'Web app', 'Hybrid app'], answer: 2,
        why: 'A hybrid app is a combination of native and web app elements.' },
      { q: 'A game must keep working on a train with no Internet. Which type of app suits it best?',
        options: ['Web app', 'Native app', 'A website'], answer: 1,
        why: 'Native apps are installed on the device and can work even without the Internet.' },
      { q: 'Most of the apps on your mobile phone are of which type?',
        options: ['Native apps', 'Web apps', 'Hybrid apps'], answer: 0,
        why: 'The majority of the apps on a mobile device are native apps.' },
      { q: 'A company wants one set of code that runs on Android and iOS and is installed from app stores. What should it build?',
        options: ['A native app', 'A hybrid app', 'A website'], answer: 1,
        why: 'A hybrid app is installed from an app store and works on Android and iOS with the same code.' }
    ]
  },
  {
    id: 3,
    title: 'Apps for every need',
    short: 'App categories',
    desc: 'Sort well-known apps into categories by what they help people do.',
    icon: 'grid',
    color: 'lilac',
    goal: 'Put an app into its category by what it helps people do.',
    know: [
      'App stores sort apps into categories by what they help people do.',
      'Gaming apps: interactive play, such as Temple Run. Educational apps: learning, such as Duolingo and Khan Academy. Business apps: getting work done, such as Dropbox.',
      'Social networking apps connect people who share the same interests, such as Instagram and LinkedIn. Communication apps help people exchange information, such as Zoom and Telegram.',
      'Entertainment apps keep people watching with new shows and videos, such as Netflix and YouTube. Utility apps give tools for simple tasks, such as Calculator and Flashlight.',
      'Shopping apps let you buy products online and get them delivered, such as Amazon and Flipkart. Travel apps help plan trips and find the way, such as Google Maps and Uber.'
    ],
    steps: [
      {
        scene: 'sort', title: 'Learning apps',
        body: 'Sort each app by what it helps people do.',
        action: 'Which category does this app belong to?',
        card: 'Duolingo',
        hint: 'People use Duolingo to learn a new language.',
        controls: [ { label: 'Educational', value: 'edu' }, { label: 'Gaming', value: 'game' }, { label: 'Shopping', value: 'shop' } ],
        correct: 'edu', result: 'Duolingo is an educational app. It helps people learn.'
      },
      {
        scene: 'sort', title: 'Simple tools',
        body: 'Some apps are small tools for one simple job.',
        action: 'Which category does this app belong to?',
        card: 'Calculator',
        hint: 'A calculator is a tool for a simple task.',
        controls: [ { label: 'Business', value: 'biz' }, { label: 'Utility', value: 'util' }, { label: 'Travel', value: 'travel' } ],
        correct: 'util', result: 'Calculator is a utility app.'
      },
      {
        scene: 'sort', title: 'Finding the way',
        body: 'Some apps help people plan a trip or find a place.',
        action: 'Which category does this app belong to?',
        card: 'Google Maps',
        hint: 'You use it to find your way to a place.',
        controls: [ { label: 'Utility', value: 'util' }, { label: 'Entertainment', value: 'fun' }, { label: 'Travel', value: 'travel' } ],
        correct: 'travel', result: 'Google Maps is a travel app.'
      },
      {
        scene: 'sort', title: 'Shows and videos',
        body: 'Some apps keep people watching with new shows and videos.',
        action: 'Which category does this app belong to?',
        card: 'Netflix',
        hint: 'People watch films and shows on it.',
        controls: [ { label: 'Communication', value: 'talk' }, { label: 'Entertainment', value: 'fun' }, { label: 'Educational', value: 'edu' } ],
        correct: 'fun', result: 'Netflix is an entertainment app.'
      },
      {
        scene: 'sort', title: 'Buying online',
        body: 'Some apps let people buy things and get them delivered.',
        action: 'Which category does this app belong to?',
        card: 'Flipkart',
        hint: 'People order products on it.',
        controls: [ { label: 'Shopping', value: 'shop' }, { label: 'Business', value: 'biz' }, { label: 'Social networking', value: 'social' } ],
        correct: 'shop', result: 'Flipkart is a shopping app.'
      },
      {
        scene: 'sort', title: 'Talking to people',
        body: 'Some apps help people meet, talk and share information.',
        action: 'Which category does this app belong to?',
        card: 'Zoom',
        hint: 'People use Zoom for video calls and meetings.',
        controls: [ { label: 'Gaming', value: 'game' }, { label: 'Travel', value: 'travel' }, { label: 'Communication', value: 'talk' } ],
        correct: 'talk', result: 'Zoom is a communication app.'
      },
      {
        scene: 'sort', title: 'Getting work done',
        body: 'Some apps help people with work, such as keeping and sharing files.',
        action: 'Which category does this app belong to?',
        card: 'Dropbox',
        hint: 'People keep and share work files in Dropbox.',
        controls: [ { label: 'Business', value: 'biz' }, { label: 'Utility', value: 'util' }, { label: 'Shopping', value: 'shop' } ],
        correct: 'biz', result: 'Dropbox is a business app. It helps people be productive.'
      },
      {
        scene: 'sort', title: 'Playing',
        body: 'A game is fun to watch too, but think about what you do in it.',
        action: 'Which category does this app belong to?',
        card: 'Temple Run',
        hint: 'In Temple Run you play: you run, jump and dodge.',
        controls: [ { label: 'Entertainment', value: 'fun' }, { label: 'Gaming', value: 'game' }, { label: 'Educational', value: 'edu' } ],
        correct: 'game', result: 'Temple Run is a gaming app: you take part in interactive play.'
      }
    ],
    quiz: [
      { q: 'Which category do Amazon and Myntra belong to?',
        options: ['Travel', 'Shopping', 'Utility'], answer: 1,
        why: 'Shopping apps let people buy products online and get them delivered.' },
      { q: 'A student uses Khan Academy to practise fractions. Which category is that app?',
        options: ['Educational', 'Entertainment', 'Business'], answer: 0,
        why: 'Educational apps help people learn.' },
      { q: 'Which of these is a utility app?',
        options: ['Flashlight', 'Netflix', 'Instagram'], answer: 0,
        why: 'Utility apps give tools for simple tasks, such as a flashlight.' },
      { q: 'Ola helps you book a ride to the station. Which category is it?',
        options: ['Communication', 'Gaming', 'Travel'], answer: 2,
        why: 'Travel apps help people plan trips and get around.' },
      { q: 'Which category connects users who share the same interests?',
        options: ['Social networking', 'Utility', 'Shopping'], answer: 0,
        why: 'Social networking apps, such as Instagram and LinkedIn, connect people who share interests.' }
    ]
  }
);
