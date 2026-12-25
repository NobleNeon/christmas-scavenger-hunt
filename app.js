/**
 * Christmas Scavenger Hunt — App Logic
 * Reads all content from HUNT_CONFIG (defined in config.js).
 */
(() => {
  "use strict";

  const STORAGE_KEY = "christmas_scavenger_hunt_state_v1";
  const config = typeof HUNT_CONFIG !== "undefined" ? HUNT_CONFIG : null;

  if (!config || !Array.isArray(config.stages) || config.stages.length === 0) {
    console.error("HUNT_CONFIG is missing or invalid in config.js.");
    return;
  }

  const TOTAL_STAGES = config.stages.length;

  // DOM References
  const el = {
    progressHeader: document.getElementById("progress-header"),
    progressLabel: document.getElementById("progress-label"),
    progressStageName: document.getElementById("progress-stage-name"),
    progressTrack: document.querySelector(".progress-track"),
    progressFill: document.getElementById("progress-fill"),
    elapsedTimer: document.getElementById("elapsed-timer"),

    viewIntro: document.getElementById("view-intro"),
    introTitle: document.getElementById("intro-title"),
    introSubtitle: document.getElementById("intro-subtitle"),
    introNote: document.getElementById("intro-note"),
    startButton: document.getElementById("start-button"),

    viewStage: document.getElementById("view-stage"),
    stageCard: document.getElementById("stage-card"),
    stageEyebrow: document.getElementById("stage-eyebrow"),
    stageTitle: document.getElementById("stage-title"),
    stageClue: document.getElementById("stage-clue"),
    stageMedia: document.getElementById("stage-media"),

    passcodeForm: document.getElementById("passcode-form"),
    passcodeLabel: document.getElementById("passcode-label"),
    passcodeInput: document.getElementById("passcode-input"),
    inputGroup: document.querySelector(".input-group"),
    submitButton: document.getElementById("submit-button"),
    feedbackMessage: document.getElementById("feedback-message"),

    hintSection: document.getElementById("hint-section"),
    hintToggleButton: document.getElementById("hint-toggle-button"),
    hintCountLabel: document.getElementById("hint-count-label"),
    hintConfirm: document.getElementById("hint-confirm"),
    hintConfirmText: document.getElementById("hint-confirm-text"),
    hintConfirmYes: document.getElementById("hint-confirm-yes"),
    hintConfirmNo: document.getElementById("hint-confirm-no"),
    hintDrawer: document.getElementById("hint-drawer"),
    hintList: document.getElementById("hint-list"),

    viewFinal: document.getElementById("view-final"),
    finalHeading: document.getElementById("final-heading"),
    finalSubheading: document.getElementById("final-subheading"),
    finalTime: document.getElementById("final-time"),
    finalHints: document.getElementById("final-hints"),
    revealLabel: document.getElementById("reveal-label"),
    revealTitle: document.getElementById("reveal-title"),
    revealDetails: document.getElementById("reveal-details"),
    revealPhotoWrap: document.getElementById("reveal-photo-wrap"),
    revealPhoto: document.getElementById("reveal-photo"),

    footerText: document.getElementById("footer-text"),
    resetLink: document.getElementById("reset-link"),

    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxImage: document.getElementById("lightbox-image"),
    lightboxScroll: document.getElementById("lightbox-scroll"),

    resetModal: document.getElementById("reset-modal"),
    resetConfirm: document.getElementById("reset-confirm"),

    colorLightModal: document.getElementById("color-light-modal"),
    colorLightLabel: document.getElementById("color-light-label"),
    colorLightClose: document.getElementById("color-light-close"),

    qrScannerModal: document.getElementById("qr-scanner-modal"),
    qrViewport: document.getElementById("qr-viewport"),
    qrVideo: document.getElementById("qr-video"),
    qrCanvas: document.getElementById("qr-canvas"),
    qrStatus: document.getElementById("qr-status"),
    qrFileInput: document.getElementById("qr-file-input"),

    adminLink: document.getElementById("admin-link"),
    adminModal: document.getElementById("admin-modal"),
    adminLoginForm: document.getElementById("admin-login-form"),
    adminPasscodeInput: document.getElementById("admin-passcode-input"),
    adminInputGroup: document.getElementById("admin-input-group"),
    adminFeedback: document.getElementById("admin-feedback"),
    adminControls: document.getElementById("admin-controls"),
    adminJumpGrid: document.getElementById("admin-jump-grid"),
    adminClueWord: document.getElementById("admin-clue-word"),
    adminClueShift: document.getElementById("admin-clue-shift"),
    adminClueMode: document.getElementById("admin-clue-mode"),
    adminDownloadPng: document.getElementById("admin-download-png"),
    adminDownloadStatus: document.getElementById("admin-download-status"),
    adminLockBtn: document.getElementById("admin-lock-btn"),

    confettiCanvas: document.getElementById("confetti-canvas")
  };

  const ADMIN_SESSION_KEY = "christmas_hunt_admin_unlocked_v1";

  let state = loadState();
  let timerIntervalId = null;
  let wrongAttemptIndex = 0;
  let isTransitioning = false;
  let confettiAnimationId = null;
  let qrStream = null;
  let qrScanRafId = null;
  let qrScanActive = false;
  let qrBusyDecoding = false;
  let qrLastMissAt = 0;
  let qrDetector = null;

  // ---------------------------------------------------------------------------
  // State Persistence
  // ---------------------------------------------------------------------------
  function defaultState() {
    return {
      // 0 = Intro, 1..TOTAL_STAGES = Active Stage, TOTAL_STAGES + 1 = Final
      currentStage: 0,
      // Map of stageId -> number of chained pieces unlocked (e.g. Stage 1 QR pieces)
      stagePieces: {},
      // Map of stageId -> array of entered piece codes (used in Stage 1 history & optional Stage 2/4 hints)
      stageCodes: {},
      // Map of hintKey (e.g. "1" or "1:p0") -> number of hints revealed
      hintsRevealed: {},
      // Map of scratchpadKey (e.g. "2:0") -> player's saved word notes
      scratchpad: {},
      // Stage 4 cipher vault letters (e.g. "4:0" -> "Y") and current wheel shift (0–25)
      cipherLetters: {},
      cipherShift: 0,
      startTime: null,
      completedTime: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        currentStage:
          typeof parsed.currentStage === "number" &&
          parsed.currentStage >= 0 &&
          parsed.currentStage <= TOTAL_STAGES + 1
            ? parsed.currentStage
            : 0,
        stagePieces:
          parsed.stagePieces && typeof parsed.stagePieces === "object"
            ? parsed.stagePieces
            : {},
        stageCodes:
          parsed.stageCodes && typeof parsed.stageCodes === "object"
            ? parsed.stageCodes
            : {},
        hintsRevealed:
          parsed.hintsRevealed && typeof parsed.hintsRevealed === "object"
            ? parsed.hintsRevealed
            : {},
        scratchpad:
          parsed.scratchpad && typeof parsed.scratchpad === "object"
            ? parsed.scratchpad
            : {},
        cipherLetters:
          parsed.cipherLetters && typeof parsed.cipherLetters === "object"
            ? parsed.cipherLetters
            : {},
        cipherShift:
          typeof parsed.cipherShift === "number" &&
          parsed.cipherShift >= 0 &&
          parsed.cipherShift <= 25
            ? Math.floor(parsed.cipherShift)
            : 0,
        startTime: typeof parsed.startTime === "number" ? parsed.startTime : null,
        completedTime:
          typeof parsed.completedTime === "number" ? parsed.completedTime : null
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }

  function getStageStep(stage) {
    const pieces = Array.isArray(stage.pieces) ? stage.pieces : [];
    const totalPieces = pieces.length;
    if (totalPieces === 0) {
      return {
        isPiece: false,
        unlockedCount: 0,
        totalPieces: 0,
        piece: null,
        hintKey: String(stage.id)
      };
    }
    const unlockedCount = Math.min(
      totalPieces,
      Math.max(0, Number(state.stagePieces[stage.id]) || 0)
    );
    if (unlockedCount < totalPieces) {
      return {
        isPiece: true,
        unlockedCount,
        totalPieces,
        piece: pieces[unlockedCount],
        hintKey: `${stage.id}:p${unlockedCount}`
      };
    }
    return {
      isPiece: false,
      unlockedCount,
      totalPieces,
      piece: null,
      hintKey: String(stage.id)
    };
  }

  function getTotalHintsUsed() {
    return Object.values(state.hintsRevealed).reduce((sum, count) => {
      return sum + (Number.isFinite(count) ? count : 0);
    }, 0);
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  function normalizeAnswer(value) {
    return String(value || "").trim().toLowerCase();
  }

  function decodeBase64(encoded) {
    try {
      const binary = atob(String(encoded).trim());
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    } catch {
      try {
        return atob(String(encoded).trim());
      } catch {
        return "";
      }
    }
  }

  function isPasscodeValid(stage, rawInput) {
    const normalizedInput = normalizeAnswer(rawInput);
    if (!normalizedInput) return false;
    const accepted = Array.isArray(stage.passcodes) ? stage.passcodes : [];
    return accepted.some((encoded) => {
      const decoded = decodeBase64(encoded);
      return normalizeAnswer(decoded) === normalizedInput;
    });
  }

  function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hours > 0
      ? `${hours}:${pad(minutes)}:${pad(seconds)}`
      : `${pad(minutes)}:${pad(seconds)}`;
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // ---------------------------------------------------------------------------
  // Timer
  // ---------------------------------------------------------------------------
  function updateTimerDisplay() {
    if (!state.startTime) {
      el.elapsedTimer.textContent = "00:00";
      return;
    }
    const end = state.completedTime || Date.now();
    el.elapsedTimer.textContent = formatDuration(end - state.startTime);
  }

  function startTimerTicking() {
    stopTimerTicking();
    updateTimerDisplay();
    if (state.startTime && !state.completedTime) {
      timerIntervalId = window.setInterval(updateTimerDisplay, 1000);
    }
  }

  function stopTimerTicking() {
    if (timerIntervalId !== null) {
      window.clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
  }

  // ---------------------------------------------------------------------------
  // Rendering
  // ---------------------------------------------------------------------------
  function applyGlobalCopy() {
    document.title = config.title || "Christmas Scavenger Hunt";
    el.introTitle.textContent = config.title || "Christmas Scavenger Hunt";
    el.introSubtitle.textContent = config.subtitle || "";
    el.introNote.textContent = config.introNote || "";
    el.startButton.textContent = config.startButtonText || "Start";
    el.footerText.textContent = config.footerText || "";
    if (el.adminLink) {
      el.adminLink.hidden = !String(config.adminPasscode || "").trim();
    }
  }

  function updateProgressHeader() {
    const isIntro = state.currentStage === 0;
    const isFinal = state.currentStage > TOTAL_STAGES;

    el.progressHeader.hidden = isIntro;
    if (isIntro) return;

    if (isFinal) {
      el.progressLabel.textContent = `${TOTAL_STAGES} / ${TOTAL_STAGES}`;
      el.progressStageName.textContent = "Complete";
      el.progressFill.style.width = "100%";
      el.progressTrack.setAttribute("aria-valuemax", String(TOTAL_STAGES));
      el.progressTrack.setAttribute("aria-valuenow", String(TOTAL_STAGES));
    } else {
      const stage = config.stages[state.currentStage - 1];
      const pct = Math.round((state.currentStage / TOTAL_STAGES) * 100);
      el.progressLabel.textContent = `${state.currentStage} / ${TOTAL_STAGES}`;
      el.progressStageName.textContent = stage.shortLabel || stage.title;
      el.progressFill.style.width = `${pct}%`;
      el.progressTrack.setAttribute("aria-valuemax", String(TOTAL_STAGES));
      el.progressTrack.setAttribute("aria-valuenow", String(state.currentStage));
    }
    updateTimerDisplay();
  }

  function renderView() {
    updateProgressHeader();

    el.viewIntro.hidden = state.currentStage !== 0;
    el.viewStage.hidden =
      state.currentStage < 1 || state.currentStage > TOTAL_STAGES;
    el.viewFinal.hidden = state.currentStage <= TOTAL_STAGES;

    if (state.currentStage >= 1 && state.currentStage <= TOTAL_STAGES) {
      renderStage(config.stages[state.currentStage - 1]);
      startTimerTicking();
    } else if (state.currentStage > TOTAL_STAGES) {
      stopTimerTicking();
      renderFinal();
    } else {
      stopTimerTicking();
    }
  }

  function renderStage(stage) {
    const step = getStageStep(stage);
    const isQrScanOnly = stage.type === "qr" && !step.isPiece;

    el.stageCard.classList.remove("is-unlocking");
    // Re-trigger subtle entrance animation
    el.viewStage.style.animation = "none";
    void el.viewStage.offsetWidth;
    el.viewStage.style.animation = "";

    el.stageEyebrow.textContent = step.isPiece
      ? `Stage ${stage.id} of ${TOTAL_STAGES} · Piece ${step.unlockedCount + 1} of ${step.totalPieces}`
      : `Stage ${stage.id} of ${TOTAL_STAGES}`;
    el.stageTitle.textContent = stage.title;
    el.stageClue.textContent = step.isPiece ? step.piece.clue : stage.clue;

    renderStageMedia(stage, step);

    el.passcodeForm.hidden = isQrScanOnly;

    if (step.isPiece) {
      const pieceLabel = step.piece.label || `Piece ${step.unlockedCount + 1}`;
      el.passcodeLabel.textContent =
        step.piece.inputLabel || `Code from ${pieceLabel}`;
      el.passcodeInput.placeholder =
        step.piece.inputPlaceholder || "Enter code";
      el.submitButton.textContent =
        step.unlockedCount + 1 === step.totalPieces
          ? "Got Last Piece"
          : "Next Clue";
    } else {
      el.passcodeLabel.textContent = stage.inputLabel || "Passcode";
      el.passcodeInput.placeholder = stage.inputPlaceholder || "Enter passcode";
      el.submitButton.textContent =
        stage.id === TOTAL_STAGES ? "Finish" : "Unlock";
    }

    el.passcodeInput.value = "";
    el.passcodeInput.classList.remove("is-error", "is-success");
    el.feedbackMessage.textContent = "";
    el.feedbackMessage.className = "feedback-message";
    wrongAttemptIndex = 0;

    renderHints(stage, step);
  }

  function renderStageMedia(stage, step) {
    el.stageMedia.innerHTML = "";
    el.stageMedia.hidden = false;

    if (stage.type === "qr") {
      if (step && step.totalPieces > 0) {
        const tracker = createEl("div", "piece-tracker");
        const header = createEl("div", "piece-tracker__header");
        header.append(
          createEl("span", "", "QR pieces found"),
          createEl(
            "span",
            "piece-tracker__count",
            `${step.unlockedCount} / ${step.totalPieces}`
          )
        );

        const pills = createEl("div", "piece-pills");
        stage.pieces.forEach((p, idx) => {
          const pill = createEl("div", "piece-pill");
          if (idx < step.unlockedCount) {
            pill.classList.add("is-done");
            pill.textContent = `✓ ${idx + 1}`;
            pill.setAttribute("aria-label", `${p.label || `Piece ${idx + 1}`} found`);
          } else if (step.isPiece && idx === step.unlockedCount) {
            pill.classList.add("is-active");
            pill.textContent = `${idx + 1}`;
            pill.setAttribute("aria-label", `${p.label || `Piece ${idx + 1}`} current`);
          } else {
            pill.textContent = `${idx + 1}`;
            pill.setAttribute("aria-label", `${p.label || `Piece ${idx + 1}`} locked`);
          }
          pills.appendChild(pill);
        });

        tracker.append(header, pills);

        if (step.unlockedCount > 0) {
          const savedCodes = Array.isArray(state.stageCodes[stage.id])
            ? state.stageCodes[stage.id]
            : [];
          const details = createEl("details", "found-pieces-details");
          const summary = createEl(
            "summary",
            "found-pieces-summary",
            `View found clues (${step.unlockedCount})`
          );
          const list = createEl("ul", "found-pieces-list");
          for (let i = 0; i < step.unlockedCount; i += 1) {
            const p = stage.pieces[i];
            const li = document.createElement("li");
            const codeText = savedCodes[i] ? ` (${savedCodes[i]})` : "";
            const strong = createEl(
              "strong",
              "",
              `✓ ${p.label || `Piece ${i + 1}`}${codeText}: `
            );
            li.append(strong, document.createTextNode(p.clue));
            list.appendChild(li);
          }
          details.append(summary, list);
          tracker.appendChild(details);
        }

        el.stageMedia.appendChild(tracker);

        if (step.isPiece) {
          const pieceImagePath = step.piece.imagePath || "";
          const pieceLabel = step.piece.label || `Piece ${step.unlockedCount + 1}`;
          const pieceImageAlt =
            step.piece.imageAlt || `Close-up photo clue for ${pieceLabel}`;

          const renderPiecePlaceholder = () => {
            const placeholder = createEl("div", "maps-placeholder");
            const icon = createEl("div", "maps-placeholder__icon");
            icon.innerHTML = `
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            `;
            const title = createEl(
              "p",
              "maps-placeholder__title",
              `${pieceLabel} close-up photo goes here`
            );
            const text = createEl("p", "maps-placeholder__text");
            text.innerHTML = `Upload your photo to <code>${escapeHtml(
              pieceImagePath || `assets/stage1-spot-${step.unlockedCount + 1}.jpg`
            )}</code> and it will appear here automatically.`;
            placeholder.append(icon, title, text);
            return placeholder;
          };

          if (pieceImagePath) {
            const trigger = createEl("button", "clue-image-trigger");
            trigger.type = "button";
            trigger.setAttribute(
              "aria-label",
              `Tap to zoom ${pieceLabel} photo clue`
            );

            const img = document.createElement("img");
            img.className = "clue-image clue-image--piece";
            img.src = pieceImagePath;
            img.alt = pieceImageAlt;

            const caption = createEl(
              "span",
              "clue-image-caption",
              "Tap image to zoom"
            );

            img.addEventListener("error", () => {
              trigger.replaceWith(renderPiecePlaceholder());
            });

            trigger.addEventListener("click", () =>
              openLightbox(pieceImagePath, pieceImageAlt)
            );
            trigger.append(img, caption);
            el.stageMedia.appendChild(trigger);
          } else {
            el.stageMedia.appendChild(renderPiecePlaceholder());
          }
        } else {
          const box = createEl("div", "qr-visual qr-visual--complete");
          const iconWrap = createEl("div", "qr-visual__icon");
          iconWrap.innerHTML = `
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1"></rect>
              <rect x="14" y="3" width="7" height="7" rx="1"></rect>
              <rect x="3" y="14" width="7" height="7" rx="1"></rect>
              <path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h.01"></path>
            </svg>
          `;
          const text = createEl(
            "p",
            "qr-visual__text",
            "Assemble all pieces on a flat surface, then tap below to scan the QR code right here with your camera."
          );
          box.append(iconWrap, text);
          el.stageMedia.appendChild(box);

          const scanBtn = createEl("button", "btn btn--scan");
          scanBtn.type = "button";
          scanBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
            <span>Scan QR Code</span>
          `;
          scanBtn.addEventListener("click", openQrScanner);
          el.stageMedia.appendChild(scanBtn);
        }
        return;
      }

      const box = createEl("div", "qr-visual");
      const iconWrap = createEl("div", "qr-visual__icon");
      iconWrap.innerHTML = `
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1"></rect>
          <rect x="14" y="3" width="7" height="7" rx="1"></rect>
          <rect x="3" y="14" width="7" height="7" rx="1"></rect>
          <path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h.01"></path>
        </svg>
      `;
      const text = createEl(
        "p",
        "qr-visual__text",
        "Once the pieces fit together, tap below to scan the QR code with your camera."
      );
      box.append(iconWrap, text);
      el.stageMedia.appendChild(box);

      const scanBtn = createEl("button", "btn btn--scan");
      scanBtn.type = "button";
      scanBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
        <span>Scan QR Code</span>
      `;
      scanBtn.addEventListener("click", openQrScanner);
      el.stageMedia.appendChild(scanBtn);
      return;
    }

    if (stage.type === "spotify") {
      if (stage.spotifyEmbedUrl) {
        const frameWrap = createEl("div", "media-frame media-frame--spotify");
        const iframe = document.createElement("iframe");
        iframe.src = stage.spotifyEmbedUrl;
        iframe.title = "Spotify Playlist Clue";
        iframe.loading = "lazy";
        iframe.allow =
          "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
        frameWrap.appendChild(iframe);
        el.stageMedia.appendChild(frameWrap);
      }
      if (stage.spotifyUrl) {
        const link = createEl(
          "a",
          "btn btn--secondary btn--media",
          "Open in Spotify"
        );
        link.href = stage.spotifyUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        el.stageMedia.appendChild(link);
      }

      const clues = Array.isArray(stage.timestampClues)
        ? stage.timestampClues
        : [];
      if (clues.length > 0) {
        const extractLetter = (word, pickLetter) => {
          if (typeof pickLetter !== "number" || pickLetter === 0) return "";
          const cleaned = String(word || "").replace(/[^a-z0-9]/gi, "");
          if (!cleaned) return "";
          const idx = pickLetter < 0 ? cleaned.length + pickLetter : pickLetter - 1;
          if (idx < 0 || idx >= cleaned.length) return "";
          return cleaned.charAt(idx).toUpperCase();
        };

        const hasLetterPicker = clues.some(
          (item) => typeof item.pickLetter === "number" && item.pickLetter !== 0
        );

        const hasVisibleTimestamps = clues.some(
          (item) => Boolean(item && String(item.timestamp || "").trim())
        );

        const section = createEl("div", "timestamp-section");
        const header = createEl("div", "timestamp-section__header");
        header.append(
          createEl(
            "span",
            "timestamp-section__title",
            hasVisibleTimestamps ? "Timestamp Clues" : "Track Notes"
          ),
          createEl("span", "timestamp-section__hint", "Optional scratchpad")
        );
        section.appendChild(header);

        const list = createEl("div", "timestamp-list");
        const summarySlots = [];

        const updateSummarySlot = (slotIdx, letter) => {
          const slot = summarySlots[slotIdx];
          if (!slot) return;
          slot.textContent = letter || "_";
          slot.classList.toggle("is-filled", Boolean(letter));
        };

        clues.forEach((item, idx) => {
          const scratchKey = `${stage.id}:${idx}`;
          const savedVal = state.scratchpad[scratchKey] || "";
          const usesPicker =
            typeof item.pickLetter === "number" && item.pickLetter !== 0;
          const tsText = String(item.timestamp || "").trim();

          const card = createEl("div", "timestamp-card");
          card.classList.toggle("is-filled", Boolean(savedVal.trim()));

          const top = createEl("div", "timestamp-card__top");
          top.append(
            createEl("span", "timestamp-index", String(idx + 1)),
            createEl(
              "span",
              "timestamp-track",
              item.track || `Track ${idx + 1}`
            )
          );
          if (tsText) {
            top.appendChild(createEl("span", "timestamp-chip", tsText));
          }
          card.appendChild(top);

          if (item.instruction) {
            card.appendChild(
              createEl("p", "timestamp-instruction", item.instruction)
            );
          }

          const inputRow = createEl("div", "timestamp-input-row");
          const input = document.createElement("input");
          input.type = "text";
          input.className = "timestamp-input";
          input.autocomplete = "off";
          input.spellcheck = false;
          input.placeholder = "Jot down the letter...";
          input.value = savedVal;
          const labelTrack = item.track || `Track ${idx + 1}`;
          input.setAttribute(
            "aria-label",
            tsText
              ? `Word heard for ${labelTrack} at ${tsText}`
              : `Word heard for ${labelTrack}`
          );
          inputRow.appendChild(input);

          let letterBadge = null;
          if (usesPicker) {
            const initialLetter = extractLetter(savedVal, item.pickLetter);
            letterBadge = createEl(
              "span",
              "timestamp-letter",
              initialLetter || "—"
            );
            letterBadge.classList.toggle("has-letter", Boolean(initialLetter));
            letterBadge.setAttribute("aria-label", "Extracted letter");
            inputRow.appendChild(letterBadge);
          }

          input.addEventListener("input", () => {
            const val = input.value;
            if (val.trim()) {
              state.scratchpad[scratchKey] = val;
            } else {
              delete state.scratchpad[scratchKey];
            }
            saveState();
            card.classList.toggle("is-filled", Boolean(val.trim()));

            if (usesPicker) {
              const letter = extractLetter(val, item.pickLetter);
              if (letterBadge) {
                letterBadge.textContent = letter || "—";
                letterBadge.classList.toggle("has-letter", Boolean(letter));
              }
              updateSummarySlot(idx, letter);
            }
          });

          card.appendChild(inputRow);
          list.appendChild(card);
        });

        section.appendChild(list);

        if (hasLetterPicker) {
          const collected = createEl("div", "collected-letters");
          collected.appendChild(
            createEl("span", "collected-letters__label", "Pulled letters")
          );
          const slotsWrap = createEl("div", "collected-letters__slots");
          clues.forEach((item, idx) => {
            const usesPicker =
              typeof item.pickLetter === "number" && item.pickLetter !== 0;
            if (!usesPicker) {
              summarySlots.push(null);
              return;
            }
            const savedVal = state.scratchpad[`${stage.id}:${idx}`] || "";
            const letter = extractLetter(savedVal, item.pickLetter);
            const slot = createEl("span", "letter-slot", letter || "_");
            slot.classList.toggle("is-filled", Boolean(letter));
            summarySlots.push(slot);
            slotsWrap.appendChild(slot);
          });
          collected.appendChild(slotsWrap);
          section.appendChild(collected);
        }

        el.stageMedia.appendChild(section);
      }
      return;
    }

    if (stage.type === "maps") {
      const embedUrl = String(stage.mapsEmbedUrl || "").trim();
      const imagePath = String(stage.mapsImagePath || "").trim();
      const imageAlt = stage.mapsImageAlt || "Street View clue screenshot";

      if (embedUrl) {
        const frameWrap = createEl("div", "media-frame media-frame--maps");
        const iframe = document.createElement("iframe");
        iframe.src = embedUrl;
        iframe.title = "Google Street View Clue";
        iframe.loading = "lazy";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        frameWrap.appendChild(iframe);
        el.stageMedia.appendChild(frameWrap);
      } else if (imagePath) {
        const renderPlaceholder = () => {
          const placeholder = createEl("div", "maps-placeholder");
          const icon = createEl("div", "maps-placeholder__icon");
          icon.innerHTML = `
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          `;
          const title = createEl(
            "p",
            "maps-placeholder__title",
            "Street View image goes here"
          );
          const text = createEl("p", "maps-placeholder__text");
          text.innerHTML = `Upload your screenshot to <code>${escapeHtml(
            imagePath
          )}</code> and it will appear here automatically.`;
          placeholder.append(icon, title, text);
          return placeholder;
        };

        const trigger = createEl("button", "maps-trigger");
        trigger.type = "button";
        trigger.setAttribute("aria-label", "Tap to zoom Street View screenshot");

        const img = document.createElement("img");
        img.className = "maps-image";
        img.src = imagePath;
        img.alt = imageAlt;

        const badge = createEl("span", "maps-zoom-badge", "Tap to zoom");

        img.addEventListener("error", () => {
          trigger.replaceWith(renderPlaceholder());
        });

        trigger.addEventListener("click", () => openLightbox(imagePath, imageAlt));
        trigger.append(img, badge);
        el.stageMedia.appendChild(trigger);
      } else {
        const card = createEl("div", "qr-visual");
        const iconWrap = createEl("div", "maps-placeholder__icon");
        iconWrap.style.margin = "0";
        iconWrap.style.flexShrink = "0";
        iconWrap.innerHTML = `
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        `;
        const text = createEl(
          "p",
          "qr-visual__text",
          "Opens straight into Street View on the road — drag to look around and zoom in on the signs."
        );
        card.append(iconWrap, text);
        el.stageMedia.appendChild(card);
      }

      if (stage.mapsUrl) {
        const link = createEl(
          "a",
          "btn btn--primary btn--media",
          stage.mapsButtonText || "Open in Street View"
        );
        link.href = stage.mapsUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        el.stageMedia.appendChild(link);
      }
      return;
    }

    if (stage.type === "youtube") {
      if (stage.youtubeEmbedUrl) {
        const frameWrap = createEl("div", "media-frame media-frame--youtube");
        const iframe = document.createElement("iframe");
        iframe.src = stage.youtubeEmbedUrl;
        iframe.title = "YouTube Playlist Clue";
        iframe.loading = "lazy";
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        frameWrap.appendChild(iframe);
        el.stageMedia.appendChild(frameWrap);
      }

      if (Array.isArray(stage.youtubeLinks) && stage.youtubeLinks.length > 0) {
        const list = createEl("ul", "link-list");
        stage.youtubeLinks.forEach((item) => {
          if (!item || !item.url) return;
          const li = createEl("li", "link-list__item");
          const a = document.createElement("a");
          a.href = item.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.append(
            createEl("span", "", item.label || item.url),
            createEl("span", "link-list__arrow", "↗")
          );
          li.appendChild(a);
          list.appendChild(li);
        });
        el.stageMedia.appendChild(list);
      }

      if (stage.youtubeUrl) {
        const link = createEl(
          "a",
          "btn btn--secondary btn--media",
          "Open in YouTube"
        );
        link.href = stage.youtubeUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        el.stageMedia.appendChild(link);
      }
      return;
    }

    if (stage.type === "cipher_vault") {
      const spots = Array.isArray(stage.photoClues) ? stage.photoClues : [];
      const wrap = createEl("div", "vault-section");

      // 1. Color Light launcher button
      const lightBtn = createEl("button", "btn btn--light");
      lightBtn.type = "button";
      lightBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 18h6"></path>
          <path d="M10 22h4"></path>
          <path d="M12 2a7 7 0 0 0-4 12.7c.7.5 1 1.2 1 2h6c0-.8.3-1.5 1-2A7 7 0 0 0 12 2z"></path>
        </svg>
        <span>Open Color Light</span>
      `;
      lightBtn.addEventListener("click", openColorLight);
      wrap.appendChild(lightBtn);

      // 2. Detail Photo Clue Grid
      const gridHeader = createEl("div", "spot-grid-header");
      const countEl = createEl("span", "spot-grid-count");
      gridHeader.append(
        createEl("span", "spot-grid-title", "Hidden Spots"),
        countEl
      );
      wrap.appendChild(gridHeader);

      const grid = createEl("div", "spot-grid");
      const letterInputs = [];
      const decodedTiles = [];
      const shiftChar = (ch, backShift) => {
        if (!/^[A-Z]$/i.test(ch)) return "";
        const code = ch.toUpperCase().charCodeAt(0) - 65;
        return String.fromCharCode(((code - backShift + 26) % 26) + 65);
      };

      let fillBtn = null;
      const updateVaultOutputs = () => {
        const shift = Number(state.cipherShift) || 0;
        let filledCount = 0;
        let decodedWord = "";

        spots.forEach((_, idx) => {
          const raw = String(state.cipherLetters[`${stage.id}:${idx}`] || "")
            .replace(/[^a-z]/gi, "")
            .toUpperCase()
            .charAt(0);
          const tile = decodedTiles[idx];
          if (raw) {
            filledCount += 1;
            const shifted = shiftChar(raw, shift);
            decodedWord += shifted;
            if (tile) {
              tile.textContent = shifted;
              tile.classList.add("is-filled");
            }
          } else {
            if (tile) {
              tile.textContent = "_";
              tile.classList.remove("is-filled");
            }
          }
        });

        countEl.textContent = `${filledCount} / ${spots.length} entered`;
        if (fillBtn) {
          fillBtn.disabled = decodedWord.length === 0;
          fillBtn.dataset.word = decodedWord;
        }
      };

      spots.forEach((spot, idx) => {
        const key = `${stage.id}:${idx}`;
        const savedLetter = String(state.cipherLetters[key] || "")
          .replace(/[^a-z]/gi, "")
          .toUpperCase()
          .charAt(0);

        const card = createEl("div", "spot-card");
        card.classList.toggle("is-filled", Boolean(savedLetter));

        const spotLabel = spot.label || `Spot ${idx + 1}`;
        const imagePath = spot.imagePath || "";

        const makePlaceholder = () => {
          const ph = createEl("div", "spot-placeholder");
          ph.append(
            createEl("span", "spot-placeholder__label", spotLabel),
            createEl(
              "span",
              "spot-placeholder__file",
              imagePath || `assets/final-spot-${idx + 1}.jpg`
            )
          );
          return ph;
        };

        if (imagePath) {
          const photoBtn = createEl("button", "spot-photo-btn");
          photoBtn.type = "button";
          photoBtn.setAttribute("aria-label", `Zoom ${spotLabel} photo`);

          const img = document.createElement("img");
          img.className = "spot-photo-img";
          img.src = imagePath;
          img.alt = `${spotLabel} close-up clue`;

          const zoomBadge = createEl("span", "spot-photo-zoom", "Zoom");
          img.addEventListener("error", () => {
            photoBtn.replaceWith(makePlaceholder());
          });

          photoBtn.addEventListener("click", () =>
            openLightbox(imagePath, `${spotLabel} close-up clue`)
          );
          photoBtn.append(img, zoomBadge);
          card.appendChild(photoBtn);
        } else {
          card.appendChild(makePlaceholder());
        }

        const footer = createEl("div", "spot-footer");
        const meta = createEl("div", "spot-meta");
        meta.append(
          createEl("span", "spot-label", spotLabel),
          createEl("span", "spot-sub", spot.hint || "Hidden card")
        );

        const input = document.createElement("input");
        input.type = "text";
        input.className = "spot-letter-input";
        input.maxLength = 1;
        input.autocomplete = "off";
        input.autocapitalize = "characters";
        input.spellcheck = false;
        input.placeholder = "?";
        input.value = savedLetter;
        input.setAttribute("aria-label", `Hidden letter from ${spotLabel}`);

        input.addEventListener("input", () => {
          const cleaned = input.value.replace(/[^a-z]/gi, "").toUpperCase().slice(-1);
          input.value = cleaned;
          if (cleaned) {
            state.cipherLetters[key] = cleaned;
            card.classList.add("is-filled");
            if (idx + 1 < letterInputs.length && !letterInputs[idx + 1].value) {
              letterInputs[idx + 1].focus();
            }
          } else {
            delete state.cipherLetters[key];
            card.classList.remove("is-filled");
          }
          saveState();
          updateVaultOutputs();
        });

        input.addEventListener("focus", () => {
          input.select();
        });

        letterInputs.push(input);
        footer.append(meta, input);
        card.appendChild(footer);
        grid.appendChild(card);
      });

      wrap.appendChild(grid);

      // 3. Interactive SVG Caesar Cipher Wheel
      const cipherPanel = createEl("div", "cipher-panel");
      const cipherHeader = createEl("div", "cipher-panel__header");
      const shiftBadge = createEl("span", "cipher-shift-badge");
      cipherHeader.append(
        createEl("span", "cipher-panel__title", "Letter Shifter"),
        shiftBadge
      );
      cipherPanel.appendChild(cipherHeader);

      const wheelWrap = createEl("div", "cipher-wheel-wrap");
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 240 240");
      svg.setAttribute("class", "cipher-wheel-svg");
      svg.setAttribute("aria-hidden", "true");

      const mkSvg = (tag, attrs) => {
        const node = document.createElementNS(svgNS, tag);
        Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
        return node;
      };

      // Fixed outer ring
      svg.appendChild(
        mkSvg("circle", {
          cx: 120,
          cy: 120,
          r: 112,
          fill: "#14181e",
          stroke: "rgba(255,255,255,0.14)",
          "stroke-width": 1.5
        })
      );
      svg.appendChild(
        mkSvg("circle", {
          cx: 120,
          cy: 120,
          r: 86,
          fill: "#192028",
          stroke: "rgba(229,185,92,0.34)",
          "stroke-width": 1.5
        })
      );

      // Outer letters (card/encrypted letters, fixed)
      for (let i = 0; i < 26; i += 1) {
        const angle = (i * 360) / 26 - 90;
        const rad = (angle * Math.PI) / 180;
        const x = 120 + Math.cos(rad) * 99;
        const y = 120 + Math.sin(rad) * 99;
        const text = mkSvg("text", {
          x: x.toFixed(1),
          y: y.toFixed(1),
          fill: i === 0 ? "#e5b95c" : "#a4acb9",
          "font-size": i === 0 ? "11" : "10",
          "font-weight": i === 0 ? "700" : "600",
          "text-anchor": "middle",
          "dominant-baseline": "central"
        });
        text.textContent = String.fromCharCode(65 + i);
        svg.appendChild(text);
      }

      // Rotating inner ring (decoded letters)
      const innerGroup = mkSvg("g", { class: "cipher-inner-group" });
      innerGroup.appendChild(
        mkSvg("circle", {
          cx: 120,
          cy: 120,
          r: 82,
          fill: "#11161d",
          stroke: "rgba(62,143,84,0.45)",
          "stroke-width": 1.2
        })
      );
      innerGroup.appendChild(
        mkSvg("circle", {
          cx: 120,
          cy: 120,
          r: 52,
          fill: "#14181e",
          stroke: "rgba(255,255,255,0.08)",
          "stroke-width": 1.2
        })
      );

      for (let i = 0; i < 26; i += 1) {
        const angle = (i * 360) / 26 - 90;
        const rad = (angle * Math.PI) / 180;
        const x = 120 + Math.cos(rad) * 67;
        const y = 120 + Math.sin(rad) * 67;
        const text = mkSvg("text", {
          x: x.toFixed(1),
          y: y.toFixed(1),
          fill: "#6bc282",
          "font-size": "9.5",
          "font-weight": "700",
          "text-anchor": "middle",
          "dominant-baseline": "central"
        });
        text.textContent = String.fromCharCode(65 + i);
        innerGroup.appendChild(text);
      }

      svg.appendChild(innerGroup);

      // Small gold alignment marker at top
      svg.appendChild(
        mkSvg("polygon", {
          points: "120,16 115,6 125,6",
          fill: "#e5b95c"
        })
      );

      const centerReadout = createEl("div", "cipher-center-readout");
      const centerKey = createEl("span", "cipher-center-key", "0");
      const centerLabel = createEl("span", "cipher-center-label", "shift back");
      centerReadout.append(centerKey, centerLabel);

      wheelWrap.append(svg, centerReadout);
      cipherPanel.appendChild(wheelWrap);

      // Controls (- / slider / +)
      const controls = createEl("div", "cipher-controls");
      const decBtn = createEl("button", "cipher-step-btn", "−");
      decBtn.type = "button";
      decBtn.setAttribute("aria-label", "Decrease shift");

      const slider = document.createElement("input");
      slider.type = "range";
      slider.min = "0";
      slider.max = "25";
      slider.step = "1";
      slider.className = "cipher-slider";
      slider.setAttribute("aria-label", "Cipher shift amount");

      const incBtn = createEl("button", "cipher-step-btn", "+");
      incBtn.type = "button";
      incBtn.setAttribute("aria-label", "Increase shift");

      controls.append(decBtn, slider, incBtn);
      cipherPanel.appendChild(controls);

      const applyShiftUI = (shiftVal) => {
        const cleanShift = ((Number(shiftVal) || 0) % 26 + 26) % 26;
        state.cipherShift = cleanShift;
        slider.value = String(cleanShift);
        centerKey.textContent = String(cleanShift);
        shiftBadge.textContent =
          cleanShift === 0 ? "Shift: 0" : `Shift back ${cleanShift}`;
        // Rotating inner ring clockwise by cleanShift steps aligns outer A with inner (A - cleanShift)
        const deg = (cleanShift * 360) / 26;
        innerGroup.style.transform = `rotate(${deg}deg)`;
        updateVaultOutputs();
      };

      decBtn.addEventListener("click", () => {
        applyShiftUI(state.cipherShift - 1);
        saveState();
      });
      incBtn.addEventListener("click", () => {
        applyShiftUI(state.cipherShift + 1);
        saveState();
      });
      slider.addEventListener("input", () => {
        applyShiftUI(Number(slider.value));
        saveState();
      });

      // Live Decoded Tiles
      const decodedWrap = createEl("div", "cipher-decoded");
      const decodedRow = createEl("div", "cipher-decoded__row");
      decodedRow.appendChild(
        createEl("span", "cipher-decoded__label", "Decoded letters")
      );
      fillBtn = createEl("button", "cipher-fill-btn", "Use word");
      fillBtn.type = "button";
      fillBtn.addEventListener("click", () => {
        if (fillBtn.dataset.word) {
          el.passcodeInput.value = fillBtn.dataset.word;
          el.passcodeInput.classList.remove("is-error");
          el.passcodeInput.focus();
        }
      });
      decodedRow.appendChild(fillBtn);

      const tilesRow = createEl("div", "cipher-decoded__tiles");
      spots.forEach(() => {
        const tile = createEl("span", "cipher-tile", "_");
        decodedTiles.push(tile);
        tilesRow.appendChild(tile);
      });

      decodedWrap.append(decodedRow, tilesRow);
      cipherPanel.appendChild(decodedWrap);
      wrap.appendChild(cipherPanel);

      el.stageMedia.appendChild(wrap);
      applyShiftUI(state.cipherShift);
      return;
    }

    if (stage.type === "image_clue") {
      const imagePath = stage.imagePath || "";
      const imageAlt = stage.imageAlt || "Hidden clue image";

      const renderPlaceholder = () => {
        const placeholder = createEl("div", "maps-placeholder");
        const title = createEl(
          "p",
          "maps-placeholder__title",
          "Final clue image goes here"
        );
        const text = createEl("p", "maps-placeholder__text");
        text.innerHTML = `Upload your image to <code>${escapeHtml(
          imagePath || "assets/final-clue.jpg"
        )}</code> and it will appear here automatically.`;
        placeholder.append(title, text);
        return placeholder;
      };

      if (imagePath) {
        const trigger = createEl("button", "clue-image-trigger");
        trigger.type = "button";
        trigger.setAttribute("aria-label", "Tap to zoom final clue image");

        const img = document.createElement("img");
        img.className = "clue-image";
        img.src = imagePath;
        img.alt = imageAlt;

        const badge = createEl("span", "clue-image-caption", "Tap image to zoom");

        img.addEventListener("error", () => {
          trigger.replaceWith(renderPlaceholder());
        });

        trigger.addEventListener("click", () => openLightbox(imagePath, imageAlt));
        trigger.append(img, badge);
        el.stageMedia.appendChild(trigger);
      } else {
        el.stageMedia.appendChild(renderPlaceholder());
      }
      return;
    }

    el.stageMedia.hidden = true;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => {
      switch (ch) {
        case "&":
          return "&amp;";
        case "<":
          return "&lt;";
        case ">":
          return "&gt;";
        case '"':
          return "&quot;";
        case "'":
          return "&#39;";
        default:
          return ch;
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Progressive Hints
  // ---------------------------------------------------------------------------
  function renderHints(stage, stepArg) {
    const step = stepArg || getStageStep(stage);
    const target = step.isPiece ? step.piece : stage;
    const hints = Array.isArray(target.hints) ? target.hints : [];
    const hintKey = step.hintKey;
    el.hintConfirm.hidden = true;

    if (hints.length === 0) {
      el.hintSection.hidden = true;
      return;
    }

    el.hintSection.hidden = false;
    const revealedCount = Math.min(
      hints.length,
      state.hintsRevealed[hintKey] || 0
    );

    el.hintList.innerHTML = "";
    for (let i = 0; i < revealedCount; i += 1) {
      const li = createEl("li", "", hints[i]);
      if (
        !step.isPiece &&
        typeof stage.showSavedCodesOnHint === "number" &&
        i + 1 === stage.showSavedCodesOnHint
      ) {
        const savedCodes = Array.isArray(state.stageCodes[1])
          ? state.stageCodes[1].filter(Boolean)
          : [];
        if (stage.savedCodesMode === "piece1") {
          const firstCode =
            Array.isArray(state.stageCodes[1]) && state.stageCodes[1][0]
              ? state.stageCodes[1][0]
              : "";
          if (firstCode) {
            const note = createEl(
              "div",
              "hint-saved-codes",
              `Your Stage 1 Piece 1 code: ${firstCode}`
            );
            li.appendChild(note);
          }
        } else if (savedCodes.length > 0) {
          const note = createEl(
            "div",
            "hint-saved-codes",
            `Your Stage 1 codes: ${savedCodes.join(" · ")}`
          );
          li.appendChild(note);
        }
      }
      el.hintList.appendChild(li);
    }

    el.hintDrawer.hidden = revealedCount === 0;
    el.hintCountLabel.textContent = `${revealedCount} / ${hints.length} revealed`;

    if (revealedCount >= hints.length) {
      el.hintToggleButton.textContent = "All Hints Revealed";
      el.hintToggleButton.disabled = true;
      el.hintToggleButton.setAttribute("aria-expanded", "true");
    } else if (revealedCount > 0) {
      el.hintToggleButton.textContent = "Show Another Hint";
      el.hintToggleButton.disabled = false;
      el.hintToggleButton.setAttribute("aria-expanded", "true");
    } else {
      el.hintToggleButton.textContent = "Need a Hint?";
      el.hintToggleButton.disabled = false;
      el.hintToggleButton.setAttribute("aria-expanded", "false");
    }
  }

  function handleHintToggleClick() {
    const stage = config.stages[state.currentStage - 1];
    if (!stage) return;
    const step = getStageStep(stage);
    const target = step.isPiece ? step.piece : stage;
    if (!Array.isArray(target.hints)) return;

    const revealedCount = state.hintsRevealed[step.hintKey] || 0;
    if (revealedCount >= target.hints.length) return;

    const isOpening = el.hintConfirm.hidden;
    el.hintConfirmText.textContent =
      revealedCount === 0
        ? "Reveal Hint 1? It'll be counted on your final screen."
        : `Reveal Hint ${revealedCount + 1}? It'll be counted on your final screen.`;
    el.hintConfirm.hidden = !isOpening;
  }

  function revealNextHint() {
    const stage = config.stages[state.currentStage - 1];
    if (!stage) return;
    const step = getStageStep(stage);
    const target = step.isPiece ? step.piece : stage;
    if (!Array.isArray(target.hints)) return;

    const current = state.hintsRevealed[step.hintKey] || 0;
    if (current < target.hints.length) {
      state.hintsRevealed[step.hintKey] = current + 1;
      saveState();
    }
    renderHints(stage, step);
  }

  // ---------------------------------------------------------------------------
  // Final Screen
  // ---------------------------------------------------------------------------
  function renderFinal() {
    const reveal = config.finalReveal || {};
    el.finalHeading.textContent = reveal.heading || "Merry Christmas!";
    el.finalSubheading.textContent =
      reveal.subheading || "You solved every clue.";
    el.revealLabel.textContent = reveal.locationLabel || "Final Gift Location";
    el.revealTitle.textContent = reveal.locationTitle || "";
    el.revealDetails.textContent = reveal.locationDetails || "";

    const totalMs =
      state.startTime && state.completedTime
        ? state.completedTime - state.startTime
        : 0;
    el.finalTime.textContent = formatDuration(totalMs);
    const hasAnyHints = config.stages.some(
      (s) =>
        (Array.isArray(s.hints) && s.hints.length > 0) ||
        (Array.isArray(s.pieces) &&
          s.pieces.some((p) => Array.isArray(p.hints) && p.hints.length > 0))
    );
    const hintsTile = el.finalHints.closest(".stat-tile");
    const statsRow = el.finalHints.closest(".stats-row");
    if (hintsTile) hintsTile.hidden = !hasAnyHints;
    if (statsRow) statsRow.classList.toggle("stats-row--single", !hasAnyHints);
    el.finalHints.textContent = String(getTotalHintsUsed());

    if (reveal.imagePath) {
      el.revealPhotoWrap.hidden = false;
      el.revealPhoto.src = reveal.imagePath;
      el.revealPhoto.alt = reveal.imageAlt || "Final gift hiding spot";
      el.revealPhoto.onerror = () => {
        el.revealPhotoWrap.hidden = true;
      };
    } else {
      el.revealPhotoWrap.hidden = true;
    }

    launchConfetti();
  }

  // ---------------------------------------------------------------------------
  // Form Submission & Animations
  // ---------------------------------------------------------------------------
  function handlePasscodeSubmit(event) {
    event.preventDefault();
    if (isTransitioning) return;

    const stage = config.stages[state.currentStage - 1];
    if (!stage) return;
    const step = getStageStep(stage);
    const target = step.isPiece ? step.piece : stage;

    const value = el.passcodeInput.value;
    if (!value.trim()) {
      triggerWrongAnswer(
        step.isPiece ? "Enter the code first." : "Enter a passcode first."
      );
      return;
    }

    if (isPasscodeValid(target, value)) {
      isTransitioning = true;
      el.passcodeInput.classList.remove("is-error");
      el.passcodeInput.classList.add("is-success");

      if (step.isPiece) {
        const isLastPiece = step.unlockedCount + 1 === step.totalPieces;
        el.feedbackMessage.textContent = isLastPiece
          ? "All pieces found! Time to assemble the QR code."
          : `Nice! Unlocking Piece ${step.unlockedCount + 2}...`;
      } else {
        el.feedbackMessage.textContent =
          stage.id === TOTAL_STAGES ? "Unlocked! Revealing your gift..." : "Unlocked!";
      }

      el.feedbackMessage.className = "feedback-message is-success";
      el.stageCard.classList.add("is-unlocking");
      el.passcodeInput.blur();

      window.setTimeout(() => {
        if (step.isPiece) {
          if (!Array.isArray(state.stageCodes[stage.id])) {
            state.stageCodes[stage.id] = [];
          }
          state.stageCodes[stage.id][step.unlockedCount] = value.trim();
          state.stagePieces[stage.id] = step.unlockedCount + 1;
        } else if (stage.id === TOTAL_STAGES) {
          state.completedTime = Date.now();
          state.currentStage = TOTAL_STAGES + 1;
        } else {
          state.currentStage += 1;
        }
        saveState();
        isTransitioning = false;
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 480);
    } else {
      const messages =
        Array.isArray(config.wrongAnswerMessages) &&
        config.wrongAnswerMessages.length > 0
          ? config.wrongAnswerMessages
          : ["Nope, try again."];
      const msg = messages[wrongAttemptIndex % messages.length];
      wrongAttemptIndex += 1;
      triggerWrongAnswer(msg);
    }
  }

  function triggerWrongAnswer(message) {
    el.passcodeInput.classList.remove("is-success");
    el.passcodeInput.classList.add("is-error");
    el.feedbackMessage.textContent = message;
    el.feedbackMessage.className = "feedback-message is-error";

    el.inputGroup.classList.remove("is-shaking");
    void el.inputGroup.offsetWidth;
    el.inputGroup.classList.add("is-shaking");
    el.passcodeInput.focus();
    el.passcodeInput.select();
  }

  // ---------------------------------------------------------------------------
  // Modals (Lightbox & Reset)
  // ---------------------------------------------------------------------------
  function openLightbox(src, alt) {
    el.lightboxImage.src = src;
    el.lightboxImage.alt = alt;
    el.lightboxImage.classList.remove("is-zoomed");
    el.lightboxScroll.scrollTop = 0;
    el.lightboxScroll.scrollLeft = 0;
    el.lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    el.lightboxModal.hidden = true;
    document.body.style.overflow = "";
  }

  function openResetModal() {
    el.resetModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeResetModal() {
    el.resetModal.hidden = true;
    document.body.style.overflow = "";
  }

  function openColorLight() {
    if (!el.colorLightModal) return;
    el.colorLightModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeColorLight() {
    if (!el.colorLightModal) return;
    el.colorLightModal.hidden = true;
    document.body.style.overflow = "";
  }

  // ---------------------------------------------------------------------------
  // In-Browser Camera QR Scanner (Stage 1)
  // ---------------------------------------------------------------------------
  function setQrStatus(message, tone = "") {
    if (!el.qrStatus) return;
    el.qrStatus.textContent = message;
    el.qrStatus.className = tone ? `qr-status is-${tone}` : "qr-status";
  }

  function stopQrCamera() {
    qrScanActive = false;
    qrBusyDecoding = false;
    if (qrScanRafId !== null) {
      cancelAnimationFrame(qrScanRafId);
      qrScanRafId = null;
    }
    if (qrStream) {
      qrStream.getTracks().forEach((track) => track.stop());
      qrStream = null;
    }
    if (el.qrVideo) {
      el.qrVideo.srcObject = null;
    }
  }

  function closeQrScanner() {
    stopQrCamera();
    if (!el.qrScannerModal) return;
    el.qrScannerModal.hidden = true;
    el.qrViewport.classList.remove("is-success", "is-error", "is-paused");
    document.body.style.overflow = "";
  }

  function getQrDetector() {
    if (qrDetector !== null) return qrDetector;
    if (typeof window.BarcodeDetector === "function") {
      try {
        qrDetector = new window.BarcodeDetector({ formats: ["qr_code"] });
      } catch {
        qrDetector = false;
      }
    } else {
      qrDetector = false;
    }
    return qrDetector;
  }

  async function decodeQrFromCanvas(canvas, ctx) {
    const detector = getQrDetector();
    if (detector) {
      try {
        const codes = await detector.detect(canvas);
        if (codes && codes.length > 0 && codes[0].rawValue) {
          return String(codes[0].rawValue);
        }
      } catch {
        // Fall through to jsQR
      }
    }

    if (typeof window.jsQR === "function") {
      try {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const result = window.jsQR(imgData.data, imgData.width, imgData.height, {
          inversionAttempts: "attemptBoth"
        });
        if (result && result.data) return String(result.data);
      } catch {
        return null;
      }
    }
    return null;
  }

  function handleQrDecoded(rawText) {
    const trimmed = String(rawText || "").trim();
    if (!trimmed) return false;

    const stage = config.stages[state.currentStage - 1];
    if (!stage) return false;

    if (isPasscodeValid(stage, trimmed)) {
      stopQrCamera();
      el.qrViewport.classList.remove("is-error", "is-paused");
      el.qrViewport.classList.add("is-success");
      setQrStatus("QR code matched! Unlocking…", "success");

      window.setTimeout(() => {
        closeQrScanner();
        if (isTransitioning) return;
        isTransitioning = true;
        el.stageCard.classList.add("is-unlocking");
        window.setTimeout(() => {
          if (stage.id === TOTAL_STAGES) {
            state.completedTime = Date.now();
            state.currentStage = TOTAL_STAGES + 1;
          } else {
            state.currentStage += 1;
          }
          saveState();
          isTransitioning = false;
          renderView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 420);
      }, 480);
      return true;
    }

    const now = Date.now();
    if (now - qrLastMissAt > 1800) {
      qrLastMissAt = now;
      const preview = trimmed.length > 24 ? `${trimmed.slice(0, 24)}…` : trimmed;
      el.qrViewport.classList.remove("is-success");
      el.qrViewport.classList.add("is-error");
      setQrStatus(`Scanned "${preview}" — not the right passcode.`, "error");
      window.setTimeout(() => {
        if (qrScanActive) {
          el.qrViewport.classList.remove("is-error");
        }
      }, 1200);
    }
    return false;
  }

  async function scanQrFrame() {
    if (!qrScanActive) return;

    const video = el.qrVideo;
    const canvas = el.qrCanvas;
    if (
      !qrBusyDecoding &&
      video &&
      canvas &&
      video.readyState >= video.HAVE_ENOUGH_DATA &&
      video.videoWidth > 0 &&
      video.videoHeight > 0
    ) {
      qrBusyDecoding = true;
      const maxDim = 640;
      const scale = Math.min(1, maxDim / Math.max(video.videoWidth, video.videoHeight));
      canvas.width = Math.round(video.videoWidth * scale);
      canvas.height = Math.round(video.videoHeight * scale);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const decoded = await decodeQrFromCanvas(canvas, ctx);
        if (decoded && qrScanActive) {
          handleQrDecoded(decoded);
        }
      }
      qrBusyDecoding = false;
    }

    if (qrScanActive) {
      qrScanRafId = requestAnimationFrame(scanQrFrame);
    }
  }

  async function openQrScanner() {
    if (!el.qrScannerModal) return;

    el.qrScannerModal.hidden = false;
    el.qrViewport.classList.remove("is-success", "is-error", "is-paused");
    document.body.style.overflow = "hidden";
    qrLastMissAt = 0;

    if (!getQrDetector() && typeof window.jsQR !== "function") {
      el.qrViewport.classList.add("is-paused");
      setQrStatus(
        "QR decoder couldn't load (offline). Check your connection and try again.",
        "error"
      );
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      el.qrViewport.classList.add("is-paused");
      setQrStatus(
        "Live camera isn't available here — tap Scan from Photo below.",
        "error"
      );
      return;
    }

    setQrStatus("Starting camera…");
    try {
      qrStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false
      });
      // Guard in case user closed modal while permission dialog was open
      if (el.qrScannerModal.hidden) {
        stopQrCamera();
        return;
      }
      el.qrVideo.srcObject = qrStream;
      await el.qrVideo.play();
      qrScanActive = true;
      setQrStatus("Line up the assembled QR code inside the frame.");
      qrScanRafId = requestAnimationFrame(scanQrFrame);
    } catch {
      stopQrCamera();
      el.qrViewport.classList.add("is-paused");
      setQrStatus(
        "Camera access was blocked. Allow camera access or tap Scan from Photo.",
        "error"
      );
    }
  }

  async function handleQrFileUpload(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;

    setQrStatus("Reading photo…");
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = objectUrl;
      });

      const canvas = el.qrCanvas;
      const maxDim = 1200;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas unavailable");

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const decoded = await decodeQrFromCanvas(canvas, ctx);
      if (decoded) {
        handleQrDecoded(decoded);
      } else {
        el.qrViewport.classList.add("is-error");
        setQrStatus(
          "No QR code found in that photo. Try brighter light and a flat angle.",
          "error"
        );
      }
    } catch {
      setQrStatus("Couldn't read that image. Please try again.", "error");
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  // ---------------------------------------------------------------------------
  // Admin Panel (passcode-gated jump controls + coloured clue PNG download)
  // ---------------------------------------------------------------------------
  function isAdminUnlocked() {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setAdminUnlocked(unlocked) {
    try {
      if (unlocked) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } else {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }

  function verifyAdminPasscode(rawInput) {
    const encoded = String(config.adminPasscode || "").trim();
    if (!encoded) return false;
    return normalizeAnswer(rawInput) === normalizeAnswer(decodeBase64(encoded));
  }

  function jumpToStep(stageNum, pieceCount) {
    stopConfetti();
    if (stageNum === 0) {
      state.currentStage = 0;
      state.startTime = null;
      state.completedTime = null;
    } else if (stageNum > TOTAL_STAGES) {
      if (!state.startTime) state.startTime = Date.now() - 60000;
      state.completedTime = Date.now();
      state.currentStage = TOTAL_STAGES + 1;
    } else {
      if (!state.startTime) state.startTime = Date.now();
      state.completedTime = null;
      state.currentStage = stageNum;
      if (typeof pieceCount === "number") {
        state.stagePieces[stageNum] = pieceCount;
      }
    }
    saveState();
    closeAdminModal();
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderAdminJumpGrid() {
    if (!el.adminJumpGrid) return;
    el.adminJumpGrid.innerHTML = "";

    const addJumpBtn = (label, stageNum, pieceCount) => {
      const btn = createEl("button", "admin-jump-btn", label);
      btn.type = "button";

      let isCurrent = false;
      if (stageNum === 0 && state.currentStage === 0) {
        isCurrent = true;
      } else if (stageNum > TOTAL_STAGES && state.currentStage > TOTAL_STAGES) {
        isCurrent = true;
      } else if (stageNum === state.currentStage) {
        if (typeof pieceCount === "number") {
          const curPieces = Number(state.stagePieces[stageNum]) || 0;
          isCurrent = curPieces === pieceCount;
        } else {
          isCurrent = true;
        }
      }
      if (isCurrent) btn.classList.add("is-current");

      btn.addEventListener("click", () => jumpToStep(stageNum, pieceCount));
      el.adminJumpGrid.appendChild(btn);
    };

    addJumpBtn("Intro Screen", 0);

    config.stages.forEach((stage) => {
      const pieces = Array.isArray(stage.pieces) ? stage.pieces : [];
      if (pieces.length > 0) {
        pieces.forEach((piece, idx) => {
          addJumpBtn(
            `S${stage.id}: ${piece.label || `Piece ${idx + 1}`}`,
            stage.id,
            idx
          );
        });
        addJumpBtn(`S${stage.id}: QR Scan`, stage.id, pieces.length);
      } else {
        addJumpBtn(
          `S${stage.id}: ${stage.shortLabel || stage.title}`,
          stage.id
        );
      }
    });

    addJumpBtn("Final Reveal", TOTAL_STAGES + 1);
  }

  function renderAdminModalState() {
    const unlocked = isAdminUnlocked();
    if (el.adminLoginForm) el.adminLoginForm.hidden = unlocked;
    if (el.adminControls) el.adminControls.hidden = !unlocked;
    if (el.adminFeedback) {
      el.adminFeedback.textContent = "";
      el.adminFeedback.className = "feedback-message";
    }
    if (el.adminDownloadStatus) el.adminDownloadStatus.textContent = "";
    if (unlocked) {
      renderAdminJumpGrid();
    } else if (el.adminPasscodeInput) {
      el.adminPasscodeInput.value = "";
      el.adminPasscodeInput.classList.remove("is-error");
    }
  }

  function openAdminModal() {
    if (!el.adminModal || !String(config.adminPasscode || "").trim()) return;
    renderAdminModalState();
    el.adminModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (!isAdminUnlocked() && el.adminPasscodeInput) {
      window.setTimeout(() => el.adminPasscodeInput.focus(), 60);
    }
  }

  function closeAdminModal() {
    if (!el.adminModal) return;
    el.adminModal.hidden = true;
    document.body.style.overflow = "";
  }

  function handleAdminLogin(event) {
    event.preventDefault();
    const val = el.adminPasscodeInput.value;
    if (verifyAdminPasscode(val)) {
      setAdminUnlocked(true);
      renderAdminModalState();
      return;
    }
    el.adminPasscodeInput.classList.add("is-error");
    el.adminFeedback.textContent = "Incorrect passcode.";
    el.adminFeedback.className = "feedback-message is-error";
    el.adminInputGroup.classList.remove("is-shaking");
    void el.adminInputGroup.offsetWidth;
    el.adminInputGroup.classList.add("is-shaking");
    el.adminPasscodeInput.focus();
    el.adminPasscodeInput.select();
  }

  function downloadColouredCluesPng() {
    const cleanWord = String(el.adminClueWord.value || "")
      .toUpperCase()
      .replace(/[^A-Z]/g, "");
    const shift = ((parseInt(el.adminClueShift.value, 10) || 0) % 26 + 26) % 26;
    const mode = el.adminClueMode.value || "red";

    if (!cleanWord) {
      el.adminDownloadStatus.textContent = "Enter a final passcode (A–Z letters) first.";
      return;
    }

    const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const encrypted = [...cleanWord].map(
      (ch) => ALPHABET[(ALPHABET.indexOf(ch) + shift + 26) % 26]
    );

    const mulberry32 = (seed) => {
      let a = seed >>> 0;
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    };

    const cols = 2;
    const rows = Math.ceil(encrypted.length / cols);
    const pad = 44;
    const gap = 28;
    const cardW = 540;
    const cardH = 340;
    const sheetW = pad * 2 + cols * cardW + (cols - 1) * gap;
    const sheetH = pad * 2 + 54 + rows * cardH + (rows - 1) * gap;

    const sheet = document.createElement("canvas");
    sheet.width = sheetW;
    sheet.height = sheetH;
    const sctx = sheet.getContext("2d");
    if (!sctx) return;

    sctx.fillStyle = "#ffffff";
    sctx.fillRect(0, 0, sheetW, sheetH);

    // Subtle sheet header
    sctx.fillStyle = "#333333";
    sctx.font = "700 24px Inter, Arial, sans-serif";
    sctx.textAlign = "left";
    sctx.textBaseline = "top";
    sctx.fillText("Stage 4 Coloured Clue Cards", pad, pad);
    sctx.fillStyle = "#777777";
    sctx.font = "500 16px Inter, Arial, sans-serif";
    sctx.textAlign = "right";
    sctx.fillText("Print in colour · cut along dashed lines", sheetW - pad, pad + 5);

    const drawCard = (x, y, idx, letter, filterColor) => {
      const rand = mulberry32(1337 + idx * 97 + shift * 13);
      const isRedLight = filterColor === "red";
      const noisePalette = isRedLight
        ? ["#ff2a2a", "#ff4d5a", "#ff6b6b", "#f03e3e"]
        : ["#00c2d1", "#00d8f0", "#22b8cf", "#15aabf"];
      const secretColor = isRedLight ? "#009fb3" : "#d62839";

      // Dashed cut border
      sctx.save();
      sctx.strokeStyle = "#888888";
      sctx.lineWidth = 2.5;
      sctx.setLineDash([10, 8]);
      sctx.strokeRect(x, y, cardW, cardH);
      sctx.restore();

      // Card label
      sctx.fillStyle = "#444444";
      sctx.font = "700 15px Inter, Arial, sans-serif";
      sctx.textAlign = "left";
      sctx.textBaseline = "top";
      sctx.fillText(`SPOT ${idx + 1}`, x + 18, y + 14);
      sctx.textAlign = "right";
      sctx.fillText(`CARD ${idx + 1} / ${encrypted.length}`, x + cardW - 18, y + 14);

      // Camo box inside card
      const bx = x + 18;
      const by = y + 40;
      const bw = cardW - 36;
      const bh = cardH - 76;

      sctx.save();
      sctx.beginPath();
      sctx.rect(bx, by, bw, bh);
      sctx.clip();

      sctx.fillStyle = "#ffffff";
      sctx.fillRect(bx, by, bw, bh);

      // Hidden letter
      sctx.save();
      sctx.translate(bx + bw / 2 + (rand() - 0.5) * 48, by + bh / 2 + (rand() - 0.5) * 22);
      sctx.rotate((rand() - 0.5) * 0.14);
      sctx.fillStyle = secretColor;
      sctx.font = "800 148px Inter, Arial, sans-serif";
      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      sctx.fillText(letter, 0, 0);
      sctx.restore();

      // Camouflage lines & decoy letters
      for (let i = 0; i < 70; i += 1) {
        sctx.beginPath();
        sctx.strokeStyle = noisePalette[Math.floor(rand() * noisePalette.length)];
        sctx.lineWidth = 2.6 + rand() * 4.2;
        sctx.globalAlpha = 0.74 + rand() * 0.26;
        const x1 = bx + rand() * bw;
        const y1 = by + rand() * bh;
        sctx.moveTo(x1, y1);
        sctx.lineTo(x1 + (rand() - 0.5) * 230, y1 + (rand() - 0.5) * 160);
        sctx.stroke();
      }

      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      for (let i = 0; i < 130; i += 1) {
        const ch = ALPHABET[Math.floor(rand() * ALPHABET.length)];
        sctx.save();
        sctx.translate(bx + rand() * bw, by + rand() * bh);
        sctx.rotate((rand() - 0.5) * 1.4);
        sctx.fillStyle = noisePalette[Math.floor(rand() * noisePalette.length)];
        sctx.globalAlpha = 0.78 + rand() * 0.22;
        sctx.font = `800 ${22 + Math.floor(rand() * 34)}px Inter, Arial, sans-serif`;
        sctx.fillText(ch, 0, 0);
        sctx.restore();
      }

      sctx.restore();

      // Neutral footer hint (doesn't spoil light color)
      sctx.fillStyle = "#666666";
      sctx.font = "500 13px Inter, Arial, sans-serif";
      sctx.textAlign = "center";
      sctx.textBaseline = "bottom";
      sctx.fillText(
        "Try your phone's Color Light in a dim room",
        x + cardW / 2,
        y + cardH - 12
      );
    };

    encrypted.forEach((encChar, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = pad + col * (cardW + gap);
      const y = pad + 54 + row * (cardH + gap);
      const filterColor = mode === "mix" ? (idx % 2 === 0 ? "red" : "cyan") : mode;
      drawCard(x, y, idx, encChar, filterColor);
    });

    const filename = `stage4-clue-cards-${cleanWord.toLowerCase()}.png`;
    const triggerDownload = (href) => {
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      el.adminDownloadStatus.textContent = `Downloaded ${filename} (${encrypted.join(" · ")})`;
    };

    if (typeof sheet.toBlob === "function") {
      sheet.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        triggerDownload(url);
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      }, "image/png");
    } else {
      triggerDownload(sheet.toDataURL("image/png"));
    }
  }

  function resetHunt() {
    stopConfetti();
    stopTimerTicking();
    state = defaultState();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    closeResetModal();
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------------------------------------------------------------------
  // Lightweight Festive Confetti (zero external dependencies)
  // ---------------------------------------------------------------------------
  function stopConfetti() {
    if (confettiAnimationId !== null) {
      cancelAnimationFrame(confettiAnimationId);
      confettiAnimationId = null;
    }
    const ctx = el.confettiCanvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, el.confettiCanvas.width, el.confettiCanvas.height);
    }
  }

  function launchConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stopConfetti();

    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const colors = ["#c93b43", "#2e6f40", "#e5b95c", "#f2f4f7", "#48995e"];
    const pieces = Array.from({ length: 110 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.45,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      color: colors[i % colors.length],
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.2 + Math.random() * 3.6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      opacity: 1
    }));

    const start = performance.now();
    const duration = 4600;

    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.vx *= 0.992;
        p.rot += p.vRot;

        if (elapsed > duration * 0.6) {
          p.opacity = Math.max(0, 1 - (elapsed - duration * 0.6) / (duration * 0.4));
        }

        if (p.opacity > 0 && p.y < canvas.height + 30) {
          alive += 1;
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (alive > 0 && elapsed < duration + 400) {
        confettiAnimationId = requestAnimationFrame(frame);
      } else {
        stopConfetti();
      }
    }

    confettiAnimationId = requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------------------
  // Event Listeners
  // ---------------------------------------------------------------------------
  el.startButton.addEventListener("click", () => {
    state.currentStage = 1;
    state.startTime = Date.now();
    state.completedTime = null;
    saveState();
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  el.passcodeForm.addEventListener("submit", handlePasscodeSubmit);
  el.passcodeInput.addEventListener("input", () => {
    el.passcodeInput.classList.remove("is-error");
    if (el.feedbackMessage.classList.contains("is-error")) {
      el.feedbackMessage.textContent = "";
      el.feedbackMessage.className = "feedback-message";
    }
  });

  el.hintToggleButton.addEventListener("click", handleHintToggleClick);
  el.hintConfirmYes.addEventListener("click", revealNextHint);
  el.hintConfirmNo.addEventListener("click", () => {
    el.hintConfirm.hidden = true;
  });

  el.resetLink.addEventListener("click", openResetModal);
  el.resetConfirm.addEventListener("click", resetHunt);

  document.querySelectorAll("[data-close-reset]").forEach((node) => {
    node.addEventListener("click", closeResetModal);
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((node) => {
    node.addEventListener("click", closeLightbox);
  });

  el.lightboxImage.addEventListener("click", () => {
    el.lightboxImage.classList.toggle("is-zoomed");
  });

  if (el.colorLightClose) {
    el.colorLightClose.addEventListener("click", closeColorLight);
  }

  document.querySelectorAll("[data-light-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const color = btn.getAttribute("data-light-color") || "#ff1a1a";
      const name = btn.getAttribute("data-light-name") || "Color Light";
      el.colorLightModal.style.backgroundColor = color;
      el.colorLightLabel.textContent = name;
      document.querySelectorAll("[data-light-color]").forEach((other) => {
        other.classList.toggle("is-active", other === btn);
      });
    });
  });

  document.querySelectorAll("[data-close-qr-scanner]").forEach((node) => {
    node.addEventListener("click", closeQrScanner);
  });

  if (el.qrFileInput) {
    el.qrFileInput.addEventListener("change", handleQrFileUpload);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && qrStream) {
      closeQrScanner();
    }
  });

  if (el.adminLink) {
    el.adminLink.addEventListener("click", openAdminModal);
  }
  if (el.adminLoginForm) {
    el.adminLoginForm.addEventListener("submit", handleAdminLogin);
  }
  if (el.adminPasscodeInput) {
    el.adminPasscodeInput.addEventListener("input", () => {
      el.adminPasscodeInput.classList.remove("is-error");
      if (el.adminFeedback.classList.contains("is-error")) {
        el.adminFeedback.textContent = "";
        el.adminFeedback.className = "feedback-message";
      }
    });
  }
  if (el.adminDownloadPng) {
    el.adminDownloadPng.addEventListener("click", downloadColouredCluesPng);
  }
  if (el.adminLockBtn) {
    el.adminLockBtn.addEventListener("click", () => {
      setAdminUnlocked(false);
      renderAdminModalState();
      if (el.adminPasscodeInput) el.adminPasscodeInput.focus();
    });
  }
  document.querySelectorAll("[data-close-admin]").forEach((node) => {
    node.addEventListener("click", closeAdminModal);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (el.adminModal && !el.adminModal.hidden) closeAdminModal();
      if (el.qrScannerModal && !el.qrScannerModal.hidden) closeQrScanner();
      if (el.colorLightModal && !el.colorLightModal.hidden) closeColorLight();
      if (!el.lightboxModal.hidden) closeLightbox();
      if (!el.resetModal.hidden) closeResetModal();
    }
  });

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  applyGlobalCopy();
  renderView();
})();
