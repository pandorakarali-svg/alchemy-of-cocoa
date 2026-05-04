const inventoryItems = ["Cocoa", "Eggs", "Marise", "20x10 pan", "Decorations"];
const thunderSound = new Audio("assets/universfield-loud-thunder-192165.mp3");
thunderSound.volume = 1.0;

const scenes = [
  {
    title: "Opening Scene — The Storm",
    narration:
      "Rain taps against the window. Slow. Persistent.\nThe kitchen is dim, lit only by candlelight and a quiet, deliberate presence.\nThere is nothing interesting to do.\nSo the pastry chef decides that boredom is unacceptable.",
    dialogue: [
      "Boredom is a dangerous thing… it forces people to create.",
      "Let’s see what kind of mistake this becomes."
    ],
    image: "",
    choices: [
      {
        text: "Light the candles",
        response: "Good. Now the room looks properly suspicious.",
        temptation: 3
      },
      {
        text: "Open the cocoa first",
        response: "Impatient. But not entirely wrong.",
        temptation: 8,
        item: "Cocoa"
      }
    ]
  },
  {
    title: "Scene 1 — The Gathering",
    narration:
      "Ingredients are placed on the counter like magical components.\nEggs. Cocoa. Brownie mix. Oil. A 20x10 pan.\nEverything measured with suspicious precision.",
    dialogue: [
      "Too much of anything ruins the outcome.",
      "…except intention."
    ],
    image: "",
    choices: [
      {
        text: "Inspect the eggs",
        response: "Fragile things have their uses.",
        temptation: 2,
        item: "Eggs"
      },
      {
        text: "Admire the pan",
        response: "A 20x10 vessel. Small, severe, obedient.",
        temptation: 3,
        item: "20x10 pan"
      }
    ]
  },
  {
    title: "Scene 2 — The Binding",
    narration:
      "The mixture thickens.\nDark, smooth, rich.\nThe batter folds into itself like a spell accepting its fate.",
    dialogue: [
      "People call this baking.",
      "I call it control."
    ],
    // Image assigned exactly as requested.
    image: "assets/mixing.png",
    choices: [
      {
        text: "Taste the batter",
        response: "Bold. Also unsanctioned.",
        temptation: 16
      },
      {
        text: "Keep mixing",
        response: "Discipline. Rare enough to be interesting.",
        temptation: 4
      }
    ]
  },
  {
    title: "Scene 3 — The Trial by Fire",
    narration:
      "The batter is poured into the 20x10 pan.\nThe oven opens.\nHeat exhales.\nThe pan disappears inside.",
    dialogue: [
      "Transformation always requires fire.",
      "And patience… unfortunately."
    ],
    // Image assigned exactly as requested.
    image: "assets/baking.png",
    brownieHotspot: true,
    choices: [
      {
        text: "Open the oven early",
        response: "Touch that door and become a warning label.",
        temptation: 10
      },
      {
        text: "Wait like a civilized person",
        response: "Excellent. Civilization survives another minute.",
        temptation: 2
      }
    ]
  },
  {
    title: "Scene 4 — The Waiting",
    narration:
      "Time stretches.\nThe scent fills the room.\nThe brownies are baked, but they must cool.\nA cruel but necessary law.",
    dialogue: [
      "If you can’t wait…",
      "…you don’t deserve the result."
    ],
    image: "",
    choices: [
      {
        text: "Suggest cutting one warm",
        response: "A charming way to ruin everything.",
        temptation: 12
      },
      {
        text: "Stand guard silently",
        response: "Useful. Almost suspiciously useful.",
        temptation: 2
      }
    ]
  },
  {
    title: "Scene 5 — The Chocolate Veil",
    narration:
      "Chocolate melts nearby.\nDark. Smooth. Dangerous.\nThe marise is covered in chocolate.",
    question: "Did the pastry chef lick the chocolate from the marise?",
    smallText: "…we will never know :p",
    dialogue: [
      "Temptation is rarely subtle."
    ],
    // Image assigned exactly as requested.
    image: "assets/spatula-3.png",
    mariseHotspot: true,
    choices: [
      {
        text: "Stare at the marise",
        response: "Your priorities have betrayed you.",
        temptation: 20,
        item: "Marise"
      },
      {
        text: "Pretend not to notice",
        response: "A graceful lie. Thin, but graceful.",
        temptation: 7,
        item: "Marise"
      }
    ]
  },
  {
    title: "Scene 6 — The Decoration",
    narration:
      "Decorations fall over the chocolate.\nCareless.\nIntentional.\nPretty enough to look innocent.",
    dialogue: [
      "Perfection is not required.",
      "But I prefer it."
    ],
    // Image assigned exactly as requested.
    image: "assets/decorations.jpeg",
    brownieHotspot: true,
    choices: [
      {
        text: "Add one more decoration",
        response: "Careful. Whimsy becomes evidence very quickly.",
        temptation: 6,
        item: "Decorations"
      },
      {
        text: "Call it beautiful",
        response: "Flattery before the final act. Dangerous timing.",
        temptation: 8,
        item: "Decorations"
      }
    ]
  },
  {
    title: "Scene 7 — The Choice",
    narration:
      "The brownies wait beneath candlelight.\nThe pastry chef notices your attention.\nA choice presents itself, which is unfortunate for you.",
    dialogue: [
      "Choose carefully."
    ],
    image: "",
    choices: [
      {
        text: "Ask politely for a piece",
        response: "How brave. How foolish.",
        temptation: 5
      },
      {
        text: "Try to steal one",
        response: "A tragic decision.",
        temptation: 18
      },
      {
        text: "Compliment the chef",
        response: "Flattery. Predictable… but acceptable.",
        temptation: 9
      }
    ]
  },
  {
    title: "Scene 8 — The Truth",
    narration:
      "Silence.\nRain softens.\nYou think the ritual is complete.\nThen—\nA missing piece.\nAlready cut.\nAlready taken.\nShe leans against the counter, eating it calmly.\nUnapologetic.",
    dialogue: [
      "Sharing is a charming concept.",
      "I don’t practice it."
    ],
    finalText: "She doesn’t like sharing.",
    // Image assigned exactly as requested.
    image: "assets/eating_cake.png",
    isFinal: true
  }
];

