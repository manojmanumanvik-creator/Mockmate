// ============================================================
// MOCKMATE - AI MOCK INTERVIEW MODULE
// Isolated AI evaluation and Learning Assistant client.
// Exposes only window.MockInterviewAPI.
// ============================================================

(function () {
  "use strict";

  const HISTORY_KEY = "mockmateHistory";
  const DEFAULT_API_BASE = "http://127.0.0.1:5000";
  const DEFAULT_TIMEOUT_MS = 20000;

  const ENDPOINTS = Object.freeze({
    evaluate: "/api/interview/evaluate",
    assistant: "/api/assistant/ask"
  });

  function getApiBase() {
    const configured = typeof window.MOCKMATE_API_BASE === "string"
      ? window.MOCKMATE_API_BASE
      : DEFAULT_API_BASE;

    return configured.replace(/\/+$/, "");
  }

  function createApiError(message, detail) {
    const error = new Error(message);
    error.userMessage = message;
    if (detail) error.detail = detail;
    return error;
  }

  async function postJson(path, body, timeoutMs = DEFAULT_TIMEOUT_MS) {
    const controller = new AbortController();
    let timedOut = false;

    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    try {
      const response = await fetch(getApiBase() + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal
      });

      const text = await response.text();
      let data = null;

      if (text) {
        try {
          data = JSON.parse(text);
        } catch (error) {
          data = null;
        }
      }

      if (!response.ok) {
        const detail = data && typeof data.error === "string"
          ? data.error
          : "HTTP " + response.status;

        throw createApiError(
          "The AI service returned an error. Please try again.",
          detail
        );
      }

      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw createApiError(
          "The AI service returned an invalid response. Please try again."
        );
      }

      return data;
    } catch (error) {
      if (timedOut) {
        throw createApiError("The AI request timed out. Please try again.");
      }

      if (error && error.name === "AbortError") {
        throw createApiError("The AI request was cancelled. Please try again.");
      }

      if (error instanceof TypeError) {
        throw createApiError(
          "The AI service is unreachable. Please try again.",
          error.message
        );
      }

      throw error;
    } finally {
      window.clearTimeout(timer);
    }
  }

  function normalizeEvaluation(raw, questionCount) {
    const maxQuestions = Number.isInteger(questionCount)
      ? questionCount
      : Infinity;

    const hasScore =
      raw.score !== null &&
      raw.score !== undefined &&
      raw.score !== "";

    const numericScore = Number(raw.score);
    const score = hasScore && Number.isFinite(numericScore)
      ? Math.min(100, Math.max(0, Math.round(numericScore)))
      : null;

    const feedback = typeof raw.feedback === "string"
      ? raw.feedback.trim()
      : "";

    let questionFeedback = [];

    if (Array.isArray(raw.questionFeedback)) {
      questionFeedback = raw.questionFeedback
        .filter(item => item && typeof item === "object")
        .map(item => {
          const index = Number(item.index);
          const hasItemScore =
            item.score !== null &&
            item.score !== undefined &&
            item.score !== "";

          const numericItemScore = Number(item.score);
          const itemScore = hasItemScore && Number.isFinite(numericItemScore)
            ? Math.min(100, Math.max(0, Math.round(numericItemScore)))
            : null;

          return {
            index,
            score: itemScore,
            feedback: typeof item.feedback === "string"
              ? item.feedback.trim()
              : ""
          };
        })
        .filter(item => {
          return Number.isInteger(item.index) &&
            item.index >= 0 &&
            item.index < maxQuestions;
        })
        .filter(item => item.feedback || item.score !== null);
    }

    if (score === null && !feedback && !questionFeedback.length) {
      throw createApiError(
        "The AI service did not return a usable evaluation. Please try again."
      );
    }

    return { score, feedback, questionFeedback };
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function createPanel(resultId) {
    const container =
      document.getElementById("answerReview") ||
      document.getElementById("result");

    if (!container) {
      return null;
    }

    document.querySelectorAll(".aimi-eval").forEach(panel => panel.remove());

    const panel = document.createElement("section");
    panel.className = "aimi-eval";
    panel.dataset.resultId = String(resultId);
    panel.setAttribute("aria-live", "polite");

    const header = createElement("div", "aimi-eval__header");
    header.append(
      createElement("span", "aimi-eval__eyebrow", "AI EVALUATION"),
      createElement("span", "aimi-eval__status", "Evaluating...")
    );

    const body = createElement("div", "aimi-eval__body");

    panel.append(header, body);

    if (container.id === "answerReview") {
      container.prepend(panel);
    } else {
      container.appendChild(panel);
    }

    return panel;
  }

  function getPanelParts(panel) {
    return {
      status: panel.querySelector(".aimi-eval__status"),
      body: panel.querySelector(".aimi-eval__body")
    };
  }

  function renderLoading(panel) {
    const parts = getPanelParts(panel);

    if (!parts.status || !parts.body) {
      return;
    }

    parts.status.textContent = "Evaluating...";
    parts.body.replaceChildren(
      createElement(
        "p",
        "aimi-eval__message",
        "Analyzing your answers with AI..."
      )
    );
  }

  function renderSuccess(panel, evaluation) {
    const parts = getPanelParts(panel);

    if (!parts.status || !parts.body) {
      return;
    }

    parts.status.textContent = "Complete";
    parts.body.replaceChildren();

    const scoreRow = createElement("div", "aimi-eval__score-row");
    scoreRow.append(
      createElement("span", "aimi-eval__label", "AI score"),
      createElement(
        "strong",
        "aimi-eval__score",
        evaluation.score === null ? "Not scored" : evaluation.score + "%"
      )
    );
    parts.body.appendChild(scoreRow);

    if (evaluation.feedback) {
      parts.body.appendChild(
        createElement("p", "aimi-eval__feedback", evaluation.feedback)
      );
    }

    if (evaluation.questionFeedback.length) {
      const list = createElement("div", "aimi-eval__questions");
      list.appendChild(
        createElement("h4", "aimi-eval__subheading", "Question feedback")
      );

      evaluation.questionFeedback.forEach(item => {
        const row = createElement("div", "aimi-eval__question");
        const title = item.score === null
          ? "Question " + (item.index + 1)
          : "Question " + (item.index + 1) + " - " + item.score + "%";

        row.appendChild(
          createElement("strong", "aimi-eval__question-title", title)
        );

        if (item.feedback) {
          row.appendChild(
            createElement("p", "aimi-eval__question-text", item.feedback)
          );
        }

        list.appendChild(row);
      });

      parts.body.appendChild(list);
    }

    parts.body.appendChild(
      createElement(
        "p",
        "aimi-eval__note",
        "AI feedback is supplementary. Your completion score above remains unchanged."
      )
    );
  }

  function renderError(panel, error, onRetry) {
    const parts = getPanelParts(panel);

    if (!parts.status || !parts.body) {
      return;
    }

    parts.status.textContent = "Unavailable";
    parts.body.replaceChildren();

    const message = error && error.userMessage
      ? error.userMessage
      : "AI feedback is unavailable right now.";

    parts.body.appendChild(
      createElement("p", "aimi-eval__message", message)
    );
    parts.body.appendChild(
      createElement(
        "p",
        "aimi-eval__note",
        "Your completion score above is still valid."
      )
    );

    if (typeof onRetry === "function") {
      const button = createElement(
        "button",
        "aimi-eval__retry",
        "Retry AI evaluation"
      );
      button.type = "button";

      button.addEventListener("click", () => {
        button.disabled = true;
        button.textContent = "Retrying...";
        onRetry();
      });

      parts.body.appendChild(button);
    }
  }

  function isCurrentPanel(panel, resultId) {
    return Boolean(
      panel &&
      panel.isConnected &&
      panel.dataset.resultId === String(resultId)
    );
  }

  function persistEvaluation(resultId, evaluation) {
    try {
      const raw = window.localStorage.getItem(HISTORY_KEY);

      if (!raw) {
        return;
      }

      const history = JSON.parse(raw);

      if (!Array.isArray(history)) {
        return;
      }

      const item = history.find(entry => String(entry.id) === String(resultId));

      if (!item) {
        return;
      }

      item.aiEvaluation = {
        score: evaluation.score,
        feedback: evaluation.feedback,
        questionFeedback: evaluation.questionFeedback,
        evaluatedAt: new Date().toISOString()
      };

      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.warn("[MockMate AI] Could not save AI evaluation:", error);
    }
  }

  async function evaluateInterview(payload) {
    if (
      !payload ||
      !Array.isArray(payload.questions) ||
      !Array.isArray(payload.answers) ||
      !payload.questions.length
    ) {
      console.warn("[MockMate AI] Invalid evaluation payload.");
      return null;
    }

    const resultId = payload.resultId;
    const panel = createPanel(resultId);

    if (!panel) {
      console.warn("[MockMate AI] Result container was not found.");
      return null;
    }

    renderLoading(panel);

    try {
      const raw = await postJson(ENDPOINTS.evaluate, {
        role: payload.role,
        roleName: payload.roleName,
        difficulty: payload.difficulty,
        questions: payload.questions,
        answers: payload.answers
      });

      const evaluation = normalizeEvaluation(raw, payload.questions.length);

      persistEvaluation(resultId, evaluation);

      if (isCurrentPanel(panel, resultId)) {
        renderSuccess(panel, evaluation);
      }

      return evaluation;
    } catch (error) {
      console.error("[MockMate AI] Evaluation failed:", error);

      if (isCurrentPanel(panel, resultId)) {
        renderError(panel, error, () => {
          evaluateInterview(payload);
        });
      }

      return null;
    }
  }

  async function askAssistant(payload) {
    if (
      !payload ||
      typeof payload.question !== "string" ||
      !payload.question.trim()
    ) {
      throw createApiError("Please enter a question.");
    }

    const raw = await postJson(ENDPOINTS.assistant, {
      question: payload.question.trim(),
      category: typeof payload.category === "string"
        ? payload.category
        : "",
      interviewQuestion: typeof payload.interviewQuestion === "string"
        ? payload.interviewQuestion
        : "",
      suggestedAnswer: typeof payload.suggestedAnswer === "string"
        ? payload.suggestedAnswer
        : ""
    });

    if (typeof raw.answer !== "string" || !raw.answer.trim()) {
      throw createApiError(
        "The AI service returned an empty answer. Please try again."
      );
    }

    return { answer: raw.answer };
  }

  window.MockInterviewAPI = Object.freeze({
    evaluateInterview: evaluateInterview,
    askAssistant: askAssistant
  });
})();
