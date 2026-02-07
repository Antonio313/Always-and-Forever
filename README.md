# Valentine's Day Web App

An interactive, mobile-first web application that asks a very important question: **"Will you be my Valentine?"** -- but with a twist. The site opens with a heartfelt love letter, transitions into an interactive prompt with quirky mechanics (a dodging "No" button, a dramatic rejection screen, and a dark mode easter egg), and is designed to be shared as a memorable, personal experience.

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Vite 6** | Build tool and dev server with hot module replacement |
| **React 18** | UI framework powering the interactive state machine |
| **Tailwind CSS 3** | Mobile-first utility CSS for responsive styling |
| **Google Fonts** | Playfair Display (serif) for the letter, Inter (sans) for UI |

## User Flow

```
LOVE LETTER  -->  VALENTINE QUESTION  -->  YES RESPONSE  -->  DARK MODE
                        |                                        |
                        |  (No x5)                               |  (Back to letter)
                        v                                        v
                   REJECTION  ---->  (Go back)  ---->  VALENTINE QUESTION
```

### 1. Love Letter
A scrollable, heartfelt message with paragraphs that fade in as the reader scrolls (powered by IntersectionObserver). Elegant serif typography sets the tone. A "Continue" button transitions to the question.

### 2. Valentine Question
Displays **gif1** alongside the prompt: *"...With that in mind, will you be my Valentine?"*

- **Yes** -- proceeds to the celebration screen.
- **No** -- the button dodges to a random position on screen. Escalating messages appear with each attempt. After 5 clicks, the screen fades to black and transitions to the rejection screen.

### 3. Yes Response
Displays **gif2** with a celebratory *"Yayyyyy, your man is happy!!!"* message, a prompt to screenshot and send to her man, and a dark mode toggle button (moon icon).

### 4. Dark Mode
The screen shifts to a dark theme, revealing *"It's not like you had a choice anyways LOOOOL"* with **gif3**. Includes a button to go back to the love letter.

### 5. Rejection Screen
A slow 2.5-second fade-to-black, followed by the dramatic reveal: *"YOU MUST NOT LOVE YOUR MAN, BATTYGYAL!!!!!!!"* with **gif4** and a *"Go back and fix your mistake!!!"* button that loops back to the Valentine question.

## Project Structure

```
.
├── public/
│   ├── gif1.gif              # Valentine question screen
│   ├── gif2.gif              # Yes/celebration screen
│   ├── gif3.gif              # Dark mode screen
│   └── gif4.gif              # Rejection screen
├── src/
│   ├── main.jsx              # React entry point
│   ├── index.css             # Tailwind directives + custom animations
│   ├── App.jsx               # State machine orchestrating all screens
│   └── components/
│       ├── LoveLetter.jsx        # Scrollable love letter with fade-in reveals
│       ├── ValentineQuestion.jsx  # Yes/No buttons with dodge mechanic
│       ├── YesResponse.jsx        # Celebration + screenshot prompt + dark toggle
│       ├── DarkModeResponse.jsx   # Dark theme easter egg + back button
│       └── RejectionScreen.jsx    # Fade-to-black + dramatic message + retry
├── index.html                # HTML shell with Google Fonts preconnect
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── CONTEXT.md                # Detailed session context for development continuity
└── README.md                 # This file
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Install & Run
```bash
npm install
npm run dev
```
The dev server starts at **http://localhost:5173**.

### Build for Production
```bash
npm run build
```
Outputs to `dist/`. Serve with any static file host.

### Preview Production Build
```bash
npm run preview
```

## Deployment

Deployed via **Railway** from a Git repository. Railway auto-detects the Vite build and serves the `dist/` directory. Any push to the repo triggers a new deployment.

## Performance

- **GIF preloading**: All 4 GIFs are preloaded on app mount via `new Image()` so they display instantly on screen transitions.
- **GPU-accelerated animations**: CSS transitions and keyframe animations use `transform` and `opacity` for smooth 60fps performance.
- **Mobile-first**: Tailwind's mobile-first breakpoints ensure the layout is optimized for phones, scaling up for tablets and desktops.
- **Font optimization**: Google Fonts loaded with `font-display: swap` to prevent render blocking.

## Customization

- **Love letter text**: Edit the `paragraphs` array in `src/components/LoveLetter.jsx`
- **GIFs**: Replace files in `public/` (keep the same filenames: gif1-4.gif)
- **Dodge count**: Change the `>= 4` threshold in the `handleNo` function in `src/App.jsx`
- **Colors**: The app uses Tailwind's `rose` and `pink` palette throughout
- **Dodge messages**: Edit the text strings in `src/components/ValentineQuestion.jsx`
