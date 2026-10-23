# QuizPulse - Interactive Online Quiz Application

A modern, responsive, and aesthetically designed Online Quiz Application built with HTML5, CSS3, and Vanilla JavaScript.

---

## 🚀 Key Features

1. **Multiple Subjects / Categories**:
   - **Web Technology**: HTML5 semantics, CSS box model & flexbox, JavaScript closures, Event Bubbling, HTTP status codes, modern clone APIs.
   - **Data Structures & Algorithms (DSA)**: Big-O time complexity, Stacks, Queues, Binary Search Trees, QuickSort, MergeSort, Heapsort, Graphs.
   - **Database Management Systems (DBMS & SQL)**: ACID properties, Normalization (1NF to BCNF), SQL JOINs, HAVING vs WHERE, Indexing (B+ Trees), Views.
   - **General Science & Technology**: Speed of light, quantum bits, Turing machines, periodic table, transistors, cellular biology.
   - **Aptitude & Logical Reasoning**: Number series, time and distance, work efficiency, blood relations, clocks, probability.

2. **Customizable Quiz Engine**:
   - **Length Options**: 5 Questions (Quick), 10 Questions (Standard), or All Available Questions.
   - **Dual Quiz Modes**:
     - **Standard Exam Mode**: Navigate freely across all questions, bookmark/flag tricky questions, and receive detailed score breakdown and explanations upon submission.
     - **Interactive Practice Mode**: Immediate answer validation with color-coded feedback (green for correct, red for incorrect) and instant in-depth explanation on each selection.
   - **Timer Configuration**:
     - 30 seconds per question with animated SVG circular countdown ring and audio warning tick (< 5s).
     - 60 seconds per question.
     - Untimed / Self-Paced Relaxed mode.

3. **Interactive Question Navigation & Palette**:
   - **Live Progress Bar**: Shows current question index and completion percentage.
   - **Question Palette Sidebar**: Numbered buttons (1..N) with live color-coded indicators:
     - 🟢 **Answered** (Emerald)
     - 🔵 **Current Question** (Blue glow)
     - 🚩 **Bookmarked / Flagged** (Amber)
     - ⚪ **Unanswered / Skipped** (Muted gray)
   - Jump directly to any question with a single click.
   - **Keyboard Shortcuts**:
     - Press <kbd>1</kbd> - <kbd>4</kbd> or <kbd>A</kbd> - <kbd>D</kbd> to pick options.
     - Press <kbd>←</kbd> (Left Arrow) for Previous Question.
     - Press <kbd>→</kbd> (Right Arrow) for Next Question.
     - Press <kbd>F</kbd> to Bookmark / Flag question for review.

4. **Submission Confirmation Modal**:
   - Displays clear breakdown of total attempted, bookmarked, and unanswered questions before final submission, preventing accidental submits.

5. **Comprehensive Result Summary & Analytics**:
   - **Animated Circular Score Gauge**: Displays percentage score and raw score (e.g. 8/10, 80%).
   - **Achievement Badges**: 🏆 Outstanding Mastery, 🌟 Great Performance, 👍 Good Effort, or 💡 Room For Improvement.
   - **Confetti Celebration**: Client-side canvas particle burst on scores ≥ 60%.
   - **Metrics Dashboard**:
     - Total Questions
     - Correct Answers
     - Incorrect Answers
     - Skipped / Unanswered Questions
     - Total Time Elapsed
     - Accuracy Rate
   - **Detailed Question Review**:
     - Filter review list by: `All`, `Correct`, `Incorrect`, or `Skipped`.
     - Displays question text, chosen answer, the correct answer, and an in-depth pedagogical explanation.
   - **Scorecard & Certificate Printing**: Print-optimized stylesheet (`@media print`) that formats the scorecard into an academic grade certificate.
   - **Persistent History**: Stores past quiz attempts in browser LocalStorage.

6. **Rich Audio Engine**:
   - Synthesized using the Web Audio API (zero external audio file dependencies).
   - Generates tones for clicks, correct answers, wrong answers, timer ticks, and celebration fanfares.
   - One-click mute/unmute toggle in the top navigation bar.

7. **Theme & Display**:
   - Sleek Dark Theme with glassmorphism and ambient glows.
   - Clean Light Theme toggle.
   - Fullscreen mode toggle.

---

## 📂 File Structure

```text
├── index.html        # Main application layout, templates, and modals
├── style.css         # Modern design tokens, glassmorphism, responsive grid, print styles
├── script.js         # Core application logic, timer, synthesizer, palette, confetti
├── questions.js      # Structured question bank across 5 domains with explanations
└── README.md         # Documentation and usage guide
```

---

## 🏃 How to Run

1. Open `index.html` directly in any web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari) by double-clicking it.
2. Alternatively, serve via any local static server:
   ```bash
   # Using Python:
   python -m http.server 8080

   # Or using Node:
   npx serve .
   ```
3. Open `http://localhost:8080` in your browser.
