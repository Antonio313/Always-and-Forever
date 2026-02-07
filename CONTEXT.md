# Valentine's Day Web App - Session Context

## Overview
An interactive, mobile-first Valentine's Day web app built for my girlfriend. Features a heartfelt love letter, a Valentine's question with quirky "No" button dodging, a celebration screen with dark mode easter egg, and a dramatic rejection screen.

## Tech Stack
- **Vite 6** - Build tool and dev server
- **React 18** - UI framework (state machine for screen transitions)
- **Tailwind CSS 3** - Mobile-first utility CSS
- **Google Fonts** - Playfair Display (serif, for letter) + Inter (sans, for UI)

## Deployment
- **Platform**: Railway (CI/CD from Git repo)
- **Build command**: `npm run build`
- **Output directory**: `dist/`
- **Dev command**: `npm run dev` (localhost:5173)

## Project Structure
```
/
├── public/
│   ├── gif1.gif         → Question screen (Valentine prompt)
│   ├── gif2.gif         → Yes response (celebration)
│   ├── gif3.gif         → Dark mode reveal
│   └── gif4.gif         → Rejection screen
├── src/
│   ├── main.jsx         → React entry point
│   ├── index.css        → Tailwind directives + custom animations
│   ├── App.jsx          → State machine (LETTER→QUESTION→YES→DARK / REJECTION)
│   └── components/
│       ├── LoveLetter.jsx        → Heartfelt message with scroll-reveal paragraphs
│       ├── ValentineQuestion.jsx  → Yes/No buttons, No button dodges 5 times
│       ├── YesResponse.jsx        → Celebration + screenshot prompt + dark mode toggle
│       ├── DarkModeResponse.jsx   → Dark theme + "no choice" message + gif3
│       └── RejectionScreen.jsx    → Fade-to-black + dramatic message + gif4 + go-back
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── CONTEXT.md           → This file
```

## State Flow
```
LETTER → QUESTION → YES → DARK
              ↘ NO_DODGE (x5) → REJECTION → back to QUESTION
```

### States:
1. **LETTER** - Scrollable love letter with paragraph fade-in on scroll (IntersectionObserver). "Continue" button transitions to QUESTION.
2. **QUESTION** - "Will you be my Valentine?" with gif1. Yes button (styled pink, glowing) and No button (styled gray). No button dodges to random viewport position on each click (up to 5 times).
3. **YES** - "Yayyyyy, your man is happy!!!" with gif2, celebration animation, screenshot prompt, and dark mode toggle button.
4. **DARK** - Dark background, "It's not like you had a choice anyways LOOOOL" with gif3. Smooth reveal animation.
5. **REJECTION** - Triggered after 5 No clicks. Slow fade-to-black (2.5s), then "YOU MUST NOT LOVE YOUR MAN, BATTYGYAL!!!!!!!" in red with gif4. "Go back and fix your mistake!!!" button returns to QUESTION.

## Key Implementation Details

### GIF Preloading
All 4 GIFs are preloaded on app mount via `new Image()` objects in `App.jsx`. This ensures instant display when transitioning between screens.

### No Button Dodging
- `dodgeCount` state in App.jsx (0-4, 5th triggers rejection)
- Button switches from inline flow to `position: fixed` after first click
- Random position constrained to viewport bounds with 20px padding
- Uses cubic-bezier transition for playful movement feel
- Teasing messages appear based on dodge count

### Screen Transitions
- App wraps rendered screen in a div that fades opacity 0→1
- `transitioning` state triggers 300ms fade-out before screen swap
- Each screen has its own `screen-enter` animation (scale + opacity)

### Rejection Fade-to-Black
- Two-phase animation: `fading` (2.8s overlay animation) then `message` (content reveal)
- Pink background underneath, black overlay animates on top
- After overlay complete, message content renders with staggered animations

### Love Letter
- IntersectionObserver reveals paragraphs as user scrolls
- Paragraphs transition from `opacity-0 translate-y-6` to visible
- First and last paragraphs styled as italic/bold (greeting + sign-off)

### Fonts
- Playfair Display: Used for headings and love letter text (`.font-serif`)
- Inter: Used for UI elements (`.font-sans`)
- Loaded via Google Fonts with `font-display: swap`

## Heartfelt Message
The love letter in `LoveLetter.jsx` covers:
- Deep love and adoration
- Desire to spend forever together, tie the knot, get married
- Passion of holding and kissing ("intense fellowship")
- Smooth transition into the Valentine's question

## Customization Notes
- To change the love letter text, edit the `paragraphs` array in `src/components/LoveLetter.jsx`
- To swap GIFs, replace files in `public/` (keep same filenames)
- To adjust dodge count before rejection, change the `>= 4` check in `App.jsx` handleNo
- Colors use Tailwind's rose/pink palette throughout
- Dark mode screen uses gray-950 background
