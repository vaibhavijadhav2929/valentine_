/* ================================================
   VALENTINE WEEK QUIZ WEBSITE
   Date-based unlocking with MCQ quiz games
   ================================================ */

// ========================================
// GLOBAL STATE
// ========================================

let valentineName = '';
let valentineNickname = '';
let selectedDateKey = '';
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

// ========================================
// VALENTINE WEEK DATA WITH QUIZ QUESTIONS
// ========================================

const valentineWeek = {
  '02-07': {
    emoji: '🌹',
    title: 'Rose Day',
    date: 'February 7',
    image: 'assets/images/rose-day.jpg',
    getMessage: (nickname) => `My dear baby, every rose reminds me of you. Your beauty, your grace, your love - they bloom in my heart like the most precious rose in the garden. Today, I celebrate you, my eternal rose. 🌹💕`,
    quiz: [
      {
        question: 'Which fruit do I like the most?',
        options: ['Mango', 'Apple', 'Strawberry', 'Banana'],
        correct: 2 // Index of correct answer (Strawberry)
      },
      {
        question: 'Which color do I love the most?',
        options: ['Pink', 'Black', 'Blue', 'White'],
        correct: 3 // White
      },
      {
        question: 'Which flower is my favorite?',
        options: ['Rose', 'Lily', 'Sunflower', 'Tulip'],
        correct: 2 // Sunflower
      }
    ]
  },
  '02-08': {
    emoji: '💍',
    title: 'Propose Day',
    date: 'February 8',
    image: 'assets/images/propose-day.jpg',
    getMessage: (nickname) => `My dear baby, from the moment I met you, I knew my life would never be the same. You are my today and all of my tomorrows. Will you be mine, forever and always? 💍💕`,
    quiz: [
      {
        question: 'What kind of food do I enjoy the most?',
        options: ['Pizza', 'Biryani', 'Chinese', 'Home food'],
        correct: 0 // Pizza
      },
      {
        question: 'What do I prefer more?',
        options: ['Sweet', 'Spicy', 'Both', 'Depends on mood'],
        correct: 3 // Depends on mood
      },
      {
        question: 'My favorite time of the day?',
        options: ['Morning', 'Afternoon', 'Evening', 'Night'],
        correct: 3 // Night
      }
    ]
  },
  '02-09': {
    emoji: '🍫',
    title: 'Chocolate Day',
    date: 'February 9',
    image: 'assets/images/chocolate-day.jpg',
    getMessage: (nickname) => `Life with you, my dear baby, is sweeter than the finest chocolate. Every moment we share is a delicious treat that I want to savor forever. You make my world infinitely sweeter. 🍫💕`,
    quiz: [
      {
        question: 'Which chocolate do I like the most?',
        options: ['Dairy Milk', 'KitKat', 'Ferrero Rocher', 'Oreo Silk'],
        correct: 3 // Oreo Silk
      },
      {
        question: 'I prefer…',
        options: ['Dark chocolate', 'Milk chocolate', 'White chocolate', 'All of them'],
        correct: 3 // All of them
      },
      {
        question: 'One sweet thing I can never say no to?',
        options: ['Cake', 'Ice-cream', 'Chocolate', 'Pastry'],
        correct: 3 // Pastry
      }
    ]
  },
  '02-10': {
    emoji: '🧸',
    title: 'Teddy Day',
    date: 'February 10',
    image: 'assets/images/teddy-day.jpg',
    getMessage: (nickname) => `My dear baby, you bring me comfort, warmth, and endless cuddles. Just like a teddy bear, you're my safe place, my source of joy, and my forever companion. 🧸💕`,
    quiz: [
      {
        question: 'What do I like more?',
        options: ['Hugs', 'Kisses', 'Holding hands', 'All'],
        correct: 0 // Hugs
      },
      {
        question: 'What comforts me the most when I\'m sad?',
        options: ['Talking', 'Music', 'Sleep', 'Food'],
        correct: 0 // Talking
      },
      {
        question: 'What always makes me smile?',
        options: ['Compliments', 'Memories', 'You', 'Surprises'],
        correct: 2 // You
      }
    ]
  },
  '02-11': {
    emoji: '🤝',
    title: 'Promise Day',
    date: 'February 11',
    image: 'assets/images/promise-day.jpg',
    getMessage: (nickname) => `My dear baby, I promise to love you more with each passing day. I promise to be your strength when you're weak, your joy when you're sad, and your forever when you need certainty. These promises are sealed with all my love. 💫💕`,
    quiz: [
      {
        question: 'What matters more to me?',
        options: ['Trust', 'Love', 'Care', 'Understanding'],
        correct: 1 // Love
      },
      {
        question: 'Which promise means the most to me?',
        options: ['Always stay', 'Always support', 'Always be honest', 'Never give up'],
        correct: 0 // Always stay
      },
      {
        question: 'One thing I never want to lose?',
        options: ['Love', 'Trust', 'You', 'Memories'],
        correct: 2 // You
      }
    ]
  },
  '02-12': {
    emoji: '🤗',
    title: 'Hug Day',
    date: 'February 12',
    image: 'assets/images/hug-day.jpg',
    getMessage: (nickname) => `My dear baby, your hugs are my safe haven, my happy place, my home. In your arms, I find peace, love, and everything I've ever needed. Hold me close, today and always. 🤗💕`,
    quiz: [
      {
        question: 'When do I need hugs the most?',
        options: ['When sad', 'When tired', 'When I miss you', 'All the time'],
        correct: 3 // All the time
      },
      {
        question: 'Who makes me feel safest?',
        options: ['Family', 'Friends', 'You', 'Myself'],
        correct: 2 // You
      },
      {
        question: 'What calms me instantly?',
        options: ['Music', 'Silence', 'Your voice', 'Nature'],
        correct: 2 // Your voice
      }
    ]
  },
  '02-13': {
    emoji: '💋',
    title: 'Kiss Day',
    date: 'February 13',
    image: 'assets/images/kiss-day.jpg',
    getMessage: (nickname) => `Every kiss with you, my dear baby, writes a new chapter in our love story. Your lips on mine feel like coming home. Each kiss is a promise, a celebration, a forever moment. 💋💕`,
    quiz: [
      {
        question: 'What kind of kisses do I like?',
        options: ['Forehead', 'Cheeks', 'Surprise', 'All'],
        correct: 3 // All
      },
      {
        question: 'What makes my heart race?',
        options: ['Compliments', 'Eye contact', 'Touch', 'All of these'],
        correct: 3 // All of these
      },
      {
        question: 'One romantic thing I secretly love?',
        options: ['Love letters', 'Late night talks', 'Surprises', 'Holding hands'],
        correct: 2 // Surprises
      }
    ]
  },
  '02-14': {
    emoji: '❤️',
    title: 'Valentine\'s Day',
    date: 'February 14',
    image: 'assets/images/valentine-day.jpg',
    getMessage: (nickname) => `My dear baby, you are my forever Valentine, my soulmate, my everything. Today and every day, I choose you. I love you more than words can express, more than actions can show. You are my heart, my home, my happily ever after. ❤️💕`,
    quiz: [
      {
        question: 'What makes me feel most loved?',
        options: ['Care', 'Time', 'Words', 'Gifts'],
        correct: 0 // Care
      },
      {
        question: 'My love language is…',
        options: ['Words', 'Actions', 'Time', 'Touch'],
        correct: 2 // Time
      },
      {
        question: 'My biggest happiness is…',
        options: ['Success', 'Peace', 'Love', 'You'],
        correct: 3 // You
      }
    ]
  }
};

