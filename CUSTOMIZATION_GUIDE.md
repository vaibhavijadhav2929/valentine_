# 🎨 Customization Guide - Make It Yours!

This guide will help you personalize the Valentine website to make it uniquely yours.

---

## 💬 **Customizing Messages**

### **Location**: `js/script.js`

Find the `valentineWeek` object (starts around line 20) and edit the messages:

```javascript
getMessage: (nickname) => `My dear ${nickname}, your custom message here...`
```

### **Example Customization**:

**Before:**
```javascript
getMessage: (nickname) => `My dear ${nickname}, every rose reminds me of you...`
```

**After:**
```javascript
getMessage: (nickname) => `${nickname}, you light up my world like nobody else...`
```

### **Tips:**
- Use `${nickname}` to insert her nickname
- Keep it romantic and personal
- Add specific memories or inside jokes
- Use emojis for extra cuteness

---

## 🎮 **Customizing Games**

### **Change Questions**

Find the game object for each day and edit:

```javascript
game: {
  type: 'quiz',
  title: 'Your Custom Game Title 🎮',
  question: 'Your custom question here?',
  options: [
    { label: 'Option 1', value: 'opt1' },
    { label: 'Option 2', value: 'opt2' }
  ],
  correctAnswer: 'opt1',
  explanation: 'Your romantic explanation here! 💕'
}
```

### **Example: Chocolate Day Quiz**

**Before:**
```javascript
question: 'Which chocolate do you think melts my heart the most?',
options: [
  { label: 'Dark Chocolate 🖤', value: 'dark' },
  { label: 'Strawberry Chocolate 🍓', value: 'strawberry' }
],
correctAnswer: 'strawberry'
```

**After:**
```javascript
question: 'What's our favorite dessert to share?',
options: [
  { label: 'Ice Cream 🍦', value: 'ice' },
  { label: 'Chocolate Cake 🍰', value: 'cake' }
],
correctAnswer: 'cake'
```

---

## 🎨 **Changing Colors**

### **Location**: `css/style.css`

Find the `:root` section (top of the file) and change colors:

```css
:root {
  --rose-pink: #ff6b9d;      /* Main pink color */
  --soft-pink: #ffb3d9;      /* Light pink */
  --deep-rose: #e91e63;      /* Dark pink */
  --lavender: #e0b3ff;       /* Purple accent */
}
```

### **Color Schemes**:

**Classic Red & Pink** (Default):
```css
--rose-pink: #ff6b9d;
--deep-rose: #e91e63;
```

**Purple Romance**:
```css
--rose-pink: #9c27b0;
--deep-rose: #6a1b9a;
```

**Peach & Coral**:
```css
--rose-pink: #ff9e80;
--deep-rose: #ff6e40;
```

**Blue Romance**:
```css
--rose-pink: #64b5f6;
--deep-rose: #1976d2;
```

---

## ✍️ **Changing Fonts**

### **Step 1**: Choose fonts from [Google Fonts](https://fonts.google.com/)

### **Step 2**: Update `index.html` (in `<head>` section):

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

### **Step 3**: Update `css/style.css`:

```css
.landing-title {
  font-family: 'YourFont', serif;
}
```

### **Romantic Font Suggestions**:
- **Playfair Display** - Elegant serif (default)
- **Cormorant Garamond** - Classic romance
- **Great Vibes** - Handwritten elegance
- **Satisfy** - Casual romantic
- **Alex Brush** - Flowing script

---

## 📅 **Changing Date Options**

### **Location**: `index.html`

Find the `<select id="selectedDate">` section and edit:

```html
<option value="02-07">Feb 7 - Rose Day 🌹</option>
```

### **To Add Custom Dates**:

1. **Add option in HTML**:
```html
<option value="03-15">Mar 15 - Our Anniversary 💕</option>
```

2. **Add data in JavaScript** (`js/script.js`):
```javascript
'03-15': {
  emoji: '💕',
  title: 'Our Anniversary',
  date: 'March 15',
  image: 'assets/images/anniversary.jpg',
  getMessage: (nickname) => `Happy Anniversary, ${nickname}!`,
  game: { /* your game here */ }
}
```

