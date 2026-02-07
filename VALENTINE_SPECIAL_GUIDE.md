# ❤️ Valentine's Day Special Section (Feb 14)

## ✨ **Overview**

A completely unique, exclusive experience tailored **only for February 14**. This section replaces the standard quiz and games with a deep, emotional proposal flow.

## 🔒 **Date-Exclusive Behavior**

- **Other Days (Feb 7-13)**: Show standard content but **WITHOUT the banner image** (as requested).
- **Valentine's Day (Feb 14)**: Shows ONLY the special Valentine section. Standard quiz and mini-games are hidden.

---

## 💖 **The Valentine Flow (Feb 14)**

### **1. Emotional Intro**
- **Visual**: Large pulsing heart animation
- **Message**: "This day is not just about love, it's about choosing you... every day 💕"
- **Title**: "Will You Be My Valentine Forever?"

### **2. Special Questions**
Three deep, romantic questions with one "Forever" answer.

**Q1: What do you think our love is?**
- Options: A moment, A phase, A beautiful story, **Forever ❤️**
- *Correct Answer*: **Forever ❤️**

**Q2: If I ask you something today, what would you say?**
- Options: Maybe, Let's see, I need time, **Yes, always 💖**
- *Correct Answer*: **Yes, always 💖**

**Q3: What do you want us to be?**
- Options: Just memories, A chapter, Best friends, **Valentine forever 💑**
- *Correct Answer*: **Valentine forever 💑**

**Interaction**:
- Questions appear one by one.
- Correct answer triggers heart burst and scrolls to next question.
- Wrong answers show playful, gentle feedback ("My heart still waits for you 💕").

### **3. The Forever Proposal**
- **Card**: "Will you be my Valentine forever? 💍❤️"
- **Buttons**:
  - "Yes, always 💖"
  - "Forever and more 🥰"
- **Outcome**: Both result in a "Success" state with massive confetti and a final message: "**Then it's you. Always you. Forever us 💞**"

### **4. Memory Touch & Final Note**
- **Final Note**: "No matter the days... my heart chose you long ago ❤️"
- **Photo Gallery**: Displays the 2 special photos set for Feb 14 in a polaroid style.

---

## 🛠️ **Technical Changes**

### **JavaScript Updates (`js/script.js`)**
- `showDayContent`: Modified to route `02-14` to `showValentineSpecial()`.
- Removed `day-image-container` from the standard day HTML template.
- Added `showValentineSpecial()`, `checkValAnswer()`, and `acceptProposal()` functions.

### **CSS Updates (`css/style.css`)**
- Added specific styles for `.valentine-special`.
- Custom animations (`slideUp`, `zoomIn`).
- "Deep Rose" and "Soft Pink" color themes for the proposal card.

---

## 📸 **How to Customize**

1. **Images**: The section uses the photos defined for `02-14` in the `dayPhotos` object (in `js/script.js`). Ensure you have added your photos to `assets/photos/` and updated the script if filenames differ.
2. **Questions**: You can edit the text in the `showValentineSpecial` function directly HTML string.
3. **Messages**: The proposal outcome message can be changed in `acceptProposal()`.

---

**Made with love for the perfect digital proposal! 💍**