// ========================================
// FLOATING HEARTS BACKGROUND
// ========================================

function createFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];

  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 4 + 8) + 's';
    heart.style.fontSize = (Math.random() * 10 + 20) + 'px';

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
  }, 800);
}

// ========================================
// FORM SUBMISSION
// ========================================

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {

  // Form submission handler
  document.getElementById('valentineForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form values
    valentineName = document.getElementById('realName').value.trim();
    valentineNickname = document.getElementById('nickname').value.trim();
    const dateInput = document.getElementById('selectedDate').value;

    if (!valentineName || !valentineNickname || !dateInput) {
      alert('💕 Please fill in all fields to unlock today\'s love!');
      return;
    }

    // PASSWORD CHECK
    if (valentineNickname.toLowerCase() !== 'kale') {
      alert('🔒 Access Denied! Wrong password.');
      return;
    }

    // Convert date to MM-DD format
    // Parse manual Date (Expected: DD-MM, e.g., 14-02)
    // We split by any non-digit separator to be robust
    const parts = dateInput.split(/[-/.]/);

    if (parts.length < 2) {
      alert('📅 Please enter date in DD-MM format (e.g. 14-02)');
      return;
    }

    const dayStr = parts[0].trim().padStart(2, '0');
    const monthStr = parts[1].trim().padStart(2, '0');

    // Internal key format is MM-DD
    selectedDateKey = `${monthStr}-${dayStr}`;

    // STRICT DATE CHECK: Only allow opening TODAY'S content
    const today = new Date();
    const tDay = String(today.getDate()).padStart(2, '0');
    const tMonth = String(today.getMonth() + 1).padStart(2, '0');
    const todayKey = `${tMonth}-${tDay}`;

    // Debug help: If it's not the date, block it.
    // NOTE: Remove this block if you want to test other dates freely!
    if (selectedDateKey !== todayKey) {
      const message = `Today is: <span style="color:#e91e63; font-weight:bold;">${tDay}-${tMonth}</span><br>You tried: ${dayStr}-${monthStr}<br><br>No peeking ahead, my love! 😉💕`;
      showCustomModal("Wait! 🚧", message, "🚧");
      return;
    }

    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    // Hide landing page and show day content
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');

    // Show the selected day's content
    showDayContent(selectedDateKey);
  });

  // Back button handler
  document.getElementById('backBtn').addEventListener('click', function () {
    document.getElementById('mainContent').classList.add('hidden');
    document.getElementById('landingPage').classList.remove('hidden');

    // Reset form
    document.getElementById('valentineForm').reset();
    valentineName = '';
    valentineNickname = '';
    selectedDateKey = '';
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
  });

  // Initialize floating hearts
  createFloatingHearts();
});

