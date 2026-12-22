# MediMind

PS 06 · AI in Healthcare · SYNAPHEX 2026

MediMind is a browser-based educational healthcare workspace. It combines a local topic-matching assistant, descriptive health-log charts, sample wellness information, session reminders and a simulated professional review.

## Run

1. Extract the ZIP.
2. Open `MediMind/index.html` in a modern browser such as Edge or Chrome.
3. Use the left navigation to explore the six screens.

No installation, API key or internet connection is required. The source code is included in `index.html`, `style.css` and `app.js`.

## Suggested demo

1. Open Overview and show the seven-day averages.
2. Open Health assistant and select Sleep routine. Try a question about hydration and an unmatched question.
3. Open Data insights and switch between sleep, activity and water.
4. Open Wellness and select a focus to see suggested habits.
5. Open Reminders, add a fictional reminder and mark it complete.
6. Open Care review, acknowledge the sample summary and save the review status.

## Deliverables

- `docs/PROJECT_DESCRIPTION.md` explains the design, limitations and impact.
- `docs/MediMind_Presentation.pdf` contains the pitch slides.
- `demo/MediMind_Demo.avi` is a captioned screen walkthrough.

The AVI uses MJPEG video and contains a sequence of actual screen captures. Open it in a video player that supports AVI.

## Optional tests

The app itself needs no dependencies. For browser smoke tests, install Node.js and Playwright, then run `node tests/smoke.cjs` from the project directory. Set `EDGE_PATH` to your browser executable if Edge is installed elsewhere. The test checks navigation, topic matching, chart selection, wellness selection, reminders and review status.

## Important limitations

This is a hackathon prototype with fictional data. It is not a medical device or a production patient-record system. The assistant uses keyword matching against a small curated library and does not call an LLM. It cannot diagnose, prescribe or triage. Reminder entries do not trigger notifications. The review checkbox simulates oversight and does not verify a clinician's identity. Changes exist only in page memory and disappear on refresh. Do not enter real patient information.

## Source and sharing

The ZIP contains the full application source and supporting deliverables. To publish it on GitHub, create a repository and upload the extracted project files. No repository has been published as part of this package.
