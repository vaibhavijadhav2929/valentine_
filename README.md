# 💕 Tell Me Your Valentine - Redesigned

A **romantic, mature, and emotional** Valentine Week website that unlocks one special day at a time. Each day features a unique romantic image, personalized wishes, and an interactive mini-game.

---

## ✨ **What's New in This Redesign**

### 🎨 **Complete Visual Overhaul**
- **Romantic Landing Page** with soft pink/red gradient background
- **Playfair Display** & **Dancing Script** fonts for elegance
- **Card-style layouts** with glassmorphism effects
- **Floating hearts background** animation
- **Smooth fade-in** and scale animations
- **Mobile-first responsive** design

### 💖 **One-Date-at-a-Time Experience**
- **No more showing all days together**
- Select a date → See ONLY that day's content
- Each day works independently
- Come back tomorrow to unlock the next day

### 📝 **New Landing Page**
Three input fields:
1. **Valentine's Real Name** 💖 (required)
2. **Nickname You Call Her** 🥰 (required)
3. **Select Today's Date** 📅 (required)

Button: **"Unlock Today's Love 💘"**

---

## 🌹 **Valentine Week Days**

Each day includes:
1. **One romantic image** related to that day
2. **Personalized wishes** using entered name and nickname
3. **One cute mini-game** with romantic feedback

### **Feb 7 - Rose Day 🌹**
- **Image**: Rose bouquet
- **Message**: "My dear [Nickname], every rose reminds me of you..."
- **Game**: Choose the rose that represents my love

### **Feb 8 - Propose Day 💍**
- **Image**: Proposal scene
- **Message**: "[Nickname], will you be mine forever?"
- **Game**: Accept my proposal (Yes / Obviously Yes!)

### **Feb 9 - Chocolate Day 🍫**
- **Image**: Chocolates
- **Message**: "Life with you is sweeter than chocolate..."
- **Game**: Guess my favorite chocolate

### **Feb 10 - Teddy Day 🧸**
- **Image**: Cute teddy bear
- **Message**: "You bring me comfort and warmth..."
- **Game**: Tap the teddy to send a hug

### **Feb 11 - Promise Day 🤝**
- **Image**: Holding hands
- **Message**: "I promise to love you more each day..."
- **Game**: Select promises to keep forever

### **Feb 12 - Hug Day 🤗**
- **Image**: Couple hugging
- **Message**: "Your hugs are my safe haven..."
- **Game**: Hold button for 3 seconds to hug

### **Feb 13 - Kiss Day 💋**
- **Image**: Romantic kiss
- **Message**: "Every kiss writes a new chapter..."
- **Game**: Tap to send flying kisses

### **Feb 14 - Valentine's Day ❤️**
- **Image**: Hearts and love
- **Message**: "You are my forever Valentine..."
- **Game**: Final love quiz + emotional message

---

## 🎮 **Game Types**

1. **Rose Choice** - Select the perfect rose
2. **Yes/Yes Proposal** - Both answers are "Yes!"
3. **Quiz** - Multiple choice questions
4. **Tap Teddy/Kiss** - Interactive tap buttons
5. **Checkbox Promises** - Select multiple promises
6. **Hold Hug** - Press and hold for 3 seconds
7. **Love Quiz** - Multi-question progressive quiz

---

## 🎨 **Design Features**