let currentSceneIndex = 0;
let selectedChoiceResponse = "";
let temptation = 0;
let discoveredItems = new Set();
let stormAudio = null;
let thunderTimer = null;

const gameState = {
  tension: 0,
  brownieClicks: 0,
  lightningActive: false,
  soundEnabled: false,
  clickCount: 0,
  mariseClicks: 0
};

const storyPanel = document.querySelector("#story-panel");
const visualNovel = document.querySelector(".visual-novel");
const imagePanel = document.querySelector("#image-panel");
const sceneImage = document.querySelector("#scene-image");
const brownieHotspot = document.querySelector("#brownie-hotspot");
const sceneNumber = document.querySelector("#scene-number");
const sceneTitle = document.querySelector("#scene-title");
const sceneNarration = document.querySelector("#scene-narration");
const questionBlock = document.querySelector("#question-block");
const sceneQuestion = document.querySelector("#scene-question");
const sceneSmallText = document.querySelector("#scene-small-text");
const sceneDialogue = document.querySelector("#scene-dialogue");
const choiceResponse = document.querySelector("#choice-response");
const choicesContainer = document.querySelector("#choices");
const finalText = document.querySelector("#final-text");
const continueButton = document.querySelector("#continue-button");
const restartButton = document.querySelector("#restart-button");
const stormSoundButton = document.querySelector("#storm-sound-button");
const thunderButton = document.querySelector("#thunder-button");
const temptationValue = document.querySelector("#temptation-value");
const temptationFill = document.querySelector("#temptation-fill");
const tensionValue = document.querySelector("#tension-value");
const tensionFill = document.querySelector("#tension-fill");
const tensionMood = document.querySelector("#tension-mood");
const tensionMeter = document.querySelector(".tension-meter");
const inventory = document.querySelector("#inventory");
const lightning = document.querySelector(".lightning");
const lightningTrigger = document.querySelector("#lightning-trigger");

function renderScene() {
  const scene = scenes[currentSceneIndex];

  storyPanel.classList.add("fade-out");

  window.setTimeout(() => {
    sceneNumber.textContent = getSceneLabel(currentSceneIndex);
    sceneTitle.textContent = scene.title;
    sceneNarration.textContent = scene.narration;
    choiceResponse.textContent = selectedChoiceResponse;
    finalText.textContent = scene.finalText || "";

    renderImage(scene);
    renderQuestion(scene);
    renderDialogue(scene.dialogue);
    renderChoices(scene);
    renderPlayerState();
    renderHotspots(scene);
    renderButtons(scene);

    storyPanel.classList.remove("fade-out");
  }, 180);
}

function getSceneLabel(index) {
  if (index === 0) {
    return "Opening Scene";
  }

  return `Scene ${index}`;
}

function renderImage(scene) {
  if (!scene.image) {
    sceneImage.removeAttribute("src");
    sceneImage.alt = "";
    imagePanel.classList.add("is-hidden");
    visualNovel.classList.add("no-image");
    return;
  }

  visualNovel.classList.remove("no-image");
  imagePanel.classList.remove("is-hidden");
  sceneImage.src = scene.image;
  sceneImage.alt = scene.title;
}

