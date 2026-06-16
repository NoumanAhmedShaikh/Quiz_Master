# Quiz Master

A simple and interactive quiz application built using **HTML, CSS, JavaScript, and jQuery**. The application presents multiple-choice questions, tracks the user's score, and includes a countdown timer for each question.

##  Features

- Multiple-choice quiz interface
- 30-second timer for each question
- Instant feedback for:
  - ✅ Correct answer
  - ❌ Wrong answer
  - ⚠️ No option selected
- Automatic move to the next question when time expires
- Final score display
- Responsive and clean user interface

## 📁 Project Structure

```
Quiz-Master/
│
├── index.html      # Main HTML file
├── style.css       # Styling
├── script.js       # Quiz logic
└── img/            # Logo and images
```

##  Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- jQuery

##  How to Run

1. Download or clone this repository.
2. Make sure all files remain in the same folder.
3. Open `index.html` in any modern web browser.
4. Start answering the quiz questions.

##  How It Works

1. The quiz loads the first question automatically.
2. Select one of the four options.
3. Click the **Submit** button.
4. The application will:
   - Show whether your answer is correct or incorrect.
   - Load the next question.
5. If no answer is selected, a warning message appears.
6. If the timer reaches zero, the question is skipped automatically.
7. After all questions are completed, your final score is displayed.

##  Timer

- Each question has **30 seconds**.
- If time expires:
  - The answer is marked incorrect.
  - The next question loads automatically.

##  Scoring

- Correct answers increase the score.
- Wrong answers and timed-out questions count as incorrect.
- Final score is displayed at the end of the quiz.

##  Current Quiz Topics

The sample project includes questions related to:

- PHP
- JavaScript
- CSS
- Programming Fundamentals

More questions can easily be added by editing the `quizData` array inside `script.js`.

Example:

```javascript
{
    question: "Your Question",
    a: "Option A",
    b: "Option B",
    c: "Option C",
    d: "Option D",
    correct: "a"
}
```

##  Future Improvements

- Store high scores
- Randomize question order
- Shuffle answer options
- Add progress bar
- Add category selection
- Display correct answer after wrong submission
- Responsive mobile optimization
- Dark mode
- Question database using JSON or API

##  Author

Developed as a front-end quiz application using HTML, CSS, JavaScript, and jQuery.

---
**Happy Learning! **
