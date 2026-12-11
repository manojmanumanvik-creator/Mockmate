# AI Mock Interview Module

Isolated frontend module for the AI Mock Interview and Learning Assistant
features. It does not own the interview UI, question bank, timer, video mode,
dashboard, history, or navigation.

## Files

- `ai-mock-interview.js` - API client and result-panel rendering.
  Exposes exactly one global: `window.MockInterviewAPI`.
- `ai-mock-interview.css` - scoped `.aimi-eval` styles.
- `README.md` - this document.

## Integration points

### `index.html`

Add the stylesheet after `style.css`:

```html
<link rel="stylesheet" href="modules/ai-mock-interview/ai-mock-interview.css">
```

Add the script before `script.js`:

```html
<script src="modules/ai-mock-interview/ai-mock-interview.js"></script>
<script src="script.js"></script>
```

### `script.js`

After `showResults(historyItem)` in `finishInterview()`:

```js
if (window.MockInterviewAPI) {
  window.MockInterviewAPI.evaluateInterview({
    resultId: historyItem.id,
    role: currentRole,
    roleName: getRoleName(currentRole),
    difficulty: currentDifficulty,
    questions: currentQuestions.map(question => ({
      question: question.question,
      idealAnswer: question.answer,
      explanation: question.explanation,
      tip: question.tip
    })),
    answers: currentQuestions.map(
      (_, index) => currentAnswers[index]?.userAnswer ?? ""
    )
  });
}
```

Inside `askAI()`, replace the direct `fetch` call with:

```js
const data = await window.MockInterviewAPI.askAssistant({
  question: question,
  category: currentRole,
  interviewQuestion: "",
  suggestedAnswer: ""
});
```

The team app remains responsible for the "Thinking..." bubble and
enable/disable behavior.

## API contract

### `POST /api/interview/evaluate`

Request:

```json
{
  "role": "frontend",
  "roleName": "Frontend Development",
  "difficulty": "Beginner",
  "questions": [
    {
      "question": "What is HTML?",
      "idealAnswer": "...",
      "explanation": "...",
      "tip": "..."
    }
  ],
  "answers": ["User answer 1", "User answer 2"]
}
```

Response:

```json
{
  "score": 82,
  "feedback": "Good structure, but add more detail...",
  "questionFeedback": [
    { "index": 0, "score": 85, "feedback": "..." }
  ]
}
```

`questionFeedback` is optional. Scores are clamped to 0-100 by the frontend.

### `POST /api/assistant/ask`

Request:

```json
{
  "question": "Explain inheritance in Java",
  "category": "java",
  "interviewQuestion": "",
  "suggestedAnswer": ""
}
```

Response:

```json
{ "answer": "Inheritance is..." }
```

Non-2xx responses should return `{ "error": "message" }`. The frontend shows a
generic message and logs details to the console.

## Configuration

The default API base is `http://127.0.0.1:5000` to match the current local
development setup. Override it before loading the module:

```html
<script>
  window.MOCKMATE_API_BASE = "";
</script>
<script src="modules/ai-mock-interview/ai-mock-interview.js"></script>
```

Use `""` when the frontend is served by the same origin as the API. Local
development with Live Server requires CORS on the Flask backend.

No API keys are stored in the frontend. AI keys belong on the backend only.

## Behavior and fallback

- The result page appears immediately; AI evaluation loads separately.
- The existing completion score is never overwritten.
- On failure, the panel shows a retry button and a clear unavailable message.
- The module does not generate a fake AI score.
- Completed AI results are saved as `aiEvaluation` on the matching
  `mockmateHistory` item. Existing history records are unaffected.
- If the module or its script fails to load, the guard in `script.js` keeps the
  app working without AI features.

## Testing

1. Serve the team frontend locally.
2. Run the backend contract above (or a temporary mock server outside the
   repository).
3. Complete an interview and verify success, HTTP error, timeout, and retry.
4. Verify dashboard, history, timer, video mode, and assistant chat are
   unchanged when AI is unavailable.
5. Verify the page has no duplicate globals or console errors.

## Rollback

Remove the two include lines from `index.html` and the two hooks from
`script.js`. Then delete this folder. No data migration is required.