function renderQuestion(scene) {
  if (!scene.question) {
    questionBlock.classList.remove("is-visible");
    sceneQuestion.textContent = "";
    sceneSmallText.textContent = "";
    return;
  }

  questionBlock.classList.add("is-visible");
  sceneQuestion.textContent = scene.question;
  sceneSmallText.textContent = scene.smallText || "";
}

function renderDialogue(lines) {
  sceneDialogue.innerHTML = "";

  lines.forEach((line) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    sceneDialogue.appendChild(paragraph);
  });

  const moodLine = document.createElement("p");
  moodLine.className = "mood-line";
  moodLine.textContent = getMoodDialogue();
  sceneDialogue.appendChild(moodLine);
}

function renderChoices(scene) {
  choicesContainer.innerHTML = "";

  if (!scene.choices || selectedChoiceResponse) {
    return;
  }

  scene.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice.text;
    button.title = "Choose this response";
    button.addEventListener("click", () => selectChoice(choice));
    choicesContainer.appendChild(button);
  });
}

function renderPlayerState() {
  temptationValue.textContent = `${temptation}%`;
  temptationFill.style.width = `${temptation}%`;
  tensionValue.textContent = `${gameState.tension}%`;
  tensionFill.style.width = `${gameState.tension}%`;
  tensionMood.textContent = getChefMood();
  inventory.innerHTML = "";

  inventoryItems.forEach((item) => {
    const chip = document.createElement("span");
    chip.textContent = item;
    chip.className = discoveredItems.has(item) ? "active" : "";
    inventory.appendChild(chip);
  });
}

function renderHotspots(scene) {
  const canTouchBrownie = scene.brownieHotspot && !scene.isFinal;
  brownieHotspot.hidden = !canTouchBrownie;
  imagePanel.classList.toggle("has-brownie-glow", Boolean(canTouchBrownie));
}

function renderButtons(scene) {
  const waitingForChoice = Boolean(scene.choices && !selectedChoiceResponse);

  continueButton.hidden = waitingForChoice || scene.isFinal;
  restartButton.hidden = !scene.isFinal;
}

function selectChoice(choice) {
  selectedChoiceResponse = choice.response;
  temptation = Math.min(100, temptation + choice.temptation);
  updateTension(choice.text.includes("steal") ? 25 : Math.ceil(choice.temptation / 3));
  pulseStoryPanel();

  if (choice.item) {
    discoveredItems.add(choice.item);
  }

  if (choice.temptation >= 12) {
    triggerThunder();
  }

  renderScene();
}

function continueStory() {
  if (currentSceneIndex >= scenes.length - 1) {
    return;
  }

  currentSceneIndex += 1;
  selectedChoiceResponse = "";
  renderScene();
}

function restartGame() {
  currentSceneIndex = 0;
  selectedChoiceResponse = "";
  temptation = 0;
  discoveredItems = new Set();
  gameState.tension = 0;
  gameState.brownieClicks = 0;
  gameState.clickCount = 0;
  gameState.mariseClicks = 0;
  gameState.lightningActive = false;
  renderScene();
}

function updateTension(amount) {
  gameState.tension = Math.min(100, Math.max(0, gameState.tension + amount));
  tensionMeter.classList.remove("is-pulsing");
  void tensionMeter.offsetWidth;
  tensionMeter.classList.add("is-pulsing");
  renderPlayerState();

  if (gameState.tension >= 91) {
    showReaction("Final warning. Step away from the brownies.");
  }
}

function getChefMood() {
  if (gameState.tension <= 30) {
    return "Chef is calm and amused";
  }

  if (gameState.tension <= 60) {
    return "Chef becomes colder";
  }

  if (gameState.tension <= 90) {
    return "Chef is sarcastic and intimidating";
  }

  return "Chef gives a final warning";
}

function showReaction(text) {
  choiceResponse.textContent = `${text} ${getChefMood()}.`;
  pulseStoryPanel();
}

function handleBrownieClick() {
  if (currentSceneIndex >= scenes.length - 1) {
    return;
  }

  gameState.brownieClicks += 1;
  updateTension(20);
  showReaction("Touch it, and lose the hand.");
  imagePanel.classList.remove("chocolate-pulse");
  void imagePanel.offsetWidth;
  imagePanel.classList.add("chocolate-pulse");

  if (gameState.brownieClicks === 3) {
    updateTension(10);
    showReaction("Persistence. Annoying… but impressive.");
  }
}

function handleSecretLightningClick() {
  const secrets = [
    "Careful. Even storms know when to stay silent.",
    "You clicked at exactly the wrong moment.",
    "Interesting. You notice things."
  ];
  const secret = secrets[Math.floor(Math.random() * secrets.length)];
  updateTension(6);
  showReaction(secret);
}