### **Colors**
- Soft pink (#ffb3d9)
- Rose pink (#ff6b9d)
- Deep rose (#e91e63)
- Lavender (#e0b3ff)
- Cream (#fff5f8)

### **Fonts**
- **Playfair Display** - Elegant headings
- **Dancing Script** - Romantic subtitles
- **Poppins** - Clean body text

### **Animations**
- Heart pulse animation
- Floating hearts background
- Fade-in and scale effects
- Smooth hover transitions
- Lock shake animation (for locked dates)

---

## 📱 **How to Use**

### **Step 1: Landing Page**
1. Open `index.html` in your browser
2. Enter your Valentine's real name
3. Enter the nickname you call her
4. Select today's date from the dropdown
5. Click **"Unlock Today's Love 💘"**

### **Step 2: Enjoy the Day**
- See the romantic image for that day
- Read the personalized message
- Play the interactive game
- Get romantic feedback and celebrations

### **Step 3: Come Back Tomorrow**
- Click **"← Choose Another Day"** to go back
- Select the next date
- Unlock a new surprise!

---

## 🔒 **Date Logic**

- **Only the selected date's content shows**
- No past or future days displayed together
- Each day is a fresh, independent experience
- Perfect for daily surprises during Valentine Week

---

## 📁 **File Structure**

```
Valentine Week/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles (redesigned)
├── js/
│   └── script.js       # All JavaScript (redesigned)
├── assets/
│   ├── images/         # Day images (add your own)
│   │   ├── rose-day.jpg
│   │   ├── propose-day.jpg
│   │   ├── chocolate-day.jpg
│   │   ├── teddy-day.jpg
│   │   ├── promise-day.jpg
│   │   ├── hug-day.jpg
│   │   ├── kiss-day.jpg
│   │   └── valentine-day.jpg
│   └── romantic-music.mp3  # Optional background music
└── README.md           # This file
```

---

## 🖼️ **Adding Images**

### **Option 1: Use Your Own Photos**
1. Add 8 romantic images to `assets/images/`
2. Name them exactly as shown above
3. Recommended size: 800x600px or similar
4. Format: JPG, PNG, or WebP

### **Option 2: Use Stock Photos**
- Search for romantic Valentine images
- Download high-quality photos
- Rename and place in `assets/images/`

### **Option 3: Leave Blank**
- Images will hide automatically if not found
- The site still works perfectly without images

---

## 🎵 **Optional Music**

Add romantic background music:
1. Find a romantic instrumental MP3
2. Name it `romantic-music.mp3`
3. Place in `assets/` folder
4. Music will play automatically (if available)

---

## 💻 **Technical Details**

### **Technologies Used**
- Pure HTML5
- Pure CSS3 (no frameworks)
- Vanilla JavaScript (ES6+)
- Google Fonts API

### **Browser Support**
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

### **Responsive Design**
- Desktop: Full card layout
- Tablet: Optimized spacing
- Mobile: Stacked layout, touch-friendly

---

## 🎯 **Key Features**

✅ **One date at a time** - No overwhelming content  
✅ **Personalized messages** - Uses real name and nickname  
✅ **Interactive games** - Different game each day  
✅ **Romantic feedback** - Sweet responses to every action  
✅ **Beautiful animations** - Hearts, confetti, smooth transitions  
✅ **Mobile-friendly** - Works perfectly on phones  
✅ **No dependencies** - Pure HTML/CSS/JS  
✅ **Easy to customize** - Beginner-friendly code  

---

## 🛠️ **Customization**

### **Change Messages**
Edit `js/script.js` → Find `valentineWeek` object → Update `getMessage` functions

### **Change Colors**
Edit `css/style.css` → Find `:root` variables → Update color values

### **Change Games**
Edit `js/script.js` → Find `game` objects → Update questions and options

### **Change Fonts**
Edit `index.html` → Update Google Fonts link  
Edit `css/style.css` → Update `font-family` values

---

## 💡 **Tips for Best Experience**

1. **Add Real Photos**: Use actual photos of you two for each day
2. **Personalize Messages**: Edit the messages to match your relationship
3. **Test on Mobile**: Make sure it looks good on her phone
4. **Share the Link**: Send her the link each day
5. **Add Music**: A romantic song makes it extra special

---

## 🎁 **Perfect For**

- **Long-distance couples** - Send daily surprises
- **Valentine Week celebration** - One surprise per day
- **Romantic gestures** - Show your love creatively
- **Special occasions** - Anniversaries, birthdays, etc.

---

## 📝 **Example User Flow**

**Day 1 (Feb 7):**
1. She opens the link
2. Enters her name: "Priya"
3. Enters nickname: "My Love"
4. Selects: "Feb 7 - Rose Day"
5. Clicks "Unlock Today's Love"
6. Sees Rose Day image, message, and game
7. Plays the rose selection game
8. Gets romantic feedback

**Day 2 (Feb 8):**
1. She opens the same link
2. Enters her details again
3. Selects: "Feb 8 - Propose Day"
4. Unlocks Propose Day content
5. Only sees Feb 8 content (not Feb 7)

---

## 🚀 **Deployment**

### **Option 1: Local**
- Just open `index.html` in a browser
- Share the file with her

### **Option 2: GitHub Pages**
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages
4. Share the URL

### **Option 3: Web Hosting**
1. Upload to any web host
2. Share the URL
3. Works on any server

---

## ❤️ **Made With Love**

This website is designed to make her smile every single day of Valentine Week. Each day is a new surprise, a new memory, and a new way to say "I love you."

**Remember**: The best gift is your time, effort, and love. This website is just a creative way to express it! 💕

---

## 📞 **Support**

If you need help customizing or have questions:
- Check the code comments (very beginner-friendly)
- All functions are clearly labeled
- Variables have descriptive names

---

**Happy Valentine's Week! 🌹💍🍫🧸🤝🤗💋❤️**

Made with endless love 💖