// ========================================
// SHOW DAY CONTENT
// ========================================

function showDayContent(dateKey) {
  const day = valentineWeek[dateKey];
  const container = document.getElementById('dayContainer');

  // If date not in valentineWeek, show error
  if (!day) {
    container.innerHTML = `
      <div class="day-card fade-in">
        <div class="day-header">
          <span class="day-emoji">💕</span>
          <h1 class="day-title">Oops!</h1>
        </div>
        <div class="day-message">
          <p>This date is not part of Valentine Week (Feb 7-14). Please go back and select a date during Valentine Week! 💖</p>
        </div>
      </div>
    `;
    return;
  }

  // SPECIAL CHECK FOR VALENTINE'S DAY (FEB 14)
  if (dateKey === '02-14') {
    showValentineSpecial();
    return;
  }

  // STANDARD DAY CONTENT (No Image, Standard Quiz)
  const dayHTML = `
    <div class="day-card fade-in">
      <div class="day-header">
        <span class="day-emoji">${day.emoji}</span>
        <h1 class="day-title">${day.title}</h1>
        <p class="day-date">${day.date}</p>
      </div>
      
      <!-- Image section removed as requested -->
      
      <div class="day-message">
        <p>${day.getMessage(`<span class="personalized-name">${valentineNickname}</span>`)}</p>
      </div>
      
      <div class="quiz-section">
        <h3 class="quiz-title">💖 How Well Do You Know Me? 💖</h3>
        <div class="quiz-progress">
          <span id="questionNumber">Question 1 of ${day.quiz.length}</span>
          <span id="currentScore">Score: 0/${day.quiz.length}</span>
        </div>
        <div id="quizContainer"></div>
      </div>
    </div>
  `;

  container.innerHTML = dayHTML;

  // Start quiz
  showQuestion(dateKey);
}

// ========================================
// SPECIAL VALENTINE'S DAY (FEB 14)
// ========================================