function getMoodDialogue() {
  if (gameState.tension <= 30) {
    return "Her expression remains calm. Amused, even.";
  }

  if (gameState.tension <= 60) {
    return "Her voice cools by several degrees.";
  }

  if (gameState.tension <= 90) {
    return "The smile sharpens. This is no longer encouragement.";
  }

  return "The room goes quiet. Final warning.";
}

function handleMariseClick() {
  const scene = scenes[currentSceneIndex];

  if (!scene.mariseHotspot) {
    return;
  }

  gameState.mariseClicks += 1;
  updateTension(gameState.mariseClicks > 1 ? 10 : 4);
  imagePanel.classList.remove("chocolate-pulse");
  void imagePanel.offsetWidth;
  imagePanel.classList.add("chocolate-pulse");

  if (gameState.mariseClicks >= 3) {
    showReaction("Still watching the marise? That is becoming a personality flaw.");
    return;
  }

  showReaction("The marise is not accepting visitors.");
}

function trackPlayerClick(event) {
  gameState.clickCount += 1;

  if (gameState.lightningActive) {
    handleSecretLightningClick();
  }

  if (gameState.clickCount % 8 === 0) {
    updateTension(5);
    showReaction("So many clicks. Are you testing my patience deliberately?");
  }
}

function pulseStoryPanel() {
  storyPanel.classList.remove("is-pulsing");
  void storyPanel.offsetWidth;
  storyPanel.classList.add("is-pulsing");
}

function toggleStormSound() {
  if (stormAudio) {
    stopStormSound();
    return;
  }

  startStormSound();
}

function startStormSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const context = new AudioContext();
  const rain = context.createBufferSource();
  const rainFilter = context.createBiquadFilter();
  const rainGain = context.createGain();
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const data = buffer.getChannelData(0);

  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }

  rain.buffer = buffer;
  rain.loop = true;
  rainFilter.type = "bandpass";
  rainFilter.frequency.value = 920;
  rainFilter.Q.value = 0.7;
  rainGain.gain.value = 0.06;

  rain.connect(rainFilter);
  rainFilter.connect(rainGain);
  rainGain.connect(context.destination);
  rain.start();

  stormAudio = { context, rain };
  gameState.soundEnabled = true;
  stormSoundButton.textContent = "Sound enabled";
  stormSoundButton.setAttribute("aria-pressed", "true");
  triggerThunder();
  scheduleThunder(4200);
}

function scheduleThunder(delay = 6000 + Math.random() * 9000) {
  window.clearTimeout(thunderTimer);
  thunderTimer = window.setTimeout(() => {
    if (!stormAudio) {
      return;
    }

    triggerLightning();
    scheduleThunder();
  }, delay);
}

function playThunder() {
  const delay = Math.random() * 500 + 300;

  triggerLightningFlash();

  setTimeout(() => {
    thunderSound.currentTime = 0;
    thunderSound.volume = 1.0;
    thunderSound.play().catch(() => {
      console.log("Thunder blocked until user enables sound.");
    });

    document.body.classList.add("screen-shake");
    setTimeout(() => {
      document.body.classList.remove("screen-shake");
    }, 400);
  }, delay);
}

function triggerThunder() {
  if (!stormAudio) {
    startStormSound();
    return;
  }

  triggerLightning();
  scheduleThunder();
}

function triggerLightning() {
  gameState.lightningActive = true;

  window.setTimeout(() => {
    gameState.lightningActive = false;
  }, 760);

  if (gameState.soundEnabled) {
    playThunder();
  } else {
    triggerLightningFlash();
  }
}

function triggerLightningFlash() {
  lightning.classList.remove("is-striking");
  void lightning.offsetWidth;
  lightning.classList.add("is-striking");
}

function scheduleRandomLightning() {
  window.setTimeout(() => {
    triggerLightning();
    scheduleRandomLightning();
  }, 5000 + Math.random() * 9000);
}

function stopStormSound() {
  window.clearTimeout(thunderTimer);
  thunderTimer = null;

  if (!stormAudio) {
    return;
  }

  try {
    stormAudio.rain.stop();
  } catch {
    // The rain node can already be stopped if the user toggles quickly.
  }

  stormAudio.context.close();
  stormAudio = null;
  gameState.soundEnabled = false;
  stormSoundButton.textContent = "Enable sound";
  stormSoundButton.setAttribute("aria-pressed", "false");
}

continueButton.addEventListener("click", continueStory);
restartButton.addEventListener("click", restartGame);
stormSoundButton.addEventListener("click", toggleStormSound);
thunderButton.addEventListener("click", triggerThunder);
lightningTrigger.addEventListener("click", triggerThunder);
brownieHotspot.addEventListener("click", (event) => {
  event.stopPropagation();
  handleBrownieClick();
});
sceneImage.addEventListener("click", handleMariseClick);
document.addEventListener("click", trackPlayerClick);

renderScene();
scheduleRandomLightning();