---

## 🎵 **Adding Background Music**

### **Step 1**: Get a romantic MP3 file

### **Step 2**: Rename it to `romantic-music.mp3`

### **Step 3**: Place in `assets/` folder

### **Step 4**: Music plays automatically!

### **To Add Music Controls**:

Add this to `index.html` before `</body>`:

```html
<button onclick="toggleMusic()" style="position: fixed; bottom: 20px; right: 20px; padding: 15px; border-radius: 50%; background: #ff6b9d; color: white; border: none; cursor: pointer; font-size: 1.5rem;">
  🎵
</button>
```

Add this to `js/script.js`:

```javascript
function toggleMusic() {
  const music = document.getElementById('bgMusic');
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
```

---

## 💝 **Adding More Games**

### **Game Type 1: Text Input**

```javascript
game: {
  type: 'text-input',
  title: 'Tell Me Something Sweet 💕',
  question: 'Write one thing you love about me:',
  placeholder: 'Type here...',
  response: (input) => `"${input}" - That made my heart melt! 💖`
}
```

### **Game Type 2: Multiple Choice**

```javascript
game: {
  type: 'quiz',
  title: 'How Well Do You Know Me? 💭',
  question: 'What\'s my favorite color?',
  options: [
    { label: 'Pink 💕', value: 'pink' },
    { label: 'Blue 💙', value: 'blue' }
  ],
  correctAnswer: 'pink',
  explanation: 'Pink! Just like my love for you! 💕'
}
```

---

## 🖼️ **Customizing Image Display**

### **To Change Image Size**:

In `css/style.css`, find `.day-image` and modify:

```css
.day-image {
  width: 100%;
  max-height: 400px;  /* Change this */
  object-fit: cover;
}
```

### **To Add Image Filters**:

```css
.day-image {
  filter: brightness(1.1) saturate(1.2);
}
```

---

## 📱 **Mobile Customization**

### **Adjust Mobile Font Sizes**:

In `css/style.css`, find `@media (max-width: 600px)` and edit:

```css
@media (max-width: 600px) {
  .landing-title {
    font-size: 2rem;  /* Smaller on mobile */
  }
}
```

---

## 🎯 **Quick Customization Checklist**

Before sharing with her:

- [ ] Updated all 8 day messages with personal touches
- [ ] Changed game questions to match your relationship
- [ ] Added your own photos (8 images)
- [ ] Tested all games work correctly
- [ ] Checked on mobile device
- [ ] Added background music (optional)
- [ ] Customized colors to her favorite (optional)
- [ ] Fixed any typos or errors

---

## 💡 **Pro Customization Tips**

1. **Add Inside Jokes**: Reference moments only you two understand
2. **Use Real Dates**: Change dates to match your relationship milestones
3. **Personal Photos**: Use actual photos of you two
4. **Her Favorites**: Customize games around her favorite things
5. **Love Language**: Match messages to her love language
6. **Surprise Elements**: Hide secret messages in games

---

## 🔧 **Advanced Customizations**

### **Add Countdown Timer**:

```javascript
// Add to js/script.js
function showCountdown() {
  const valentine = new Date('2026-02-14');
  const now = new Date();
  const diff = valentine - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return `${days} days until Valentine's Day! 💕`;
}
```

### **Add Photo Gallery**:

Create a new day with multiple images:

```javascript
'02-14': {
  // ... other properties
  gallery: [
    'assets/images/us1.jpg',
    'assets/images/us2.jpg',
    'assets/images/us3.jpg'
  ]
}
```

---

## 🎨 **Color Palette Generator**

Use these tools to create custom color schemes:
- **Coolors** - https://coolors.co/
- **Adobe Color** - https://color.adobe.com/
- **Paletton** - https://paletton.com/

---

## ❓ **Need Help?**

- Check the code comments (very detailed)
- All functions are clearly labeled
- Variables have descriptive names
- Test changes one at a time

---

**Make it uniquely yours and watch her fall in love all over again! 💕**
