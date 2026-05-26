export const lessons = [
  {
    name: "FROM",
    plainName: "Start with a base",
    meaning: "FROM tells the file what kind of starting box to use. It is usually the first line.",
    why: "People use it so they do not start from nothing. It is like choosing a clean kitchen before cooking.",
    realLife: "FROM is like saying, 'I want to bake in a kitchen that already has an oven.'",
    code: "FROM node:20-alpine",
    breakdown: [
      "FROM means: start here.",
      "node means this box already knows how to run Node apps.",
      "20-alpine means a small version of that starting box."
    ],
    mistake: "A beginner may forget FROM. Then the file has no starting place.",
    summary: "FROM chooses the starting box.",
    quiz: [
      { question: "What does FROM choose?", options: ["The starting box", "A password", "A color"], answer: 0 },
      { question: "Where is FROM usually placed?", options: ["Near the top", "Only at the very end", "Inside a picture"], answer: 0 }
    ]
  },
  {
    name: "WORKDIR",
    plainName: "Choose a working room",
    meaning: "WORKDIR tells the box where the next steps should happen.",
    why: "People use it to keep things tidy in one place.",
    realLife: "WORKDIR is like saying, 'Put all homework on this desk.'",
    code: "WORKDIR /app",
    breakdown: ["WORKDIR means: use this place.", "/app is the place inside the box.", "The next lines will happen there."],
    mistake: "A beginner may put files in many places by accident. WORKDIR helps keep them together.",
    summary: "WORKDIR chooses the room where work happens.",
    quiz: [
      { question: "What does WORKDIR help with?", options: ["Keeping work in one place", "Changing the weather", "Deleting the app"], answer: 0 },
      { question: "In WORKDIR /app, what is /app?", options: ["A place inside the box", "A person", "A quiz answer"], answer: 0 }
    ]
  },
  {
    name: "COPY",
    plainName: "Copy files in",
    meaning: "COPY puts files from your computer into the box.",
    why: "People use it because the box needs your app files before it can use them.",
    realLife: "COPY is like moving your clothes into a suitcase before traveling.",
    code: "COPY package.json .\nCOPY . .",
    breakdown: ["COPY package.json . means: copy that file here.", "COPY . . means: copy this folder into the current place.", "The dot means 'this place'."],
    mistake: "A beginner may copy too much. Big extra folders can make the box slow to build.",
    summary: "COPY puts your files into the box.",
    quiz: [
      { question: "COPY moves files from where?", options: ["Your computer into the box", "The sky into a folder", "A button into a shoe"], answer: 0 },
      { question: "What does a dot often mean?", options: ["This place", "Stop forever", "A mistake"], answer: 0 }
    ]
  },
  {
    name: "ADD",
    plainName: "Add special files",
    meaning: "ADD can put files into the box, a little like COPY. It can also unpack some zipped files.",
    why: "People use it when they need that extra unpacking help. Most beginners should use COPY unless they need ADD.",
    realLife: "ADD is like putting a folded blanket in a drawer and having it open up by itself.",
    code: "ADD lesson-files.tar.gz /app/files/",
    breakdown: ["ADD means: place this thing inside.", "lesson-files.tar.gz is a packed file.", "/app/files/ is where it goes."],
    mistake: "A beginner may use ADD when COPY would be simpler. Simple is best when learning.",
    summary: "ADD copies files and can unpack some packed files.",
    quiz: [
      { question: "When is ADD helpful?", options: ["When a packed file should open up", "When you want music", "When you need a mouse"], answer: 0 },
      { question: "For normal file copying, what is usually simpler?", options: ["COPY", "STOPSIGNAL", "LABEL"], answer: 0 }
    ]
  },
  {
    name: "RUN",
    plainName: "Do a setup step",
    meaning: "RUN tells the box to do a task while it is being made.",
    why: "People use it to prepare things before the app starts.",
    realLife: "RUN is like washing vegetables before dinner guests arrive.",
    code: "RUN npm install",
    breakdown: ["RUN means: do this now while building the box.", "npm install gets the pieces the app needs.", "This happens before someone opens the app."],
    mistake: "A beginner may put a start command in RUN. RUN is for preparing, not for the final start.",
    summary: "RUN does setup work while the box is being made.",
    quiz: [
      { question: "RUN is mostly for what?", options: ["Setup work", "Drawing pictures", "Changing your name"], answer: 0 },
      { question: "Does RUN happen while making the box?", options: ["Yes", "No", "Only on Sundays"], answer: 0 }
    ]
  },
  {
    name: "CMD",
    plainName: "Say what starts",
    meaning: "CMD tells the box what to do when it opens.",
    why: "People use it so the app starts without someone typing a long command.",
    realLife: "CMD is like a note on a toy that says, 'Press this button to start.'",
    code: "CMD [\"npm\", \"start\"]",
    breakdown: ["CMD means: do this when the box opens.", "npm is the tool being used.", "start tells it to start the app."],
    mistake: "A beginner may add many CMD lines. Usually only the last one is used.",
    summary: "CMD gives the normal start command.",
    quiz: [
      { question: "CMD runs when the box does what?", options: ["Opens", "Is thrown away", "Turns into a phone"], answer: 0 },
      { question: "If there are many CMD lines, which one usually matters?", options: ["The last one", "All of them", "None"], answer: 0 }
    ]
  },
  {
    name: "ENTRYPOINT",
    plainName: "Choose the main start action",
    meaning: "ENTRYPOINT also says what starts, but it is more firm than CMD.",
    why: "People use it when the box should always start the same main thing.",
    realLife: "ENTRYPOINT is like a coffee machine. Its main job is always to make coffee.",
    code: "ENTRYPOINT [\"node\"]\nCMD [\"server.js\"]",
    breakdown: ["ENTRYPOINT says the main action is node.", "CMD gives the normal file name.", "Together they mean: node server.js."],
    mistake: "A beginner may mix CMD and ENTRYPOINT without knowing why. Start with CMD first when learning.",
    summary: "ENTRYPOINT sets the main action the box should do.",
    quiz: [
      { question: "ENTRYPOINT is usually more firm than what?", options: ["CMD", "LABEL", "EXPOSE"], answer: 0 },
      { question: "What is a simple first choice for beginners?", options: ["CMD", "Three ENTRYPOINT lines", "No start line"], answer: 0 }
    ]
  },
  {
    name: "ENV",
    plainName: "Save a setting",
    meaning: "ENV saves a small setting name and value inside the box.",
    why: "People use it when an app needs a simple setting, like a mode or a name.",
    realLife: "ENV is like writing 'Room temperature: warm' on a note for everyone to see.",
    code: "ENV APP_MODE=learning",
    breakdown: ["ENV means: save this setting.", "APP_MODE is the setting name.", "learning is the setting value."],
    mistake: "A beginner may put secret passwords in ENV. Secrets should be handled more carefully.",
    summary: "ENV stores a simple setting.",
    quiz: [
      { question: "What does ENV save?", options: ["A setting", "A sandwich", "A photo album"], answer: 0 },
      { question: "Should you casually put passwords in ENV?", options: ["No", "Yes, always", "Only if they are long"], answer: 0 }
    ]
  },
  {
    name: "ARG",
    plainName: "Use a build-time choice",
    meaning: "ARG is a temporary choice used while the box is being made.",
    why: "People use it when they want to change a build detail without editing the file.",
    realLife: "ARG is like choosing chocolate or vanilla before the cake is baked.",
    code: "ARG APP_VERSION=1\nLABEL version=$APP_VERSION",
    breakdown: ["ARG makes a temporary choice called APP_VERSION.", "The normal value is 1.", "LABEL uses that value as a note."],
    mistake: "A beginner may think ARG stays forever. It is mainly for the making step.",
    summary: "ARG is a temporary choice used while making the box.",
    quiz: [
      { question: "ARG is used mostly when?", options: ["While making the box", "After bedtime", "Inside a text message"], answer: 0 },
      { question: "Is ARG meant to be a forever setting?", options: ["No", "Yes", "Only for colors"], answer: 0 }
    ]
  },
  {
    name: "EXPOSE",
    plainName: "Show the app door",
    meaning: "EXPOSE writes down which door number the app plans to use.",
    why: "People use it so readers know where the app listens for visits.",
    realLife: "EXPOSE is like a shop sign that says, 'Use door 3000.'",
    code: "EXPOSE 3000",
    breakdown: ["EXPOSE means: this app uses this door number.", "3000 is the door number.", "It is a helpful note for people and tools."],
    mistake: "A beginner may think EXPOSE opens the door by itself. It only points to the door.",
    summary: "EXPOSE tells people the app door number.",
    quiz: [
      { question: "What does EXPOSE show?", options: ["A door number", "A birthday", "A file color"], answer: 0 },
      { question: "Does EXPOSE always open the door by itself?", options: ["No", "Yes", "Only at night"], answer: 0 }
    ]
  },
  {
    name: "LABEL",
    plainName: "Add a note",
    meaning: "LABEL adds a small note about the box.",
    why: "People use it to write helpful information, like a title, owner, or version.",
    realLife: "LABEL is like a sticker on a lunch box with your name on it.",
    code: "LABEL app=\"Dockerfile Lessons\"",
    breakdown: ["LABEL means: add a note.", "app is the note name.", "Dockerfile Lessons is the note text."],
    mistake: "A beginner may use LABEL for instructions. It is only for notes.",
    summary: "LABEL puts a helpful note on the box.",
    quiz: [
      { question: "LABEL is like what?", options: ["A sticker note", "A door lock", "A cooking pan"], answer: 0 },
      { question: "Does LABEL start the app?", options: ["No", "Yes", "Always"], answer: 0 }
    ]
  },
  {
    name: "MAINTAINER",
    plainName: "Old owner note",
    meaning: "MAINTAINER is an older way to say who looked after the file.",
    why: "People used it to write a person's name or email. Today, LABEL is usually used instead.",
    realLife: "MAINTAINER is like an old name tag on a school project.",
    code: "MAINTAINER Ada Learner <ada@example.com>",
    breakdown: ["MAINTAINER means: this person looked after it.", "Ada Learner is the name.", "The email shows how to contact them."],
    mistake: "A beginner may use this in new work. LABEL is the newer, more common way.",
    summary: "MAINTAINER is an old owner note.",
    quiz: [
      { question: "What is MAINTAINER mostly?", options: ["An old owner note", "A start button", "A door number"], answer: 0 },
      { question: "What is usually used now instead?", options: ["LABEL", "RUN", "SHELL"], answer: 0 }
    ]
  },
  {
    name: "USER",
    plainName: "Choose who runs it",
    meaning: "USER chooses the person name the box should act as.",
    why: "People use it so the app does not always act like the strongest person in the box.",
    realLife: "USER is like saying, 'Let the student use the classroom, not the principal keys.'",
    code: "USER appuser",
    breakdown: ["USER means: act as this person.", "appuser is the person name inside the box.", "Later commands use that person."],
    mistake: "A beginner may choose a user that was never created. Then the box can get confused.",
    summary: "USER chooses who the box acts as.",
    quiz: [
      { question: "USER chooses what?", options: ["Who runs things", "The app color", "The lunch time"], answer: 0 },
      { question: "What mistake can happen?", options: ["Using a name that was never made", "Adding too many colors", "Reading a book"], answer: 0 }
    ]
  },
  {
    name: "VOLUME",
    plainName: "Keep a storage spot",
    meaning: "VOLUME marks a place where saved things can live outside the box.",
    why: "People use it when they want important saved items to last longer.",
    realLife: "VOLUME is like keeping family photos in a safe drawer, not in a paper bag.",
    code: "VOLUME /app/saved",
    breakdown: ["VOLUME means: this place is for saved things.", "/app/saved is the storage spot.", "It helps saved items stay safer."],
    mistake: "A beginner may think every file needs VOLUME. Only saved changing things usually need it.",
    summary: "VOLUME marks a place for saved things.",
    quiz: [
      { question: "VOLUME is for what kind of place?", options: ["A saved storage spot", "A quiz button", "A screen color"], answer: 0 },
      { question: "Does every file need VOLUME?", options: ["No", "Yes", "Only tiny files"], answer: 0 }
    ]
  },
  {
    name: "HEALTHCHECK",
    plainName: "Check if it feels okay",
    meaning: "HEALTHCHECK tells the box how to check if the app is still okay.",
    why: "People use it so problems can be noticed sooner.",
    realLife: "HEALTHCHECK is like asking, 'Are you okay?' every so often.",
    code: "HEALTHCHECK CMD curl -f http://localhost:3000 || exit 1",
    breakdown: ["HEALTHCHECK means: check the app.", "curl asks the app if it answers.", "exit 1 means: say there is a problem if it does not answer."],
    mistake: "A beginner may make the check too hard. Start with one simple check.",
    summary: "HEALTHCHECK checks if the app is okay.",
    quiz: [
      { question: "What does HEALTHCHECK do?", options: ["Checks if the app is okay", "Paints the screen", "Names the folder"], answer: 0 },
      { question: "Should a first check be simple?", options: ["Yes", "No", "Only if it is blue"], answer: 0 }
    ]
  },
  {
    name: "ONBUILD",
    plainName: "Save a step for later",
    meaning: "ONBUILD saves a step that runs later when another box starts from this one.",
    why: "People use it for special shared starting boxes. Beginners do not need it often.",
    realLife: "ONBUILD is like leaving a note in a rented kitchen: 'Next cook, wash hands first.'",
    code: "ONBUILD COPY . /app",
    breakdown: ["ONBUILD means: do this later for the next person.", "COPY . /app is the saved step.", "It waits until another file uses this one as a start."],
    mistake: "A beginner may use ONBUILD too early. It can be surprising because it waits for later.",
    summary: "ONBUILD saves a step for a future box.",
    quiz: [
      { question: "When does ONBUILD run?", options: ["Later, for another box", "Before the file exists", "When you close the browser"], answer: 0 },
      { question: "Do beginners need ONBUILD often?", options: ["No", "Yes, always", "Only for games"], answer: 0 }
    ]
  },
  {
    name: "SHELL",
    plainName: "Choose the command helper",
    meaning: "SHELL chooses the helper used to read command lines.",
    why: "People use it when they need commands read in a different way.",
    realLife: "SHELL is like choosing which language the helper should listen to.",
    code: "SHELL [\"/bin/sh\", \"-c\"]",
    breakdown: ["SHELL means: use this helper for commands.", "/bin/sh is the helper.", "-c means it will read the command text."],
    mistake: "A beginner may change SHELL without needing to. Most files do not need this line.",
    summary: "SHELL chooses how command lines are read.",
    quiz: [
      { question: "SHELL chooses what?", options: ["The command helper", "A room color", "A lesson title"], answer: 0 },
      { question: "Do most beginner files need SHELL?", options: ["No", "Yes", "Every line needs it"], answer: 0 }
    ]
  },
  {
    name: "STOPSIGNAL",
    plainName: "Say how to stop gently",
    meaning: "STOPSIGNAL tells the box which stop message to send when it is time to close.",
    why: "People use it so the app can shut down in a calm way.",
    realLife: "STOPSIGNAL is like saying, 'Please close the shop now,' instead of turning off the lights suddenly.",
    code: "STOPSIGNAL SIGTERM",
    breakdown: ["STOPSIGNAL means: use this stop message.", "SIGTERM is a common gentle stop message.", "The app gets a chance to close nicely."],
    mistake: "A beginner may worry about this too soon. The normal stop message is often fine.",
    summary: "STOPSIGNAL chooses the stop message.",
    quiz: [
      { question: "STOPSIGNAL helps the app do what?", options: ["Stop gently", "Start faster always", "Change fonts"], answer: 0 },
      { question: "Should beginners worry about it first?", options: ["No", "Yes, before FROM", "Only for labels"], answer: 0 }
    ]
  }
];
