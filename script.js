(function () {
  "use strict";

  const QUEUE_DURATION_SECONDS = 10;
  const VERDICT_CLASSES = ["approved", "rejected"];
  const CERT_DISCLAIMER_TEXT = "Parody, not a real government document";

  function isPlainObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function isNonEmptyStringArray(value) {
    return (
      Array.isArray(value) &&
      value.length > 0 &&
      value.every((item) => typeof item === "string" && item.trim().length > 0)
    );
  }

  function loadMinistryData() {
    const data = {
      requests: null,
      questions: null,
      messages: null,
      queueLines: null,
      nicknames: null
    };

    if (typeof REQUESTS !== "undefined" && isPlainObject(REQUESTS)) {
      data.requests = REQUESTS;
    } else {
      console.error(
        "[Ministry] Missing or invalid REQUESTS in messages.js. Expected a plain object mapping request IDs to string labels."
      );
    }

    if (typeof QUESTIONS !== "undefined" && isPlainObject(QUESTIONS)) {
      data.questions = QUESTIONS;
    } else {
      console.error(
        "[Ministry] Missing or invalid QUESTIONS in messages.js. Expected a plain object mapping request IDs to { text, options }."
      );
    }

    if (typeof MESSAGES !== "undefined" && isPlainObject(MESSAGES)) {
      data.messages = MESSAGES;
    } else {
      console.error(
        "[Ministry] Missing or invalid MESSAGES in messages.js. Expected a plain object mapping request IDs to { approved, rejected }."
      );
    }

    if (typeof QUEUE_LINES !== "undefined" && isNonEmptyStringArray(QUEUE_LINES)) {
      data.queueLines = QUEUE_LINES;
    } else {
      console.error(
        "[Ministry] Missing or invalid QUEUE_LINES in messages.js. Expected a non-empty array of strings."
      );
    }

    if (typeof NICKNAMES !== "undefined" && isNonEmptyStringArray(NICKNAMES)) {
      data.nicknames = NICKNAMES;
    } else {
      console.error(
        "[Ministry] Missing or invalid NICKNAMES in messages.js. Expected a non-empty array of strings."
      );
    }

    return data;
  }

  function pickRandom(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function buildQueueLineSequence(lines, slotCount) {
    if (!isNonEmptyStringArray(lines) || slotCount <= 0) {
      return [];
    }
    if (lines.length <= slotCount) {
      return lines.slice();
    }
    if (slotCount === 1) {
      return [lines[0]];
    }
    const middleIndices = [];
    for (let i = 1; i < lines.length - 1; i += 1) {
      middleIndices.push(i);
    }
    for (let i = middleIndices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = middleIndices[i];
      middleIndices[i] = middleIndices[j];
      middleIndices[j] = tmp;
    }
    const chosenMiddle = middleIndices
      .slice(0, slotCount - 2)
      .sort((a, b) => a - b);
    const chosenIndices = [0, ...chosenMiddle, lines.length - 1];
    return chosenIndices.map((idx) => lines[idx]);
  }

  function generateReferenceId() {
    const year = new Date().getFullYear();
    const num = Math.floor(100000 + Math.random() * 900000);
    return `MUP-${year}-${num}`;
  }

  function formatIssueDate(date) {
    try {
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (_err) {
      return date.toDateString();
    }
  }

  function init() {
    const data = loadMinistryData();

    // Screens
    const screens = Array.from(document.querySelectorAll(".screen"));
    const screenHome = document.getElementById("screen-home");
    const screenForm = document.getElementById("screen-form");
    const screenQueue = document.getElementById("screen-queue");
    const screenVerdict = document.getElementById("screen-verdict");
    const screenCertificate = document.getElementById("screen-certificate");

    // Home controls
    const btnStart = document.getElementById("btn-start");
    const priorityButtons = Array.from(document.querySelectorAll(".priority-btn"));

    // Form controls
    const permissionForm = document.getElementById("permission-form");
    const requestButtons = Array.from(document.querySelectorAll(".request-btn"));
    const questionSection = document.getElementById("question-section");
    const questionText = document.getElementById("question-text");
    const optionsList = document.getElementById("options-list");
    const btnSubmit = document.getElementById("btn-submit");

    // Queue elements
    const queueCountdown = document.getElementById("queue-countdown");
    const queueProgressBar = document.getElementById("queue-progress-bar");
    const queueLine = document.getElementById("queue-line");

    // Verdict elements
    const verdictStamp = document.getElementById("verdict-stamp");
    const verdictNickname = document.getElementById("verdict-nickname");
    const verdictRequest = document.getElementById("verdict-request");
    const verdictMessage = document.getElementById("verdict-message");
    const btnCertificate = document.getElementById("btn-certificate");

    // Certificate elements
    const certificateCard = document.getElementById("certificate-card");
    const certId = document.getElementById("cert-id");
    const certStamp = document.getElementById("cert-stamp");
    const certNickname = document.getElementById("cert-nickname");
    const certRequest = document.getElementById("cert-request");
    const certAnswer = document.getElementById("cert-answer");
    const certMessage = document.getElementById("cert-message");
    const certDate = document.getElementById("cert-date");
    const btnApplyAgain = document.getElementById("btn-apply-again");

    const verdictClassTargets = [
      screenVerdict,
      verdictStamp,
      screenCertificate,
      certStamp
    ].filter(Boolean);

    // Application state
    let selectedRequestId = null;
    let selectedAnswer = null;
    let queueTimerId = null;
    let isQueueRunning = false;

    function isValidRequestId(id) {
      if (typeof id !== "string" || id.trim().length === 0) {
        return false;
      }
      if (!data.requests) {
        return false;
      }
      return (
        Object.prototype.hasOwnProperty.call(data.requests, id) &&
        typeof data.requests[id] === "string" &&
        data.requests[id].trim().length > 0
      );
    }

    function showScreen(targetScreen) {
      if (!targetScreen) {
        console.error("[Ministry] Cannot switch screen: target screen element is missing.");
        return;
      }
      screens.forEach((screen) => {
        screen.classList.toggle("active", screen === targetScreen);
      });
    }

    function setVerdictClasses(verdict) {
      verdictClassTargets.forEach((el) => {
        VERDICT_CLASSES.forEach((cls) => el.classList.remove(cls));
        if (verdict && VERDICT_CLASSES.includes(verdict)) {
          el.classList.add(verdict);
        }
      });
    }

    function clearOptions() {
      if (optionsList) {
        optionsList.replaceChildren();
      }
    }

    function clearFormSelection() {
      selectedRequestId = null;
      selectedAnswer = null;

      requestButtons.forEach((btn) => {
        btn.classList.remove("selected");
        btn.setAttribute("aria-pressed", "false");
      });

      if (questionText) {
        questionText.textContent = "";
      }
      clearOptions();

      if (questionSection) {
        questionSection.classList.add("hidden");
      }
      if (btnSubmit) {
        btnSubmit.disabled = true;
      }
    }

    function syncRequestButtonLabels() {
      if (!data.requests) {
        return;
      }
      requestButtons.forEach((btn) => {
        const id = btn.getAttribute("data-request");
        if (isValidRequestId(id)) {
          btn.textContent = data.requests[id];
        } else {
          console.error(
            `[Ministry] Request button "${btn.id}" has data-request="${id}", which is missing from REQUESTS.`
          );
        }
      });
    }

    function ensureCertificateDisclaimer() {
      if (!certificateCard) {
        console.error("[Ministry] #certificate-card not found; cannot attach parody disclaimer.");
        return;
      }
      let disclaimer = document.getElementById("cert-disclaimer");
      if (!disclaimer) {
        disclaimer = document.createElement("p");
        disclaimer.id = "cert-disclaimer";
        disclaimer.classList.add("cert-disclaimer");
        disclaimer.setAttribute("role", "note");
        certificateCard.appendChild(disclaimer);
      }
      disclaimer.textContent = CERT_DISCLAIMER_TEXT;
    }

    function selectAnswer(optionBtn, optionText) {
      selectedAnswer = optionText;
      if (optionsList) {
        const allOptions = Array.from(optionsList.querySelectorAll(".option-btn"));
        allOptions.forEach((btn) => {
          const isMatch = btn === optionBtn;
          btn.classList.toggle("selected", isMatch);
          btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });
      }
      if (btnSubmit && !isQueueRunning && isValidRequestId(selectedRequestId)) {
        btnSubmit.disabled = false;
      }
    }

    function renderQuestionForRequest(requestId) {
      if (questionText) {
        questionText.textContent = "";
      }
      clearOptions();

      if (!data.questions) {
        console.error(
          `[Ministry] Cannot display question for "${requestId}": QUESTIONS is missing in messages.js.`
        );
        if (questionSection) {
          questionSection.classList.add("hidden");
        }
        return;
      }

      const question = Object.prototype.hasOwnProperty.call(data.questions, requestId)
        ? data.questions[requestId]
        : null;

      if (
        !isPlainObject(question) ||
        typeof question.text !== "string" ||
        !isNonEmptyStringArray(question.options)
      ) {
        console.error(
          `[Ministry] Missing or invalid QUESTIONS["${requestId}"] in messages.js. Expected { text: string, options: string[] }.`
        );
        if (questionSection) {
          questionSection.classList.add("hidden");
        }
        return;
      }

      if (questionText) {
        questionText.textContent = question.text;
      }

      if (optionsList) {
        question.options.forEach((option) => {
          const optionBtn = document.createElement("button");
          optionBtn.type = "button";
          optionBtn.classList.add("option-btn");
          optionBtn.setAttribute("aria-pressed", "false");
          optionBtn.textContent = option;
          optionBtn.addEventListener("click", () => {
            selectAnswer(optionBtn, option);
          });
          optionsList.appendChild(optionBtn);
        });
      }

      if (questionSection) {
        questionSection.classList.remove("hidden");
      }
    }

    function selectRequest(requestId) {
      if (!isValidRequestId(requestId)) {
        console.error(
          `[Ministry] Rejected invalid request id: "${String(requestId)}". It is not defined in REQUESTS.`
        );
        return false;
      }

      selectedRequestId = requestId;
      selectedAnswer = null;

      requestButtons.forEach((btn) => {
        const isMatch = btn.getAttribute("data-request") === requestId;
        btn.classList.toggle("selected", isMatch);
        btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      });

      if (btnSubmit) {
        btnSubmit.disabled = true;
      }

      renderQuestionForRequest(requestId);
      return true;
    }

    function stopQueueTimer() {
      if (queueTimerId !== null) {
        window.clearInterval(queueTimerId);
        queueTimerId = null;
      }
      isQueueRunning = false;
    }

    function getVerdictMessage(requestId, verdict) {
      if (!data.messages) {
        console.error(
          `[Ministry] Cannot pick verdict message for "${requestId}" (${verdict}): MESSAGES is missing in messages.js.`
        );
        return "";
      }
      const entry = Object.prototype.hasOwnProperty.call(data.messages, requestId)
        ? data.messages[requestId]
        : null;
      const pool = isPlainObject(entry) ? entry[verdict] : null;
      if (!isNonEmptyStringArray(pool)) {
        console.error(
          `[Ministry] Missing or invalid MESSAGES["${requestId}"].${verdict} in messages.js. Expected a non-empty array of strings.`
        );
        return "";
      }
      return pickRandom(pool);
    }

    function getRandomNickname() {
      if (!data.nicknames) {
        console.error(
          "[Ministry] Cannot pick nickname: NICKNAMES is missing or empty in messages.js."
        );
        return "";
      }
      return pickRandom(data.nicknames);
    }

    function showVerdict() {
      if (!isValidRequestId(selectedRequestId)) {
        console.error(
          `[Ministry] Cannot render verdict for invalid request id: "${String(selectedRequestId)}".`
        );
        resetAll();
        return;
      }

      const verdict = Math.random() < 0.5 ? "approved" : "rejected";
      const stampText = verdict === "approved" ? "APPROVED" : "REJECTED";
      const requestLabel = data.requests[selectedRequestId];
      const nickname = getRandomNickname();
      const message = getVerdictMessage(selectedRequestId, verdict);
      const referenceId = generateReferenceId();
      const issueDate = formatIssueDate(new Date());

      setVerdictClasses(verdict);

      if (verdictStamp) {
        verdictStamp.textContent = stampText;
      }
      if (verdictNickname) {
        verdictNickname.textContent = nickname;
      }
      if (verdictRequest) {
        verdictRequest.textContent = requestLabel;
      }
      if (verdictMessage) {
        verdictMessage.textContent = message;
      }

      if (certId) {
        certId.textContent = referenceId;
      }
      if (certStamp) {
        certStamp.textContent = stampText;
      }
      if (certNickname) {
        certNickname.textContent = nickname;
      }
      if (certRequest) {
        certRequest.textContent = requestLabel;
      }
      if (certAnswer) {
        certAnswer.textContent = selectedAnswer || "";
      }
      if (certMessage) {
        certMessage.textContent = message;
      }
      if (certDate) {
        certDate.textContent = issueDate;
      }

      ensureCertificateDisclaimer();
      showScreen(screenVerdict);
    }

    function startQueue() {
      if (isQueueRunning || queueTimerId !== null) {
        return;
      }

      isQueueRunning = true;
      if (btnSubmit) {
        btnSubmit.disabled = true;
      }

      let elapsed = 0;
      let lineIndex = 0;
      const activeQueueLines = data.queueLines
        ? buildQueueLineSequence(data.queueLines, QUEUE_DURATION_SECONDS)
        : [];

      if (queueCountdown) {
        queueCountdown.textContent = String(QUEUE_DURATION_SECONDS);
      }
      if (queueProgressBar) {
        queueProgressBar.style.width = "0%";
      }
      if (queueLine) {
        queueLine.textContent = activeQueueLines.length > 0 ? activeQueueLines[0] : "";
      }

      showScreen(screenQueue);

      queueTimerId = window.setInterval(() => {
        elapsed += 1;
        const remaining = Math.max(0, QUEUE_DURATION_SECONDS - elapsed);
        const progressPercent = Math.min(100, (elapsed / QUEUE_DURATION_SECONDS) * 100);

        if (queueCountdown) {
          queueCountdown.textContent = String(remaining);
        }
        if (queueProgressBar) {
          queueProgressBar.style.width = `${progressPercent}%`;
        }
        if (queueLine && activeQueueLines.length > 0 && remaining > 0) {
          lineIndex = (lineIndex + 1) % activeQueueLines.length;
          queueLine.textContent = activeQueueLines[lineIndex];
        }

        if (elapsed >= QUEUE_DURATION_SECONDS) {
          stopQueueTimer();
          showVerdict();
        }
      }, 1000);
    }

    function resetAll() {
      stopQueueTimer();
      clearFormSelection();

      if (queueCountdown) {
        queueCountdown.textContent = String(QUEUE_DURATION_SECONDS);
      }
      if (queueProgressBar) {
        queueProgressBar.style.width = "0%";
      }
      if (queueLine) {
        queueLine.textContent = "";
      }

      setVerdictClasses(null);

      if (verdictStamp) {
        verdictStamp.textContent = "";
      }
      if (verdictNickname) {
        verdictNickname.textContent = "";
      }
      if (verdictRequest) {
        verdictRequest.textContent = "";
      }
      if (verdictMessage) {
        verdictMessage.textContent = "";
      }

      if (certId) {
        certId.textContent = "";
      }
      if (certStamp) {
        certStamp.textContent = "";
      }
      if (certNickname) {
        certNickname.textContent = "";
      }
      if (certRequest) {
        certRequest.textContent = "";
      }
      if (certAnswer) {
        certAnswer.textContent = "";
      }
      if (certMessage) {
        certMessage.textContent = "";
      }
      if (certDate) {
        certDate.textContent = "";
      }

      ensureCertificateDisclaimer();
      showScreen(screenHome);
    }

    function handleStartClick() {
      stopQueueTimer();
      clearFormSelection();
      showScreen(screenForm);
    }

    function handlePriorityClick(event) {
      const btn = event.currentTarget;
      const requestId = btn.getAttribute("data-request");
      stopQueueTimer();

      if (!isValidRequestId(requestId)) {
        console.error(
          `[Ministry] Priority button "${btn.id}" rejected: data-request="${String(requestId)}" is not in REQUESTS.`
        );
        return;
      }

      showScreen(screenForm);
      selectRequest(requestId);
    }

    function handleRequestClick(event) {
      const btn = event.currentTarget;
      const requestId = btn.getAttribute("data-request");
      selectRequest(requestId);
    }

    function handleFormSubmit(event) {
      event.preventDefault();

      if (isQueueRunning || queueTimerId !== null) {
        return;
      }

      if (!isValidRequestId(selectedRequestId)) {
        console.error(
          `[Ministry] Form submission rejected: invalid request id "${String(selectedRequestId)}".`
        );
        return;
      }

      if (selectedAnswer === null) {
        return;
      }

      startQueue();
    }

    // Wire listeners
    if (btnStart) {
      btnStart.addEventListener("click", handleStartClick);
    }

    priorityButtons.forEach((btn) => {
      btn.addEventListener("click", handlePriorityClick);
    });

    requestButtons.forEach((btn) => {
      btn.addEventListener("click", handleRequestClick);
    });

    if (permissionForm) {
      permissionForm.addEventListener("submit", handleFormSubmit);
    }

    if (btnCertificate) {
      btnCertificate.addEventListener("click", () => {
        showScreen(screenCertificate);
      });
    }

    if (btnApplyAgain) {
      btnApplyAgain.addEventListener("click", resetAll);
    }

    // Initial setup
    syncRequestButtonLabels();
    ensureCertificateDisclaimer();
    clearFormSelection();
    showScreen(screenHome);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