function showValentineSpecial() {
  const container = document.getElementById('dayContainer');
  window.valQuestionCount = 0; // Track progress

  container.innerHTML = `
    <div class="valentine-special text-center fade-in">
      
      <!-- 1. Intro Message -->
      <div class="val-intro">
        <div class="pulsing-heart-large">❤️</div>
        <h1 class="val-title">Will You Be My Valentine Forever?</h1>
        <p class="val-subtitle">This day is not just about love, it's about choosing you... every day 💕</p>
      </div>

      <!-- 2. Special Questions -->
      <div class="val-questions-section">
        
        <!-- Q1 -->
        <div class="val-question-card" id="valQ1">
          <p class="val-q-text">1. What do you think our love is?</p>
          <div class="val-options">
            <button class="val-btn" onclick="checkValAnswer(this, false)">A moment</button>
            <button class="val-btn" onclick="checkValAnswer(this, false)">A phase</button>
            <button class="val-btn" onclick="checkValAnswer(this, false)">A beautiful story</button>
            <button class="val-btn correct-opt" onclick="checkValAnswer(this, true, 1)">Forever ❤️</button>
          </div>
          <div class="val-feedback"></div>
        </div>

        <!-- Q2 -->
        <div class="val-question-card hidden" id="valQ2">
          <p class="val-q-text">2. If I ask you something today, what would you say?</p>
          <div class="val-options">
            <button class="val-btn" onclick="checkValAnswer(this, false)">Maybe</button>
            <button class="val-btn" onclick="checkValAnswer(this, false)">Let's see</button>
            <button class="val-btn" onclick="checkValAnswer(this, false)">I need time</button>
            <button class="val-btn correct-opt" onclick="checkValAnswer(this, true, 2)">Yes, always 💖</button>
          </div>
          <div class="val-feedback"></div>
        </div>

        <!-- Q3 -->
        <div class="val-question-card hidden" id="valQ3">
          <p class="val-q-text">3. What do you want us to be?</p>
          <div class="val-options">
            <button class="val-btn" onclick="checkValAnswer(this, false)">Just memories</button>
            <button class="val-btn" onclick="checkValAnswer(this, false)">A chapter</button>
            <button class="val-btn" onclick="checkValAnswer(this, false)">Best friends</button>
            <button class="val-btn correct-opt" onclick="checkValAnswer(this, true, 3)">Valentine forever 💑</button>
          </div>
          <div class="val-feedback"></div>
        </div>

      </div>

      <!-- 3. Forever Proposal (Hidden Initially) -->
      <div id="foreverProposal" class="hidden fade-in-up">
        <div class="proposal-card">
          <h2 class="proposal-text">Will you be my Valentine forever? 💍❤️</h2>
          <div class="proposal-buttons">
            <button class="proposal-btn" onclick="acceptProposal()">Yes, always 💖</button>
            <button class="proposal-btn" onclick="acceptProposal()">Forever and more 🥰</button>
          </div>
          <div id="proposalResult"></div>
        </div>

        <!-- 4. I Love You Section (Hidden Initially) -->
        <div id="loveRevealSection" class="hidden"></div>

        <!-- 5. Final Message -->
        <div class="val-final-note hidden" id="valFinalNote">
          <p>No matter the days, the scores, or the questions,<br>my heart chose you long ago ❤️</p>
        </div>

        <!-- 6. Memory Touch -->
        <div class="val-memories hidden" id="valMemories">
          <h3 class="memories-title">This is my favorite love story 💕</h3>
          <div class="val-photos-grid">
             ${getValentinePhotos()}
          </div>
        </div>

      </div>
      
    </div>
  `;
}

