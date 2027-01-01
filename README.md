# Fitness CoachAI

A home fitness coach that runs on your phone. Enter your age, height, weight and goal weight, and it plans your calories, calisthenics workouts and a target date. Then it tells you what to do next, one step at a time.

No gym, no account, no fees.

**Live app:** https://abilaash01.github.io/Fitness-CoachAI/

## Features

- **Guided workouts:** timed warm-up, circuit and cool-down with animated demos from a female or male coach
- **Timed walks:** easy and brisk intervals with a turnaround cue
- **Daily plan:** weigh-in, meals, walk, workout and bedtime in order
- **Calendar reminders:** add daily alerts to iPhone Calendar or Google Calendar
- **Calorie and protein tracking:** type in your meals and see what is left for the day
- **Flexible schedule:** skip or shorten a day and the goal date adjusts
- **Progress:** weight trend, streak, calendar and daily reports
- **Works offline** after the first load
- **Pounds or kilograms**

## Install on your phone

**iPhone**

1. Open the live app link in Safari.
2. Tap **Share**, then **Add to Home Screen**.
3. Open it from the **CoachAI** icon and complete setup there.

**Android**

1. Open the link in Chrome.
2. Tap the menu, then **Add to Home screen** or **Install app**.

## How it works

```mermaid
flowchart LR
  A[Your numbers] --> B[Calories, protein and target date]
  B --> C[Today's plan]
  C --> D[Log workouts, food and weight]
  D --> B
```

| What | How it is estimated |
|---|---|
| Daily calories | Mifflin-St Jeor with light activity, minus a deficit of up to 500 kcal |
| Protein | 1.6 g per kg of body weight |
| Calories burned | MET values, your weight and the time you actually spent |
| Target date | Simulated weekly loss, then your real weigh-in trend |

## Privacy

Your data is saved in your browser on your device. The app has no server and does not upload your weight or meals. It loads its fonts from Google Fonts. Clearing your browser data deletes your progress.

## Limitations

- In-app reminders pop up only while the app is open. For alerts when it is closed, add the calendar reminders.
- Food is entered by hand. Photo recognition is not included in this version.
- Progress does not sync between devices.

## Run it locally

There is no build step and no dependencies to install.

```bash
git clone https://github.com/Abilaash01/Fitness-CoachAI.git
cd Fitness-CoachAI
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

```text
.
├── index.html             Page layout
├── css/
│   └── styles.css         Styles
├── js/
│   ├── app.js             Planning math, screens, timers and storage
│   ├── moves.js           Exercise steps, muscles and effort values
│   ├── figures.js         Exercise poses, names and tips
│   └── draw.js            Animated coaches
├── icons/                 Home screen icons
├── manifest.webmanifest   Install settings
└── sw.js                  Offline support
```

`index.html`, `sw.js` and the manifest stay at the root so the app installs and works offline.

## Disclaimer

Fitness CoachAI is for adults and offers general fitness guidance, not medical advice. All calories, nutrients and dates are estimates. Talk to a doctor before starting if you have a health condition or injury, and stop if something hurts.
