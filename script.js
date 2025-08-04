class TamilQuiz {
  constructor() {
    this.currentQuestion = 0
    this.score = 0
    this.userAnswers = []
    this.typeScores = {
      mcq: 0,
      fill: 0,
      tf: 0,
      match: 0,
    }

    this.speechSynthesis = window.speechSynthesis
    this.currentVoice = null
    this.isPlaying = false

    this.questions = [
      // Multiple Choice Questions (1-10)
      {
        type: "mcq",
        question: 'What is the Tamil word for "Mother"?',
        options: ["அம்மா", "அப்பா", "அண்ணா", "அக்கா"],
        correct: 0,
      },
      {
        type: "mcq",
        question: 'Which color is "சிவப்பு" in English?',
        options: ["Blue", "Green", "Red", "Yellow"],
        correct: 2,
      },
      {
        type: "mcq",
        question: 'What does "பூனை" mean?',
        options: ["Dog", "Cat", "Bird", "Fish"],
        correct: 1,
      },
      {
        type: "mcq",
        question: 'How do you say "Water" in Tamil?',
        options: ["தண்ணீர்", "பால்", "சாறு", "தேன்"],
        correct: 0,
      },
      {
        type: "mcq",
        question: 'What is "மரம்" in English?',
        options: ["Flower", "Leaf", "Tree", "Root"],
        correct: 2,
      },
      {
        type: "mcq",
        question: 'Which number is "மூன்று"?',
        options: ["Two", "Three", "Four", "Five"],
        correct: 1,
      },
      {
        type: "mcq",
        question: 'What does "வீடு" mean?',
        options: ["School", "House", "Shop", "Park"],
        correct: 1,
      },
      {
        type: "mcq",
        question: 'How do you say "Book" in Tamil?',
        options: ["புத்தகம்", "பேனா", "பென்சில்", "பேப்பர்"],
        correct: 0,
      },
      {
        type: "mcq",
        question: 'What is "சூரியன்" in English?',
        options: ["Moon", "Star", "Sun", "Cloud"],
        correct: 2,
      },
      {
        type: "mcq",
        question: 'Which fruit is "ஆப்பிள்"?',
        options: ["Banana", "Orange", "Apple", "Mango"],
        correct: 2,
      },

      // Fill in the Blanks (11-20)
      {
        type: "fill",
        question: "Complete the sentence:",
        sentence: ["நான் ", " சாப்பிடுகிறேன்"],
        options: ["சாதம்", "புத்தகம்", "பந்து", "பூ"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Fill in the blank:",
        sentence: ["", " வெள்ளை நிறம்"],
        options: ["பால்", "தண்ணீர்", "சாறு", "காபி"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Complete the sentence:",
        sentence: ["பறவை ", " பறக்கிறது"],
        options: ["வானில்", "தரையில்", "தண்ணீரில்", "மரத்தில்"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Fill in the blank:",
        sentence: ["", " பெரிய விலங்கு"],
        options: ["யானை", "எலி", "பூனை", "கோழி"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Complete the sentence:",
        sentence: ["மீன் ", " நீந்துகிறது"],
        options: ["தண்ணீரில்", "வானில்", "மரத்தில்", "தரையில்"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Fill in the blank:",
        sentence: ["இரவில் ", " ஒளிர்கிறது"],
        options: ["நிலா", "சூரியன்", "மேகம்", "மழை"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Complete the sentence:",
        sentence: ["", " இனிப்பான பழம்"],
        options: ["மாம்பழம்", "கல்", "மரம்", "இலை"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Complete the sentence:",
        sentence: ["குழந்தை ", " விளையாடுகிறது"],
        options: ["பந்தால்", "புத்தகத்தால்", "சாதத்தால்", "தண்ணீரால்"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Complete the sentence:",
        sentence: ["", " சிவப்பு நிறம்"],
        options: ["ரோஜா", "இலை", "வானம்", "பால்"],
        correct: 0,
      },
      {
        type: "fill",
        question: "Fill in the blank:",
        sentence: ["காலையில் ", " உதிக்கிறது"],
        options: ["சூரியன்", "நிலா", "நட்சத்திரம்", "மேகம்"],
        correct: 0,
      },

      // True/False Questions (21-30)
      {
        type: "tf",
        question: 'Tamil word for "Father" is "அப்பா"',
        correct: true,
      },
      {
        type: "tf",
        question: 'Elephant is called "எலி" in Tamil',
        correct: false,
      },
      {
        type: "tf",
        question: '"நீலம்" means Blue color',
        correct: true,
      },
      {
        type: "tf",
        question: 'Dog is called "பூனை" in Tamil',
        correct: false,
      },
      {
        type: "tf",
        question: '"ஒன்று" means the number One',
        correct: true,
      },
      {
        type: "tf",
        question: 'Moon is called "சூரியன்" in Tamil',
        correct: false,
      },
      {
        type: "tf",
        question: '"பச்சை" means Green color',
        correct: true,
      },
      {
        type: "tf",
        question: 'Fish is called "பறவை" in Tamil',
        correct: false,
      },
      {
        type: "tf",
        question: '"இரண்டு" means the number Two',
        correct: true,
      },
      {
        type: "tf",
        question: 'School is called "வீடு" in Tamil',
        correct: false,
      },

      // Matching Questions (31-40)
      {
        type: "match",
        question: "Match the Tamil words with their English meanings:",
        pairs: [
          { tamil: "அம்மா", english: "Mother" },
          { tamil: "அப்பா", english: "Father" },
          { tamil: "பூனை", english: "Cat" },
          { tamil: "நாய்", english: "Dog" },
        ],
      },
      {
        type: "match",
        question: "Match the colors:",
        pairs: [
          { tamil: "சிவப்பு", english: "Red" },
          { tamil: "நீலம்", english: "Blue" },
          { tamil: "பச்சை", english: "Green" },
          { tamil: "மஞ்சள்", english: "Yellow" },
        ],
      },
      {
        type: "match",
        question: "Match the numbers:",
        pairs: [
          { tamil: "ஒன்று", english: "One" },
          { tamil: "இரண்டு", english: "Two" },
          { tamil: "மூன்று", english: "Three" },
          { tamil: "நான்கு", english: "Four" },
        ],
      },
      {
        type: "match",
        question: "Match the body parts:",
        pairs: [
          { tamil: "கண்", english: "Eye" },
          { tamil: "காது", english: "Ear" },
          { tamil: "மூக்கு", english: "Nose" },
          { tamil: "வாய்", english: "Mouth" },
        ],
      },
      {
        type: "match",
        question: "Match the fruits:",
        pairs: [
          { tamil: "ஆப்பிள்", english: "Apple" },
          { tamil: "வாழைப்பழம்", english: "Banana" },
          { tamil: "ஆரஞ்சு", english: "Orange" },
          { tamil: "மாம்பழம்", english: "Mango" },
        ],
      },
      {
        type: "match",
        question: "Match the animals:",
        pairs: [
          { tamil: "யானை", english: "Elephant" },
          { tamil: "சிங்கம்", english: "Lion" },
          { tamil: "குதிரை", english: "Horse" },
          { tamil: "பசு", english: "Cow" },
        ],
      },
      {
        type: "match",
        question: "Match the places:",
        pairs: [
          { tamil: "வீடு", english: "House" },
          { tamil: "பள்ளி", english: "School" },
          { tamil: "மருத்துவமனை", english: "Hospital" },
          { tamil: "கடை", english: "Shop" },
        ],
      },
      {
        type: "match",
        question: "Match the food items:",
        pairs: [
          { tamil: "சாதம்", english: "Rice" },
          { tamil: "ரொட்டி", english: "Bread" },
          { tamil: "பால்", english: "Milk" },
          { tamil: "தண்ணீர்", english: "Water" },
        ],
      },
      {
        type: "match",
        question: "Match the nature elements:",
        pairs: [
          { tamil: "சூரியன்", english: "Sun" },
          { tamil: "நிலா", english: "Moon" },
          { tamil: "நட்சத்திரம்", english: "Star" },
          { tamil: "மேகம்", english: "Cloud" },
        ],
      },
      {
        type: "match",
        question: "Match the vehicles:",
        pairs: [
          { tamil: "கார்", english: "Car" },
          { tamil: "பஸ்", english: "Bus" },
          { tamil: "ரயில்", english: "Train" },
          { tamil: "விமானம்", english: "Airplane" },
        ],
      },
      // Voice Agent Questions (41-50)
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "அம்மா",
        pronunciation: "amma",
        options: ["Father", "Mother", "Sister", "Brother"],
        correct: 1,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "பூனை",
        pronunciation: "poonai",
        options: ["Dog", "Cat", "Bird", "Fish"],
        correct: 1,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "சிவப்பு",
        pronunciation: "sivappu",
        options: ["Blue", "Green", "Red", "Yellow"],
        correct: 2,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "தண்ணீர்",
        pronunciation: "thanneer",
        options: ["Milk", "Water", "Juice", "Tea"],
        correct: 1,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "மரம்",
        pronunciation: "maram",
        options: ["Flower", "Leaf", "Tree", "Root"],
        correct: 2,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "சூரியன்",
        pronunciation: "soorian",
        options: ["Moon", "Star", "Sun", "Cloud"],
        correct: 2,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "புத்தகம்",
        pronunciation: "puththagam",
        options: ["Pen", "Book", "Paper", "Pencil"],
        correct: 1,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "யானை",
        pronunciation: "yaanai",
        options: ["Lion", "Tiger", "Elephant", "Horse"],
        correct: 2,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "வீடு",
        pronunciation: "veedu",
        options: ["School", "House", "Shop", "Hospital"],
        correct: 1,
      },
      {
        type: "voice",
        question: "Listen to the Tamil word and choose its English meaning:",
        word: "மாம்பழம்",
        pronunciation: "maampazham",
        options: ["Apple", "Banana", "Mango", "Orange"],
        correct: 2,
      },
    ]

    this.matchingConnections = []
    this.canvas = null
    this.ctx = null

    this.init()
  }

  init() {
    this.bindEvents()
    this.showWelcomeScreen()
  }

  bindEvents() {
    document.getElementById("start-quiz").addEventListener("click", () => this.startQuiz())
    document.getElementById("next-btn").addEventListener("click", () => this.nextQuestion())
    document.getElementById("prev-btn").addEventListener("click", () => this.prevQuestion())
    document.getElementById("submit-btn").addEventListener("click", () => this.submitQuiz())
    document.getElementById("restart-quiz").addEventListener("click", () => this.restartQuiz())
    document.getElementById("review-answers").addEventListener("click", () => this.reviewAnswers())
    document.getElementById("test-voice")?.addEventListener("click", () => this.testVoice())
  }

  showWelcomeScreen() {
    this.showScreen("welcome-screen")
  }

  showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((screen) => {
      screen.classList.remove("active")
    })
    document.getElementById(screenId).classList.add("active")
  }

  startQuiz() {
    this.currentQuestion = 0
    this.score = 0
    this.userAnswers = []
    this.typeScores = { mcq: 0, fill: 0, tf: 0, match: 0, voice: 0 }
    this.showScreen("quiz-screen")
    this.displayQuestion()
  }

  displayQuestion() {
    const question = this.questions[this.currentQuestion]
    const questionText = document.getElementById("question-text")
    const questionCounter = document.getElementById("question-counter")
    const quizType = document.getElementById("quiz-type")
    const progressFill = document.getElementById("progress-fill")

    // Update progress
    const progress = ((this.currentQuestion + 1) / this.questions.length) * 100
    progressFill.style.width = `${progress}%`
    questionCounter.textContent = `${this.currentQuestion + 1} / ${this.questions.length}`

    // Update quiz type indicator
    const typeNames = {
      mcq: "Multiple Choice",
      fill: "Fill in the Blanks",
      tf: "True or False",
      match: "Matching",
      voice: "Voice Recognition",
    }
    quizType.textContent = typeNames[question.type]

    // Hide all question containers
    document
      .querySelectorAll(
        ".options-container, .fill-blanks-container, .true-false-container, .matching-container, .voice-agent-container",
      )
      .forEach((container) => {
        container.classList.remove("active")
      })

    // Display question based on type
    questionText.textContent = question.question

    switch (question.type) {
      case "mcq":
        this.displayMCQ(question)
        break
      case "fill":
        this.displayFillBlanks(question)
        break
      case "tf":
        this.displayTrueFalse(question)
        break
      case "match":
        this.displayMatching(question)
        break
      case "voice":
        this.displayVoiceAgent(question)
        break
    }

    // Update navigation buttons
    document.getElementById("prev-btn").disabled = this.currentQuestion === 0
    document.getElementById("next-btn").style.display =
      this.currentQuestion === this.questions.length - 1 ? "none" : "inline-block"
    document.getElementById("submit-btn").style.display =
      this.currentQuestion === this.questions.length - 1 ? "inline-block" : "none"
  }

  displayMCQ(question) {
    const container = document.getElementById("mcq-options")
    container.classList.add("active")
    container.innerHTML = ""

    question.options.forEach((option, index) => {
      const optionDiv = document.createElement("div")
      optionDiv.className = "mcq-option"
      optionDiv.textContent = option
      optionDiv.addEventListener("click", () => this.selectMCQOption(index))

      if (this.userAnswers[this.currentQuestion] === index) {
        optionDiv.classList.add("selected")
      }

      container.appendChild(optionDiv)
    })
  }

  selectMCQOption(index) {
    this.userAnswers[this.currentQuestion] = index
    document.querySelectorAll(".mcq-option").forEach((option, i) => {
      option.classList.toggle("selected", i === index)
    })
  }

  displayFillBlanks(question) {
    const container = document.getElementById("fill-blanks")
    container.classList.add("active")

    const sentencePart1 = document.getElementById("sentence-part1")
    const sentencePart2 = document.getElementById("sentence-part2")
    const dropZone = document.getElementById("drop-zone")
    const dragOptions = container.querySelector(".drag-options")

    sentencePart1.textContent = question.sentence[0]
    sentencePart2.textContent = question.sentence[1]

    // Reset drop zone
    dropZone.textContent = "Drop here"
    dropZone.classList.remove("filled")

    // Create drag options
    dragOptions.innerHTML = ""
    question.options.forEach((option, index) => {
      const dragOption = document.createElement("div")
      dragOption.className = "drag-option"
      dragOption.textContent = option
      dragOption.draggable = true
      dragOption.dataset.index = index

      dragOption.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", index)
        dragOption.classList.add("dragging")
      })

      dragOption.addEventListener("dragend", () => {
        dragOption.classList.remove("dragging")
      })

      dragOptions.appendChild(dragOption)
    })

    // Set up drop zone
    dropZone.addEventListener("dragover", (e) => {
      e.preventDefault()
      dropZone.classList.add("drag-over")
    })

    dropZone.addEventListener("dragleave", () => {
      dropZone.classList.remove("drag-over")
    })

    dropZone.addEventListener("drop", (e) => {
      e.preventDefault()
      const optionIndex = Number.parseInt(e.dataTransfer.getData("text/plain"))
      const optionText = question.options[optionIndex]

      dropZone.textContent = optionText
      dropZone.classList.remove("drag-over")
      dropZone.classList.add("filled")

      this.userAnswers[this.currentQuestion] = optionIndex
    })

    // Restore previous answer if exists
    if (this.userAnswers[this.currentQuestion] !== undefined) {
      const answerIndex = this.userAnswers[this.currentQuestion]
      dropZone.textContent = question.options[answerIndex]
      dropZone.classList.add("filled")
    }
  }

  displayTrueFalse(question) {
    const container = document.getElementById("true-false")
    container.classList.add("active")

    const checkboxes = container.querySelectorAll('input[type="checkbox"]')
    checkboxes.forEach((checkbox) => {
      checkbox.checked = false
      checkbox.addEventListener("change", (e) => {
        // Uncheck other checkboxes
        checkboxes.forEach((cb) => {
          if (cb !== e.target) cb.checked = false
        })

        if (e.target.checked) {
          this.userAnswers[this.currentQuestion] = e.target.value === "true"
        } else {
          delete this.userAnswers[this.currentQuestion]
        }
      })
    })

    // Restore previous answer if exists
    if (this.userAnswers[this.currentQuestion] !== undefined) {
      const answer = this.userAnswers[this.currentQuestion]
      const targetCheckbox = container.querySelector(`input[value="${answer}"]`)
      if (targetCheckbox) targetCheckbox.checked = true
    }
  }

  displayMatching(question) {
    const container = document.getElementById("matching")
    container.classList.add("active")

    const leftColumn = container.querySelector(".left-column")
    const rightColumn = container.querySelector(".right-column")

    leftColumn.innerHTML = ""
    rightColumn.innerHTML = ""

    // Shuffle right column for difficulty
    const shuffledPairs = [...question.pairs].sort(() => Math.random() - 0.5)

    question.pairs.forEach((pair, index) => {
      const leftItem = document.createElement("div")
      leftItem.className = "match-item"
      leftItem.textContent = pair.tamil
      leftItem.dataset.index = index
      leftColumn.appendChild(leftItem)
    })

    shuffledPairs.forEach((pair, index) => {
      const rightItem = document.createElement("div")
      rightItem.className = "match-item"
      rightItem.textContent = pair.english
      rightItem.dataset.originalIndex = question.pairs.findIndex((p) => p.english === pair.english)
      rightColumn.appendChild(rightItem)
    })

    // Set up canvas for drawing lines
    this.canvas = document.getElementById("matching-canvas")
    this.ctx = this.canvas.getContext("2d")
    this.resizeCanvas()

    // Add click handlers for matching
    this.setupMatching()

    // Restore previous connections if any
    this.restoreMatchingConnections()
  }

  setupMatching() {
    let selectedLeft = null
    let selectedRight = null

    const leftItems = document.querySelectorAll(".left-column .match-item")
    const rightItems = document.querySelectorAll(".right-column .match-item")

    leftItems.forEach((item) => {
      item.addEventListener("click", () => {
        if (selectedLeft) selectedLeft.classList.remove("selected")
        selectedLeft = item
        item.classList.add("selected")

        if (selectedRight) {
          this.createConnection(selectedLeft, selectedRight)
          selectedLeft.classList.remove("selected")
          selectedRight.classList.remove("selected")
          selectedLeft = null
          selectedRight = null
        }
      })
    })

    rightItems.forEach((item) => {
      item.addEventListener("click", () => {
        if (selectedRight) selectedRight.classList.remove("selected")
        selectedRight = item
        item.classList.add("selected")

        if (selectedLeft) {
          this.createConnection(selectedLeft, selectedRight)
          selectedLeft.classList.remove("selected")
          selectedRight.classList.remove("selected")
          selectedLeft = null
          selectedRight = null
        }
      })
    })
  }

  createConnection(leftItem, rightItem) {
    const leftIndex = Number.parseInt(leftItem.dataset.index)
    const rightIndex = Number.parseInt(rightItem.dataset.originalIndex)

    // Remove existing connections for these items
    this.matchingConnections = this.matchingConnections.filter(
      (conn) => conn.left !== leftIndex && conn.right !== rightIndex,
    )

    // Add new connection
    this.matchingConnections.push({ left: leftIndex, right: rightIndex })

    // Update visual state
    leftItem.classList.add("matched")
    rightItem.classList.add("matched")

    // Store answer
    if (!this.userAnswers[this.currentQuestion]) {
      this.userAnswers[this.currentQuestion] = []
    }
    this.userAnswers[this.currentQuestion] = [...this.matchingConnections]

    this.drawConnections()
  }

  drawConnections() {
    if (!this.ctx) return

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    this.ctx.strokeStyle = "#667eea"
    this.ctx.lineWidth = 3

    const leftItems = document.querySelectorAll(".left-column .match-item")
    const rightItems = document.querySelectorAll(".right-column .match-item")

    this.matchingConnections.forEach((conn) => {
      const leftItem = leftItems[conn.left]
      const rightItem = Array.from(rightItems).find(
        (item) => Number.parseInt(item.dataset.originalIndex) === conn.right,
      )

      if (leftItem && rightItem) {
        const leftRect = leftItem.getBoundingClientRect()
        const rightRect = rightItem.getBoundingClientRect()
        const canvasRect = this.canvas.getBoundingClientRect()

        const startX = leftRect.right - canvasRect.left
        const startY = leftRect.top + leftRect.height / 2 - canvasRect.top
        const endX = rightRect.left - canvasRect.left
        const endY = rightRect.top + rightRect.height / 2 - canvasRect.top

        this.ctx.beginPath()
        this.ctx.moveTo(startX, startY)
        this.ctx.lineTo(endX, endY)
        this.ctx.stroke()
      }
    })
  }

  resizeCanvas() {
    if (!this.canvas) return

    const container = this.canvas.parentElement
    this.canvas.width = container.offsetWidth
    this.canvas.height = container.offsetHeight
  }

  restoreMatchingConnections() {
    if (this.userAnswers[this.currentQuestion]) {
      this.matchingConnections = [...this.userAnswers[this.currentQuestion]]

      const leftItems = document.querySelectorAll(".left-column .match-item")
      const rightItems = document.querySelectorAll(".right-column .match-item")

      this.matchingConnections.forEach((conn) => {
        const leftItem = leftItems[conn.left]
        const rightItem = Array.from(rightItems).find(
          (item) => Number.parseInt(item.dataset.originalIndex) === conn.right,
        )

        if (leftItem && rightItem) {
          leftItem.classList.add("matched")
          rightItem.classList.add("matched")
        }
      })

      setTimeout(() => this.drawConnections(), 100)
    }
  }

  initVoiceAgent() {
    // Check if speech synthesis is available
    if (!("speechSynthesis" in window)) {
      console.warn("Speech synthesis not supported")
      return
    }

    // Cancel any existing speech
    this.speechSynthesis.cancel()

    // Function to load voices with retry mechanism
    const loadVoices = () => {
      const voices = this.speechSynthesis.getVoices()
      console.log("Available voices:", voices.length)

      if (voices.length > 0) {
        console.log(
          "Voice details:",
          voices.map((v) => `${v.name} (${v.lang})`),
        )
        this.setupVoice()
        return true
      }
      return false
    }

    // Try to load voices immediately
    if (!loadVoices()) {
      // If no voices loaded, wait for the event
      this.speechSynthesis.addEventListener("voiceschanged", () => {
        console.log("Voices changed event fired")
        loadVoices()
      })

      // Also try with delays as fallback
      setTimeout(() => {
        if (!loadVoices()) {
          console.log("Retrying voice loading...")
          setTimeout(loadVoices, 2000)
        }
      }, 1000)
    }
  }

  setupVoice() {
    const voices = this.speechSynthesis.getVoices()
    // Try to find a voice that supports Tamil or use default
    this.currentVoice =
      voices.find(
        (voice) =>
          voice.lang.includes("ta") || voice.lang.includes("hi") || voice.name.toLowerCase().includes("indian"),
      ) || voices[0]
  }

  displayVoiceAgent(question) {
    const container = document.getElementById("voice-agent")
    container.classList.add("active")

    const voiceOptions = container.querySelector(".voice-options")
    const playBtn = document.getElementById("play-voice")
    const replayBtn = document.getElementById("replay-voice")
    const waveform = container.querySelector(".voice-waveform")

    // Create options
    voiceOptions.innerHTML = ""
    question.options.forEach((option, index) => {
      const optionDiv = document.createElement("div")
      optionDiv.className = "voice-option"
      optionDiv.textContent = option
      optionDiv.addEventListener("click", () => this.selectVoiceOption(index))

      if (this.userAnswers[this.currentQuestion] === index) {
        optionDiv.classList.add("selected")
      }

      voiceOptions.appendChild(optionDiv)
    })

    // Remove existing event listeners
    playBtn.replaceWith(playBtn.cloneNode(true))
    replayBtn.replaceWith(replayBtn.cloneNode(true))

    // Get fresh references
    const newPlayBtn = document.getElementById("play-voice")
    const newReplayBtn = document.getElementById("replay-voice")

    // Set up voice controls
    newPlayBtn.onclick = () => this.playTamilWord(question)
    newReplayBtn.onclick = () => this.playTamilWord(question)

    // Reset states
    newReplayBtn.disabled = false // Enable replay button
    waveform.classList.remove("playing")
    this.isPlaying = false

    // Initialize voice synthesis
    this.initVoiceAgent()

    // Show instruction to click play button
    const instruction = container.querySelector(".voice-instruction")
    instruction.innerHTML = "🎧 Click the Play Audio button to hear the Tamil word!"
  }

  playTamilWord(question) {
    if (this.isPlaying) {
      // Stop current speech and try again
      this.speechSynthesis.cancel()
      setTimeout(() => this.playTamilWord(question), 100)
      return
    }

    const playBtn = document.getElementById("play-voice")
    const replayBtn = document.getElementById("replay-voice")
    const waveform = document.querySelector(".voice-waveform")

    // Check if speech synthesis is supported
    if (!("speechSynthesis" in window)) {
      this.showWordFallback(question.word)
      return
    }

    // Cancel any ongoing speech first
    this.speechSynthesis.cancel()

    // Wait a bit before starting new speech
    setTimeout(() => {
      // Create speech utterance
      const utterance = new SpeechSynthesisUtterance(question.word)

      // Get voices and select the best one
      const voices = this.speechSynthesis.getVoices()

      // Find the best voice for Tamil
      const bestVoice =
        voices.find(
          (voice) =>
            voice.lang.includes("ta") ||
            voice.lang.includes("hi") ||
            voice.name.toLowerCase().includes("tamil") ||
            voice.name.toLowerCase().includes("hindi") ||
            voice.name.toLowerCase().includes("indian"),
        ) ||
        voices.find((voice) => voice.default) ||
        voices[0]

      if (bestVoice) {
        utterance.voice = bestVoice
      }

      // Configure speech settings
      utterance.rate = 0.5 // Very slow for clarity
      utterance.pitch = 1.0 // Normal pitch
      utterance.volume = 1.0 // Full volume
      utterance.lang = "ta-IN" // Tamil language

      // Set up event listeners
      utterance.onstart = () => {
        console.log("Speech started successfully")
        this.isPlaying = true
        playBtn.disabled = true
        replayBtn.disabled = true
        waveform.classList.add("playing")
        playBtn.querySelector(".voice-text").textContent = "Playing..."
      }

      utterance.onend = () => {
        console.log("Speech completed")
        this.isPlaying = false
        playBtn.disabled = false
        replayBtn.disabled = false
        waveform.classList.remove("playing")
        playBtn.querySelector(".voice-text").textContent = "Play Audio"
      }

      utterance.onerror = (event) => {
        console.error("Speech error:", event.error)
        this.isPlaying = false
        playBtn.disabled = false
        replayBtn.disabled = false
        waveform.classList.remove("playing")
        playBtn.querySelector(".voice-text").textContent = "Play Audio"

        // Try alternative approach
        if (event.error === "interrupted") {
          console.log("Retrying speech after interruption...")
          setTimeout(() => this.playTamilWordAlternative(question), 500)
        } else {
          this.showWordFallback(question.word)
        }
      }

      // Speak the word
      console.log("Speaking word:", question.word)
      this.speechSynthesis.speak(utterance)
    }, 200) // Small delay to ensure clean start
  }

  // Alternative method for problematic cases
  playTamilWordAlternative(question) {
    if (this.isPlaying) return

    console.log("Using alternative speech method")

    // Create a simple utterance with minimal settings
    const utterance = new SpeechSynthesisUtterance(question.word)

    // Use default voice with basic settings
    utterance.rate = 0.7
    utterance.pitch = 1.0
    utterance.volume = 1.0

    const playBtn = document.getElementById("play-voice")
    const replayBtn = document.getElementById("replay-voice")
    const waveform = document.querySelector(".voice-waveform")

    utterance.onstart = () => {
      this.isPlaying = true
      playBtn.disabled = true
      replayBtn.disabled = true
      waveform.classList.add("playing")
      playBtn.querySelector(".voice-text").textContent = "Playing..."
    }

    utterance.onend = () => {
      this.isPlaying = false
      playBtn.disabled = false
      replayBtn.disabled = false
      waveform.classList.remove("playing")
      playBtn.querySelector(".voice-text").textContent = "Play Audio"
    }

    utterance.onerror = () => {
      this.isPlaying = false
      playBtn.disabled = false
      replayBtn.disabled = false
      waveform.classList.remove("playing")
      playBtn.querySelector(".voice-text").textContent = "Play Audio"

      // Final fallback - show the word
      this.showWordFallback(question.word)
    }

    this.speechSynthesis.speak(utterance)
  }

  selectVoiceOption(index) {
    this.userAnswers[this.currentQuestion] = index
    document.querySelectorAll(".voice-option").forEach((option, i) => {
      option.classList.toggle("selected", i === index)
    })
  }

  nextQuestion() {
    if (this.currentQuestion < this.questions.length - 1) {
      this.currentQuestion++
      this.displayQuestion()
    }
  }

  prevQuestion() {
    if (this.currentQuestion > 0) {
      this.currentQuestion--
      this.displayQuestion()
    }
  }

  submitQuiz() {
    this.calculateScore()
    this.showResults()
  }

  calculateScore() {
    this.score = 0
    this.typeScores = { mcq: 0, fill: 0, tf: 0, match: 0, voice: 0 }

    this.questions.forEach((question, index) => {
      const userAnswer = this.userAnswers[index]
      let isCorrect = false

      switch (question.type) {
        case "mcq":
        case "fill":
          isCorrect = userAnswer === question.correct
          break
        case "tf":
          isCorrect = userAnswer === question.correct
          break
        case "match":
          if (userAnswer && userAnswer.length === question.pairs.length) {
            isCorrect = userAnswer.every((conn) => conn.left === conn.right)
          }
          break
        case "voice":
          isCorrect = userAnswer === question.correct
          break
      }

      if (isCorrect) {
        this.score++
        this.typeScores[question.type]++
      }
    })
  }

  showResults() {
    this.showScreen("results-screen")

    const scoreDisplay = document.getElementById("score-display")
    const percentage = Math.round((this.score / this.questions.length) * 100)

    scoreDisplay.textContent = `${this.score}/${this.questions.length} (${percentage}%)`

    if (percentage >= 80) {
      scoreDisplay.className = "score-display excellent"
    } else if (percentage >= 60) {
      scoreDisplay.className = "score-display good"
    } else {
      scoreDisplay.className = "score-display needs-improvement"
    }

    // Update type scores
    document.getElementById("mcq-score").textContent = `${this.typeScores.mcq}/10`
    document.getElementById("fill-score").textContent = `${this.typeScores.fill}/10`
    document.getElementById("tf-score").textContent = `${this.typeScores.tf}/10`
    document.getElementById("match-score").textContent = `${this.typeScores.match}/10`
    document.getElementById("voice-score").textContent = `${this.typeScores.voice}/10`
  }

  restartQuiz() {
    this.startQuiz()
  }

  reviewAnswers() {
    // This could be implemented to show a detailed review
    alert("Review feature coming soon! 📚")
  }

  testVoice() {
    const testUtterance = new SpeechSynthesisUtterance("அம்மா")
    testUtterance.rate = 0.6
    testUtterance.pitch = 1.2
    testUtterance.volume = 1

    testUtterance.onstart = () => console.log("Test voice started")
    testUtterance.onend = () => console.log("Test voice ended")
    testUtterance.onerror = (e) => console.error("Test voice error:", e)

    this.speechSynthesis.speak(testUtterance)
  }
}

// Initialize the quiz when the page loads
document.addEventListener("DOMContentLoaded", () => {
  window.tamilQuiz = new TamilQuiz()
  window.tamilQuiz.initVoiceAgent()
})

// Handle window resize for matching canvas
window.addEventListener("resize", () => {
  const quiz = window.tamilQuiz
  if (quiz && quiz.canvas) {
    quiz.resizeCanvas()
    setTimeout(() => quiz.drawConnections(), 100)
  }
})