function checkValAnswer(btn, isCorrect, qNum) {
  const parent = btn.parentElement;
  const feedback = parent.nextElementSibling;

  // Disable options in this card
  const siblings = parent.querySelectorAll('.val-btn');
  siblings.forEach(b => b.disabled = true);

  if (isCorrect) {
    btn.classList.add('val-correct');
    feedback.innerHTML = '<span class="val-correct-msg">You chose my heart 🥹💘</span>';
    createHeartBurst();

    // Move to next stage
    setTimeout(() => {
      if (qNum === 1) {
        document.getElementById('valQ2').classList.remove('hidden');
        document.getElementById('valQ2').scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (qNum === 2) {
        document.getElementById('valQ3').classList.remove('hidden');
        document.getElementById('valQ3').scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (qNum === 3) {
        document.getElementById('foreverProposal').classList.remove('hidden');
        document.getElementById('foreverProposal').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1500);

  } else {
    btn.classList.add('val-wrong');
    feedback.innerHTML = '<span class="val-wrong-msg">My heart still waits for you 💕 (Try the one that feels forever!)</span>';

    // Re-enable to let them pick the right one
    setTimeout(() => {
      siblings.forEach(b => {
        if (!b.classList.contains('val-wrong')) {
          b.disabled = false;
        }
      });
    }, 1000);
  }
}

function acceptProposal() {
  const result = document.getElementById('proposalResult');
  const buttons = document.querySelectorAll('.proposal-btn');
  buttons.forEach(b => b.style.transform = 'scale(0)'); // shrink buttons

  setTimeout(() => {
    buttons.forEach(b => b.style.display = 'none');
    result.innerHTML = '<p class="proposal-success">Then it\'s you. Always you. Forever us 💞</p>';
    createMassiveConfetti();

    // Show I Love You Section after delay (Don't show memories yet)
    setTimeout(() => {
      showILoveYouSection();
    }, 1500);

  }, 500);
}

function showILoveYouSection() {
  const loveSection = document.getElementById('loveRevealSection');
  loveSection.classList.remove('hidden');
  loveSection.innerHTML = `
    <div class="love-reveal-container fade-in">
      <div class="love-text-reveal">
        <span class="l-letter">I</span> 
        <span class="l-letter">L</span>
        <span class="l-letter">O</span>
        <span class="l-letter">V</span>
        <span class="l-letter">E</span> 
        <span class="l-letter">Y</span>
        <span class="l-letter">O</span>
        <span class="l-letter">U</span>
        <span class="l-heart">❤️</span>
      </div>
      
      <p class="love-confession text-fade-in">I don't just love you for today,<br>I love you for every tomorrow ❤️</p>
      
      <div class="heart-interaction">
        <div class="big-glowing-heart" onclick="handleHeartTap(this)">
          <span class="tap-text">Tap the heart to feel my love 💕</span>
           💖
        </div>
        <div id="heartTapResult"></div>
      </div>
      
      <div class="why-i-love-you">
        <h3 class="why-title">Why I Love You</h3>
        <div class="why-cards">
           ${getWhyLoveCards()}
        </div>
      </div>
      
      <p class="final-commitment">I choose you. Today, tomorrow, always ❤️</p>
    </div>
  `;

  // Scroll to the love section smoothly
  setTimeout(() => {
    loveSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Show final sections AFTER the love section is revealed
    setTimeout(() => {
      document.getElementById('valFinalNote').classList.remove('hidden');
      document.getElementById('valMemories').classList.remove('hidden');
    }, 2000);
  }, 500);
}

function handleHeartTap(element) {
  element.style.animation = 'heartBeat 0.5s infinite';
  const tapText = element.querySelector('.tap-text');
  if (tapText) tapText.style.display = 'none';

  createHeartBurst();

  const result = document.getElementById('heartTapResult');
  result.innerHTML = '<p class="heart-beat-msg">My heart beats only for you 💓</p>';
}

function getWhyLoveCards() {
  const reasons = [
    { text: "Your smile 😊", delay: "0s" },
    { text: "Your care 💕", delay: "0.5s" },
    { text: "Your voice 🎶", delay: "1s" },
    { text: "Just you 💖", delay: "1.5s" }
  ];

  return reasons.map(r => `
    <div class="why-card fade-in-up" style="animation-delay: ${r.delay}">
      ${r.text}
    </div>
  `).join('');
}

function getValentinePhotos() {
  // Try to use the photos already defined for 02-14
  if (typeof dayPhotos !== 'undefined' && dayPhotos['02-14']) {
    return dayPhotos['02-14'].slice(0, 2).map((photo, i) => `
      <div class="val-photo-frame" style="transform: rotate(${i % 2 === 0 ? '-2deg' : '2deg'})">
        <img src="${photo.src}" alt="Us" onerror="this.style.display='none'">
        <p class="val-photo-caption">${photo.caption}</p>
      </div>
    `).join('');
  }
  return '';
}

// ========================================
// QUIZ FUNCTIONS
// ========================================

function showQuestion(dateKey) {
  const day = valentineWeek[dateKey];
  const quiz = day.quiz;
  const container = document.getElementById('quizContainer');

  if (currentQuestionIndex >= quiz.length) {
    showQuizResults(dateKey);
    return;
  }

  const question = quiz[currentQuestionIndex];

  const questionHTML = `
    <div class="question-card fade-in">
      <h4 class="question-text">${question.question}</h4>
      <div class="options-container">
        ${question.options.map((option, index) => `
          <button class="option-btn" onclick="selectAnswer(${index}, ${question.correct}, '${dateKey}')">
            ${option}
          </button>
        `).join('')}
      </div>
      <div id="feedback"></div>
    </div>
  `;

  container.innerHTML = questionHTML;
}

function selectAnswer(selected, correct, dateKey) {
  const day = valentineWeek[dateKey];
  const buttons = document.querySelectorAll('.option-btn');
  const feedback = document.getElementById('feedback');

  // Disable all buttons
  buttons.forEach(btn => btn.disabled = true);

  // Check if answer is correct
  const isCorrect = selected === correct;

  // Mark correct and selected answers
  buttons.forEach((btn, index) => {
    if (index === correct) {
      btn.classList.add('correct');
    }
    if (index === selected && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  // Update score
  if (isCorrect) {
    score++;
    feedback.innerHTML = `
      <div class="feedback-message correct-feedback">
        <span class="feedback-icon">✨</span>
        <p>${getCorrectMessage()}</p>
      </div>
    `;
    createHeartBurst();
  } else {
    feedback.innerHTML = `
      <div class="feedback-message wrong-feedback">
        <span class="feedback-icon">💕</span>
        <p>${getWrongMessage()}</p>
      </div>
    `;
  }

  // Update score display
  document.getElementById('currentScore').textContent = `Score: ${score}/${day.quiz.length}`;

  // Store answer
  userAnswers.push({ selected, correct, isCorrect });

  // Show next button
  setTimeout(() => {
    if (currentQuestionIndex < day.quiz.length - 1) {
      feedback.innerHTML += `
        <button class="next-btn" onclick="nextQuestion('${dateKey}')">
          Next Question →
        </button>
      `;
    } else {
      feedback.innerHTML += `
        <button class="next-btn" onclick="showQuizResults('${dateKey}')">
          See Results 💖
        </button>
      `;
    }
  }, 1000);
}

function nextQuestion(dateKey) {
  currentQuestionIndex++;
  document.getElementById('questionNumber').textContent =
    `Question ${currentQuestionIndex + 1} of ${valentineWeek[dateKey].quiz.length}`;
  showQuestion(dateKey);
}

function showQuizResults(dateKey) {
  const day = valentineWeek[dateKey];
  const totalQuestions = day.quiz.length;
  const percentage = (score / totalQuestions) * 100;

  let resultMessage = '';
  let resultEmoji = '';

  if (percentage === 100) {
    resultMessage = 'You know me by heart 🥹💘';
    resultEmoji = '🎉';
  } else if (percentage >= 66) {
    resultMessage = 'You\'re learning my heart 💕';
    resultEmoji = '💖';
  } else {
    resultMessage = 'Still cute, still mine 😘';
    resultEmoji = '🥰';
  }

  const container = document.getElementById('quizContainer');
  container.innerHTML = `
    <div class="quiz-results fade-in">
      <div class="result-emoji">${resultEmoji}</div>
      <h3 class="result-score">You scored ${score} / ${totalQuestions} 💖</h3>
      <p class="result-message">${resultMessage}</p>
      <div class="result-hearts">💕 💖 💗 💝 💘</div>
    </div>
    
    <!-- ROMANTIC GAMES SECTION -->
    <div class="romantic-games-section fade-in" style="animation-delay: 0.5s;">
      <h2 class="section-title">💕 More Romantic Games 💕</h2>
      
      <!-- Game 1: Heart Finder -->
      <div class="mini-game-card">
        <h3 class="mini-game-title">❤️ Heart Finder</h3>
        <p class="mini-game-text">Find the heart that belongs to me 💘</p>
        <div class="hearts-container" id="heartFinderGame">
          ${generateHeartFinderHearts()}
        </div>
        <div id="heartFinderResult"></div>
      </div>
      
      <!-- Game 2: Love Choice -->
      <div class="mini-game-card">
        <h3 class="mini-game-title">💌 Love Choice</h3>
        <p class="mini-game-text">What do you choose today?</p>
        <div class="love-choice-options">
          <button class="love-choice-btn" onclick="selectLoveChoice('Hugs 🤗')">Hugs 🤗</button>
          <button class="love-choice-btn" onclick="selectLoveChoice('Kisses 💋')">Kisses 💋</button>
          <button class="love-choice-btn" onclick="selectLoveChoice('Holding hands 🤝')">Holding hands 🤝</button>
          <button class="love-choice-btn" onclick="selectLoveChoice('All with you 💖')">All with you 💖</button>
        </div>
        <div id="loveChoiceResult"></div>
      </div>
      
      <!-- Game 3: Tap for Love -->
      <div class="mini-game-card">
        <h3 class="mini-game-title">💞 Tap for Love</h3>
        <p class="mini-game-text">How much love can you send?</p>
        <button class="tap-love-btn" onclick="tapForLove()">
          Tap to send love 💕
        </button>
        <div class="love-counter">
          <span id="loveCount">0</span> hearts sent 💖
        </div>
        <div id="tapLoveResult"></div>
      </div>
    </div>
    

    
    <!-- FINAL MESSAGE -->
    <div class="final-love-message fade-in" style="animation-delay: 1.5s;">
      <p>No matter the score, you always win my heart ❤️</p>
    </div>
  `;

  createMassiveConfetti();

  // Initialize love counter
  window.loveCounter = 0;
}

// ========================================
// FEEDBACK MESSAGES
// ========================================

function getCorrectMessage() {
  const messages = [
    'Yes! You know me so well! 💖',
    'Perfect! That\'s exactly right! ✨',
    'Aww, you remembered! 🥰',
    'Correct! You\'re amazing! 💕',
    'That\'s right! You know my heart! 💗'
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function getWrongMessage() {
  const messages = [
    'Oops! But you\'re still adorable 😘',
    'Not quite, but I love that you tried! 💕',
    'Close! You\'ll get it next time 🥰',
    'That\'s okay, you\'re learning me! 💖',
    'Wrong answer, but right person! 😊'
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

// ========================================
// VISUAL EFFECTS
// ========================================

function createHeartBurst() {
  const container = document.getElementById('floatingHearts');
  const hearts = ['❤️', '💕', '💖', '💗', '💝', '💘'];

  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = (Math.random() * 100) + '%';
      heart.style.fontSize = (Math.random() * 15 + 25) + 'px';
      heart.style.animationDuration = '2s';

      container.appendChild(heart);
      setTimeout(() => heart.remove(), 2000);
    }, i * 50);
  }
}

function createMassiveConfetti() {
  const container = document.getElementById('floatingHearts');
  const colors = ['#ff6b9d', '#e91e63', '#9c27b0', '#ffd700', '#ff9800'];
  const shapes = ['❤️', '💕', '💖', '⭐', '✨'];

  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      const isEmoji = Math.random() > 0.5;

      if (isEmoji) {
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.fontSize = (Math.random() * 10 + 15) + 'px';
      } else {
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
      }

      confetti.style.position = 'absolute';
      confetti.style.left = (Math.random() * 100) + '%';
      confetti.style.top = '-50px';
      confetti.style.animation = `floatHeart ${Math.random() * 2 + 2}s linear`;

      container.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }, i * 20);
  }
}

// ========================================
// ROMANTIC MINI GAMES
// ========================================

// Game 1: Heart Finder
function generateHeartFinderHearts() {
  const hearts = ['💖', '💕', '💗', '💝', '💘', '❤️', '💓', '💞'];
  let html = '';
  for (let i = 0; i < 8; i++) {
    html += `<div class="floating-heart-game" onclick="clickHeart(this)">${hearts[i]}</div>`;
  }
  return html;
}

function clickHeart(element) {
  const result = document.getElementById('heartFinderResult');
  element.style.transform = 'scale(1.5)';
  element.style.transition = 'transform 0.3s ease';

  setTimeout(() => {
    result.innerHTML = `
      <div class="game-response">
        <p>Every heart chooses you 😘</p>
      </div>
    `;
    createHeartBurst();
  }, 300);
}

// Game 2: Love Choice
function selectLoveChoice(choice) {
  const result = document.getElementById('loveChoiceResult');
  const responses = {
    'Hugs 🤗': 'Your hugs are my favorite place in the world! 🤗💕',
    'Kisses 💋': 'Every kiss with you is magical! 💋✨',
    'Holding hands 🤝': 'Your hand in mine feels like home! 🤝💖',
    'All with you 💖': 'You chose everything! That\'s exactly what I want too! 💖😍'
  };

  result.innerHTML = `
    <div class="game-response">
      <p>${responses[choice]}</p>
    </div>
  `;

  createHeartBurst();

  // Disable buttons after selection
  document.querySelectorAll('.love-choice-btn').forEach(btn => {
    btn.disabled = true;
    btn.style.opacity = '0.6';
  });
}

// Game 3: Tap for Love
function tapForLove() {
  window.loveCounter = (window.loveCounter || 0) + 1;
  document.getElementById('loveCount').textContent = window.loveCounter;

  const result = document.getElementById('tapLoveResult');

  // Create floating heart at tap location
  const heart = document.createElement('div');
  heart.textContent = '💕';
  heart.className = 'tap-heart-animation';
  heart.style.position = 'absolute';
  heart.style.left = (Math.random() * 80 + 10) + '%';
  heart.style.fontSize = '2rem';
  heart.style.animation = 'floatHeart 2s ease-out';
  document.querySelector('.mini-game-card').appendChild(heart);
  setTimeout(() => heart.remove(), 2000);

  // Show message after 5 taps
  if (window.loveCounter >= 5 && !result.innerHTML) {
    result.innerHTML = `
      <div class="game-response">
        <p>Love sent successfully 😍</p>
        <p>You're filling my heart with so much love! 💖</p>
      </div>
    `;
    createMassiveConfetti();
  }
}

// ========================================
// PHOTO GALLERY
// ========================================

// Photo data for each day
const dayPhotos = {
  '02-07': [
    { src: 'assets/photos/rose-day-1.jpg', caption: 'Our first rose together 🌹' },
    { src: 'assets/photos/rose-day-2.jpg', caption: 'You make everything beautiful 💕' },
    { src: 'assets/photos/rose-day-3.jpg', caption: 'My favorite moment with you 💖' }
  ],
  '02-08': [
    { src: 'assets/photos/propose-day-1.jpg', caption: 'The day I knew forever 💍' },
    { src: 'assets/photos/propose-day-2.jpg', caption: 'You said yes to my heart 💕' },
    { src: 'assets/photos/propose-day-3.jpg', caption: 'Our love story begins 💖' }
  ],
  '02-09': [
    { src: 'assets/photos/chocolate-day-1.jpg', caption: 'Sweet moments with you 🍫' },
    { src: 'assets/photos/chocolate-day-2.jpg', caption: 'Life is sweeter together 💕' },
    { src: 'assets/photos/chocolate-day-3.jpg', caption: 'You\'re my favorite treat 💖' }
  ],
  '02-10': [
    { src: 'assets/photos/teddy-day-1.jpg', caption: 'Cuddles and comfort 🧸' },
    { src: 'assets/photos/teddy-day-2.jpg', caption: 'You\'re my safe place 💕' },
    { src: 'assets/photos/teddy-day-3.jpg', caption: 'Forever my teddy bear 💖' }
  ],
  '02-11': [
    { src: 'assets/photos/promise-day-1.jpg', caption: 'Promises sealed with love 🤝' },
    { src: 'assets/photos/promise-day-2.jpg', caption: 'Forever and always 💕' },
    { src: 'assets/photos/promise-day-3.jpg', caption: 'My promise to you 💖' }
  ],
  '02-12': [
    { src: 'assets/photos/hug-day-1.jpg', caption: 'In your arms, I\'m home 🤗' },
    { src: 'assets/photos/hug-day-2.jpg', caption: 'The warmest embrace 💕' },
    { src: 'assets/photos/hug-day-3.jpg', caption: 'Hold me forever 💖' }
  ],
  '02-13': [
    { src: 'assets/photos/kiss-day-1.jpg', caption: 'Every kiss tells a story 💋' },
    { src: 'assets/photos/kiss-day-2.jpg', caption: 'Sealed with a kiss 💕' },
    { src: 'assets/photos/kiss-day-3.jpg', caption: 'My favorite feeling 💖' }
  ],
  '02-14': [
    { src: 'assets/photos/valentine-day-1.jpg', caption: 'Forever my Valentine ❤️' },
    { src: 'assets/photos/valentine-day-2.jpg', caption: 'You are my everything 💕' },
    { src: 'assets/photos/valentine-day-3.jpg', caption: 'Our happily ever after 💖' },
    { src: 'assets/photos/valentine-day-4.jpg', caption: 'Love of my life 💗' }
  ]
};

function generatePhotoGallery(dateKey) {
  const photos = dayPhotos[dateKey] || [];

  if (photos.length === 0) {
    return '<p class="no-photos">Add your special photos to assets/photos/ folder 📸💕</p>';
  }

  return photos.map((photo, index) => `
    <div class="photo-card" onclick="openPhotoModal(${index}, '${dateKey}')" style="animation-delay: ${index * 0.2}s">
      <div class="photo-frame">
        <img src="${photo.src}" alt="Memory ${index + 1}" onerror="this.parentElement.innerHTML='<div class=\\'photo-placeholder\\'>📸<br>Add photo<br>here</div>'">
      </div>
      <p class="photo-text">${photo.caption}</p>
    </div>
  `).join('');
}

// Photo Modal
function openPhotoModal(index, dateKey) {
  const photos = dayPhotos[dateKey];
  const photo = photos[index];

  const modal = document.createElement('div');
  modal.className = 'photo-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close" onclick="closePhotoModal()">&times;</span>
      <img src="${photo.src}" alt="Memory" class="modal-image">
      <p class="modal-caption">${photo.caption}</p>
      <div class="modal-hearts">💕 💖 💗 💝 💘</div>
    </div>
  `;

  document.body.appendChild(modal);

  // Trigger animation
  setTimeout(() => modal.classList.add('show'), 10);

  // Create floating hearts
  createHeartBurst();
}

function closePhotoModal() {
  const modal = document.querySelector('.photo-modal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
  }
}

// Close modal on background click
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('photo-modal')) {
    closePhotoModal();
  }
});

// ========================================
// CUSTOM CUTE MODAL FUNCTIONS
// ========================================

function showCustomModal(title, message, emoji) {
  const modal = document.getElementById('customModal');
  const modalTitle = document.querySelector('#customModal .modal-title');
  const modalMessage = document.querySelector('#customModal .modal-message');
  const modalEmoji = document.querySelector('#customModal .modal-emoji');

  if (modalTitle) modalTitle.textContent = title;
  if (modalMessage) modalMessage.innerHTML = message;
  if (modalEmoji) modalEmoji.textContent = emoji;

  // Show modal
  if (modal) {
    modal.classList.remove('hidden');
    // For CSS transition
    setTimeout(() => {
      modal.classList.add('show');
    }, 10);
  }
}

// Make globally accessible
window.closeCustomModal = function () {
  const modal = document.getElementById('customModal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300); // Matches CSS transition duration
  }
}

// Close on background click
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('customModal');
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === this) {
        closeCustomModal();
      }
    });
  }
});
