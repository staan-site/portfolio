/* ==========================================================================
   Staan.Site — Liquid Glass Interactions, Routing & Quick Editor
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "staan_site_content_v1";
  const TABS = ["home", "photos", "projects"];
  const TAB_TITLES = {
    home: "Home",
    photos: "Photos",
    projects: "Projects"
  };

  /* ------------------------------------------------------------------------
     State Management
     ------------------------------------------------------------------------ */
  const defaultContent = structuredCloneSafe(window.SITE_CONTENT || {});
  let content = loadContent();
  let activeTabIndex = getInitialTabIndex();
  let editorSection = "photos";
  let lastLightboxContext = null;
  let lensAnimatingTimer = null;
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Element Refs
     ------------------------------------------------------------------------ */
  const els = {
    brandName: document.getElementById("brand-name"),
    navAvatarImg: document.getElementById("nav-avatar-img"),
    navAvatarBtn: document.getElementById("nav-avatar-btn"),
    brandLink: document.getElementById("brand-link"),
    contactBtn: document.getElementById("contact-btn"),
    contactBtnLabel: document.getElementById("contact-btn-label"),
    pageHeading: document.getElementById("page-heading"),
    messagesGrid: document.getElementById("messages-grid"),
    photosGrid: document.getElementById("photos-grid"),
    projectsGrid: document.getElementById("projects-grid"),
    panels: TABS.map((name) => document.getElementById(`panel-${name}`)),
    dock: document.getElementById("dock"),
    dockLens: document.getElementById("dock-lens"),
    dockTabs: Array.from(document.querySelectorAll(".dock-tab")),
    templateCard: document.getElementById("showcase-card-template"),
    // Contact modal
    contactModal: document.getElementById("contact-modal"),
    contactClose: document.getElementById("contact-modal-close"),
    contactAvatar: document.getElementById("contact-avatar"),
    contactTitle: document.getElementById("contact-modal-title"),
    contactSubtitle: document.getElementById("contact-modal-subtitle"),
    contactEmail: document.getElementById("contact-email-value"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    contactLinks: document.getElementById("contact-links"),
    // Lightbox modal
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxMedia: document.getElementById("lightbox-media"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxLink: document.getElementById("lightbox-link"),
    lightboxEditBtn: document.getElementById("lightbox-edit-btn"),
    // Quick Editor drawer
    editorFab: document.getElementById("editor-fab"),
    editorDrawer: document.getElementById("editor-drawer"),
    editorClose: document.getElementById("editor-close"),
    editorTabBtns: Array.from(document.querySelectorAll(".editor-tab-btn")),
    editorAddBtn: document.getElementById("editor-add-btn"),
    editorHintsToggle: document.getElementById("editor-hints-toggle"),
    editorList: document.getElementById("editor-list"),
    editorDownloadBtn: document.getElementById("editor-download-btn"),
    editorCopyBtn: document.getElementById("editor-copy-btn"),
    editorResetBtn: document.getElementById("editor-reset-btn"),
    // Toast
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadContent() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          return {
            profile: { ...defaultContent.profile, ...(parsed.profile || {}) },
            messages: Array.isArray(parsed.messages) ? parsed.messages : structuredCloneSafe(defaultContent.messages || []),
            photos: Array.isArray(parsed.photos) ? parsed.photos : structuredCloneSafe(defaultContent.photos || []),
            projects: Array.isArray(parsed.projects) ? parsed.projects : structuredCloneSafe(defaultContent.projects || [])
          };
        }
      }
    } catch (_) {
      // Ignore storage errors (e.g. private mode)
    }
    return structuredCloneSafe(defaultContent);
  }

  function saveContent() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (_) {
      showToast("Browser storage is full — export content.js to save.");
    }
  }

  function isSafeUrl(raw, allowDataImage = false) {
    if (typeof raw !== "string") return false;
    const trimmed = raw.trim();
    if (!trimmed) return false;
    if (allowDataImage && /^data:image\/(png|jpe?g|gif|webp|avif);base64,/i.test(trimmed)) {
      return true;
    }
    if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return true;
    if (trimmed === "#" || /^[./]?[a-zA-Z0-9_\-/]+(\.[a-zA-Z0-9]+)?([?#].*)?$/.test(trimmed)) {
      return !/^javascript:/i.test(trimmed);
    }
    return false;
  }

  function getInitialTabIndex() {
    const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    const idx = TABS.indexOf(hash);
    return idx >= 0 ? idx : 0;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = content.profile || {};
    document.title = p.pageTitle || "Staan.Site";
    els.brandName.textContent = p.siteName || "Staan.Site";
    els.contactBtnLabel.textContent = p.contactButtonLabel || "Contact Me";

    const avatarSrc = isSafeUrl(p.avatar, true) ? p.avatar : "assets/avatar.png";
    els.navAvatarImg.src = avatarSrc;
    els.navAvatarImg.alt = p.avatarAlt || "Stan chibi avatar";
    els.contactAvatar.src = avatarSrc;

    els.contactTitle.textContent = p.contactTitle || "Contact";
    els.contactSubtitle.textContent = p.contactSubtitle || "";
    els.contactEmail.textContent = p.contactEmail || "";

    els.contactLinks.innerHTML = "";
    (p.socialLinks || []).forEach((item) => {
      const a = document.createElement("a");
      a.className = "contact-link-row";
      a.href = isSafeUrl(item.url) ? item.url : "#";
      if (/^https?:\/\//i.test(a.href)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      const label = document.createElement("span");
      label.className = "contact-link-label";
      label.textContent = item.label || "Link";
      const handle = document.createElement("span");
      handle.className = "contact-link-handle";
      handle.textContent = item.handle || "";
      a.append(label, handle);
      els.contactLinks.appendChild(a);
    });
  }

  function renderMessages() {
    els.messagesGrid.innerHTML = "";
    const list = content.messages || [];
    list.forEach((msg, index) => {
      const card = document.createElement("article");
      card.className = "message-card glass-surface";
      card.style.setProperty("--stagger", String(index));

      const iconSlot = document.createElement("div");
      iconSlot.className = "message-icon-slot";

      if (msg.type === "avatar") {
        const img = document.createElement("img");
        img.className = "message-avatar";
        img.src = isSafeUrl(msg.avatar, true) ? msg.avatar : (content.profile?.avatar || "assets/avatar.png");
        img.alt = "";
        iconSlot.appendChild(img);
      } else {
        const mark = document.createElement("span");
        mark.className = "message-alert-mark";
        mark.textContent = "!";
        mark.setAttribute("aria-hidden", "true");
        iconSlot.appendChild(mark);
      }

      const bodyWrap = document.createElement("div");
      bodyWrap.className = "message-content";

      const title = document.createElement("h2");
      title.className = "message-title";
      title.textContent = msg.title || "New message";

      const body = document.createElement("p");
      body.className = "message-body";
      body.textContent = msg.body || "";

      bodyWrap.append(title, body);
      card.append(iconSlot, bodyWrap);
      els.messagesGrid.appendChild(card);
    });
  }

  function renderShowcaseGrid(sectionKey, container) {
    container.innerHTML = "";
    const list = content[sectionKey] || [];
    const showHints = Boolean(content.profile?.showPlaceholderHints);
    const hintText = content.profile?.placeholderHintText || "Add image in content.js or press E";

    list.forEach((item, index) => {
      const fragment = els.templateCard.content.cloneNode(true);
      const article = fragment.querySelector(".showcase-item");
      const frameBtn = fragment.querySelector(".showcase-frame");
      const media = fragment.querySelector(".showcase-media");
      const img = media.querySelector("img");
      const placeholder = media.querySelector(".showcase-placeholder");
      const placeholderText = media.querySelector(".showcase-placeholder-text");
      const captionP = fragment.querySelector(".showcase-caption p");

      article.style.setProperty("--stagger", String(index));
      frameBtn.setAttribute("aria-label", item.title ? `Preview ${item.title}` : `Preview item ${index + 1}`);

      const safeImg = isSafeUrl(item.image, true) ? item.image.trim() : "";
      if (safeImg) {
        img.src = safeImg;
        img.alt = item.alt || item.title || "";
        media.classList.add("has-image");
        img.addEventListener("error", () => {
          media.classList.remove("has-image");
          img.removeAttribute("src");
        });
      } else {
        img.remove();
        placeholderText.textContent = hintText;
        if (!showHints) {
          placeholder.classList.add("is-hidden-hint");
        }
      }

      captionP.textContent = item.caption || "";

      frameBtn.addEventListener("click", () => openLightbox(sectionKey, index));
      container.appendChild(fragment);
    });
  }

  function renderAll() {
    renderProfile();
    renderMessages();
    renderShowcaseGrid("photos", els.photosGrid);
    renderShowcaseGrid("projects", els.projectsGrid);
    els.editorHintsToggle.checked = Boolean(content.profile?.showPlaceholderHints);
    if (!els.editorDrawer.hidden) {
      renderEditorList();
    }
    bindGlassTiltAndSheen();
  }

  /* ------------------------------------------------------------------------
     Tab Navigation & Liquid Glass Sliding Dock Lens
     ------------------------------------------------------------------------ */
  function moveLensToSlot(slotPercent, scaleX = 1, scaleY = 1, instant = false) {
    if (instant) {
      els.dockLens.classList.add("is-dragging");
    }
    els.dockLens.style.transform = `translate3d(${slotPercent}%, 0, 0) scaleX(${scaleX}) scaleY(${scaleY})`;
    if (instant) {
      requestAnimationFrame(() => els.dockLens.classList.remove("is-dragging"));
    }
  }

  function triggerLiquidLensBounce(fromIdx, toIdx) {
    const distance = Math.abs(toIdx - fromIdx);
    const stretch = Math.min(1.22, 1.09 + distance * 0.06);
    const squash = 0.93;

    els.dockLens.classList.remove("is-glinting");
    void els.dockLens.offsetWidth;
    els.dockLens.classList.add("is-glinting");

    // Mid-flight stretch toward destination slot
    const midpointPercent = ((fromIdx + toIdx) / 2) * 100;
    els.dockLens.style.transition = "transform 0.2s cubic-bezier(0.32, 0.72, 0.35, 1)";
    els.dockLens.style.transform = `translate3d(${midpointPercent}%, 0, 0) scaleX(${stretch}) scaleY(${squash})`;

    clearTimeout(lensAnimatingTimer);
    lensAnimatingTimer = setTimeout(() => {
      els.dockLens.style.transition = "transform 0.54s cubic-bezier(0.32, 1.38, 0.56, 1)";
      els.dockLens.style.transform = `translate3d(${toIdx * 100}%, 0, 0) scaleX(1) scaleY(1)`;
    }, 115);
  }

  function setActiveTab(nextIndex, { animate = true, updateHash = true } = {}) {
    const clamped = Math.max(0, Math.min(TABS.length - 1, nextIndex));
    const prevIndex = activeTabIndex;
    activeTabIndex = clamped;

    const tabName = TABS[clamped];
    els.pageHeading.textContent = `${content.profile?.siteName || "Staan.Site"} — ${TAB_TITLES[tabName]}`;

    els.dockTabs.forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (updateHash) {
      const newHash = `#${tabName}`;
      if (window.location.hash !== newHash) {
        history.replaceState(null, "", newHash);
      }
    }

    if (!animate || prevIndex === clamped) {
      els.panels.forEach((panel, i) => {
        panel.hidden = i !== clamped;
        panel.className = `tab-panel${i === clamped ? " is-active" : ""}`;
      });
      moveLensToSlot(clamped * 100, 1, 1, !animate);
      return;
    }

    triggerLiquidLensBounce(prevIndex, clamped);

    const directionForward = clamped > prevIndex;
    const outPanel = els.panels[prevIndex];
    const inPanel = els.panels[clamped];

    els.panels.forEach((panel, i) => {
      if (i !== prevIndex && i !== clamped) {
        panel.hidden = true;
        panel.className = "tab-panel";
      }
    });

    outPanel.className = `tab-panel ${directionForward ? "is-exiting-left" : "is-exiting-right"}`;
    inPanel.hidden = false;
    inPanel.className = `tab-panel is-active ${directionForward ? "is-entering-right" : "is-entering-left"}`;

    // Re-trigger staggered pop on incoming cards
    inPanel.querySelectorAll(".message-card, .showcase-item").forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });

    setTimeout(() => {
      if (activeTabIndex !== prevIndex) {
        outPanel.hidden = true;
        outPanel.className = "tab-panel";
      }
    }, 300);
  }

  /* Interactive pointer drag on the bottom Liquid Glass dock */
  function setupDockDrag() {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let pointerId = null;

    els.dock.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      pointerId = e.pointerId;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) < 7 && !moved) return;

      moved = true;
      clearTimeout(lensAnimatingTimer);
      els.dockLens.classList.add("is-dragging");

      const rect = els.dock.getBoundingClientRect();
      const innerWidth = rect.width - 8;
      const slotWidth = innerWidth / 3;
      const rawSlot = (e.clientX - rect.left - 4 - slotWidth / 2) / slotWidth;

      // Rubber-band slightly past ends like iOS Liquid Glass
      let slot = rawSlot;
      if (slot < 0) slot = rawSlot * 0.22;
      if (slot > 2) slot = 2 + (rawSlot - 2) * 0.22;

      els.dockLens.style.transform = `translate3d(${slot * 100}%, 0, 0) scaleX(1.09) scaleY(0.95)`;
    });

    const endDrag = (e) => {
      if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      dragging = false;
      els.dockLens.classList.remove("is-dragging");

      if (moved) {
        const rect = els.dock.getBoundingClientRect();
        const innerWidth = rect.width - 8;
        const slotWidth = innerWidth / 3;
        const nearest = Math.round((e.clientX - rect.left - 4 - slotWidth / 2) / slotWidth);
        const target = Math.max(0, Math.min(2, nearest));
        setActiveTab(target);
        if (target === activeTabIndex) {
          els.dockLens.style.transition = "transform 0.45s cubic-bezier(0.32, 1.38, 0.56, 1)";
          els.dockLens.style.transform = `translate3d(${target * 100}%, 0, 0) scaleX(1) scaleY(1)`;
        }
      }
      pointerId = null;
    };

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
  }

  /* ------------------------------------------------------------------------
     Cursor-Reactive Specular Sheen & Subtle 3D Liquid Tilt
     ------------------------------------------------------------------------ */
  function bindGlassTiltAndSheen() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const surfaces = document.querySelectorAll(".glass-surface");

    surfaces.forEach((surface) => {
      if (surface.dataset.sheenBound === "1") return;
      surface.dataset.sheenBound = "1";

      const isTiltable = surface.matches(".message-card, .showcase-frame");

      surface.addEventListener("pointermove", (e) => {
        const rect = surface.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        surface.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        surface.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        surface.style.setProperty("--sheen-opacity", "0.9");

        if (isTiltable && !prefersReduced && e.pointerType === "mouse") {
          const rx = (0.5 - y) * 3.8;
          const ry = (x - 0.5) * 3.8;
          surface.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
          surface.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        }
      });

      surface.addEventListener("pointerleave", () => {
        surface.style.setProperty("--sheen-opacity", "0.52");
        if (isTiltable) {
          surface.style.setProperty("--rx", "0deg");
          surface.style.setProperty("--ry", "0deg");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modals: Contact & Lightbox
     ------------------------------------------------------------------------ */
  function openModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (els.contactModal.hidden && els.lightboxModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  function openLightbox(sectionKey, index) {
    const item = (content[sectionKey] || [])[index];
    if (!item) return;
    lastLightboxContext = { sectionKey, index };

    els.lightboxMedia.innerHTML = "";
    const safeImg = isSafeUrl(item.image, true) ? item.image.trim() : "";
    if (safeImg) {
      const img = document.createElement("img");
      img.src = safeImg;
      img.alt = item.alt || item.title || "";
      els.lightboxMedia.appendChild(img);
    } else {
      const emptyNote = document.createElement("span");
      emptyNote.textContent = "No image set yet — click Edit Card to add one.";
      emptyNote.style.fontSize = "0.9rem";
      emptyNote.style.fontWeight = "500";
      els.lightboxMedia.appendChild(emptyNote);
    }

    els.lightboxTitle.textContent = item.title || `${sectionKey === "photos" ? "Photo" : "Project"} ${index + 1}`;
    els.lightboxCaption.textContent = item.caption || "";

    if (isSafeUrl(item.link) && item.link.trim() !== "#") {
      els.lightboxLink.href = item.link.trim();
      els.lightboxLink.hidden = false;
    } else {
      els.lightboxLink.hidden = true;
    }

    openModal(els.lightboxModal);
  }

  /* ------------------------------------------------------------------------
     Quick Editor Drawer (easy visual way to edit Tab 2, Tab 3, and Tab 1)
     ------------------------------------------------------------------------ */
  function openEditor(section) {
    if (section) editorSection = section;
    els.editorTabBtns.forEach((b) => {
      b.classList.toggle("is-active", b.dataset.editorSection === editorSection);
    });
    els.editorDrawer.hidden = false;
    renderEditorList();
  }

  function closeEditor() {
    els.editorDrawer.hidden = true;
  }

  function renderEditorList() {
    els.editorList.innerHTML = "";
    const list = content[editorSection] || [];

    list.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "editor-item";

      const head = document.createElement("div");
      head.className = "editor-item-head";

      const badge = document.createElement("span");
      badge.className = "editor-item-badge";
      badge.textContent =
        editorSection === "messages"
          ? `Message ${index + 1}`
          : `${editorSection === "photos" ? "Photo" : "Project"} ${index + 1}`;

      const actions = document.createElement("div");
      actions.className = "editor-item-actions";

      const upBtn = makeMiniBtn("↑", "Move up", () => moveItem(index, -1), index === 0);
      const downBtn = makeMiniBtn("↓", "Move down", () => moveItem(index, 1), index === list.length - 1);
      const delBtn = makeMiniBtn("×", "Delete card", () => deleteItem(index), false, true);

      actions.append(upBtn, downBtn, delBtn);
      head.append(badge, actions);
      card.appendChild(head);

      if (editorSection === "messages") {
        card.appendChild(
          makeSelectField("Icon Type", item.type || "alert", [
            { value: "avatar", label: "Stan Avatar" },
            { value: "alert", label: "Exclamation (!)" }
          ], (val) => {
            item.type = val;
            onContentMutated(false);
          })
        );
        card.appendChild(
          makeTextField("Title", item.title || "", "New message from...", (val) => {
            item.title = val;
            onContentMutated(false);
          })
        );
        card.appendChild(
          makeTextareaField("Message Body", item.body || "", "Write message text...", 3, (val) => {
            item.body = val;
            onContentMutated(false);
          })
        );
      } else {
        card.appendChild(
          makeTextField("Title (for preview)", item.title || "", "e.g. NetReach", (val) => {
            item.title = val;
            onContentMutated(false);
          })
        );
        card.appendChild(makeImageField(item, index));
        card.appendChild(
          makeTextareaField("Caption (shown under card)", item.caption || "", "Two short lines look best...", 2, (val) => {
            item.caption = val;
            onContentMutated(false);
          })
        );
        card.appendChild(
          makeTextField("Optional Link URL", item.link || "", "https://...", (val) => {
            item.link = val;
            onContentMutated(false);
          })
        );
      }

      els.editorList.appendChild(card);
    });
  }

  function makeMiniBtn(label, title, onClick, disabled = false, danger = false) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `icon-mini-btn${danger ? " icon-mini-btn--danger" : ""}`;
    btn.textContent = label;
    btn.title = title;
    btn.setAttribute("aria-label", title);
    btn.disabled = disabled;
    btn.style.opacity = disabled ? "0.35" : "1";
    btn.addEventListener("click", onClick);
    return btn;
  }

  function makeTextField(labelText, value, placeholder, onChange) {
    const wrap = document.createElement("label");
    wrap.className = "editor-field";
    const span = document.createElement("span");
    span.textContent = labelText;
    const input = document.createElement("input");
    input.type = "text";
    input.value = value;
    input.placeholder = placeholder;
    input.addEventListener("input", () => onChange(input.value));
    wrap.append(span, input);
    return wrap;
  }

  function makeTextareaField(labelText, value, placeholder, rows, onChange) {
    const wrap = document.createElement("label");
    wrap.className = "editor-field";
    const span = document.createElement("span");
    span.textContent = labelText;
    const textarea = document.createElement("textarea");
    textarea.rows = rows;
    textarea.value = value;
    textarea.placeholder = placeholder;
    textarea.addEventListener("input", () => onChange(textarea.value));
    wrap.append(span, textarea);
    return wrap;
  }

  function makeSelectField(labelText, value, options, onChange) {
    const wrap = document.createElement("label");
    wrap.className = "editor-field";
    const span = document.createElement("span");
    span.textContent = labelText;
    const select = document.createElement("select");
    options.forEach((opt) => {
      const o = document.createElement("option");
      o.value = opt.value;
      o.textContent = opt.label;
      if (opt.value === value) o.selected = true;
      select.appendChild(o);
    });
    select.addEventListener("change", () => onChange(select.value));
    wrap.append(span, select);
    return wrap;
  }

  function makeImageField(item) {
    const wrap = document.createElement("div");
    wrap.className = "editor-field";
    const span = document.createElement("span");
    span.textContent = "Image Path, URL, or Upload";

    const row = document.createElement("div");
    row.className = "editor-upload-row";

    const input = document.createElement("input");
    input.type = "text";
    input.value = item.image && item.image.startsWith("data:image/") ? "" : (item.image || "");
    input.placeholder = item.image && item.image.startsWith("data:image/")
      ? "Local image loaded (clear to reset)"
      : "assets/photo.jpg or https://...";
    input.addEventListener("input", () => {
      item.image = input.value.trim();
      onContentMutated(false);
    });

    const fileLabel = document.createElement("label");
    fileLabel.className = "file-btn";
    fileLabel.textContent = "Upload";
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          item.image = reader.result;
          input.value = "";
          input.placeholder = `Loaded: ${file.name}`;
          onContentMutated(false);
          showToast(`Previewed ${file.name}`);
        }
      };
      reader.readAsDataURL(file);
    });

    fileLabel.appendChild(fileInput);
    row.append(input, fileLabel);
    wrap.append(span, row);
    return wrap;
  }

  function addItem() {
    const arr = content[editorSection] || (content[editorSection] = []);
    const num = arr.length + 1;
    if (editorSection === "messages") {
      arr.push({
        id: `msg-${Date.now()}`,
        type: "alert",
        title: `New message ${num}`,
        body: "Write your message here."
      });
    } else {
      const singular = editorSection === "photos" ? "Photo" : "Project";
      arr.push({
        id: `${editorSection.slice(0, -1)}-${Date.now()}`,
        image: "",
        alt: `${singular} placeholder ${num}`,
        title: `${singular} ${num}`,
        caption: "Lorem Ipsum dolor sit amet\nmollit anim id est laborum",
        link: ""
      });
    }
    onContentMutated(true);
    // Switch main view so user sees the newly added placeholder right away
    const targetTabIdx = editorSection === "messages" ? 0 : editorSection === "photos" ? 1 : 2;
    if (activeTabIndex !== targetTabIdx) setActiveTab(targetTabIdx);
    showToast("Added new placeholder card");
  }

  function moveItem(index, delta) {
    const arr = content[editorSection];
    const next = index + delta;
    if (!arr || next < 0 || next >= arr.length) return;
    [arr[index], arr[next]] = [arr[next], arr[index]];
    onContentMutated(true);
  }

  function deleteItem(index) {
    const arr = content[editorSection];
    if (!arr) return;
    arr.splice(index, 1);
    onContentMutated(true);
    showToast("Removed card");
  }

  function onContentMutated(rerenderEditor) {
    saveContent();
    renderProfile();
    renderMessages();
    renderShowcaseGrid("photos", els.photosGrid);
    renderShowcaseGrid("projects", els.projectsGrid);
    bindGlassTiltAndSheen();
    if (rerenderEditor) renderEditorList();
  }

  function buildContentJsString() {
    const serialized = JSON.stringify(content, null, 2);
    return `/* ==========================================================================
   Staan.Site — Easy Site Content & Placeholder Config
   Generated by the built-in Quick Editor. Replace content.js in your repo.
   Note: For best GitHub performance, save images inside assets/ and set
   "image": "assets/your-file.jpg" instead of large base64 data URIs.
   ========================================================================== */

window.SITE_CONTENT = ${serialized};
`;
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Dock tab clicks
    els.dockTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveTab(Number(btn.dataset.index));
      });
    });

    // Brand & Avatar navigate home
    els.brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      setActiveTab(0);
    });
    els.navAvatarBtn.addEventListener("click", () => setActiveTab(0));

    // Contact modal
    els.contactBtn.addEventListener("click", () => openModal(els.contactModal));
    els.contactClose.addEventListener("click", () => closeModal(els.contactModal));
    els.copyEmailBtn.addEventListener("click", async () => {
      const email = content.profile?.contactEmail || "";
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch (_) {
        showToast(email);
      }
    });

    // Lightbox modal
    els.lightboxClose.addEventListener("click", () => closeModal(els.lightboxModal));
    els.lightboxEditBtn.addEventListener("click", () => {
      closeModal(els.lightboxModal);
      openEditor(lastLightboxContext ? lastLightboxContext.sectionKey : "photos");
    });

    // Backdrop clicks close modals
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const target = document.getElementById(el.dataset.closeModal);
        if (target) closeModal(target);
      });
    });

    // Quick Editor controls
    els.editorFab.addEventListener("click", () => {
      if (els.editorDrawer.hidden) {
        const map = ["messages", "photos", "projects"];
        openEditor(map[activeTabIndex] || "photos");
      } else {
        closeEditor();
      }
    });
    els.editorClose.addEventListener("click", closeEditor);
    els.editorTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        editorSection = btn.dataset.editorSection;
        els.editorTabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderEditorList();
        const targetIdx = editorSection === "messages" ? 0 : editorSection === "photos" ? 1 : 2;
        if (activeTabIndex !== targetIdx) setActiveTab(targetIdx);
      });
    });
    els.editorAddBtn.addEventListener("click", addItem);
    els.editorHintsToggle.addEventListener("change", () => {
      content.profile.showPlaceholderHints = els.editorHintsToggle.checked;
      onContentMutated(false);
    });

    els.editorDownloadBtn.addEventListener("click", () => {
      const blob = new Blob([buildContentJsString()], { type: "application/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "content.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded content.js");
    });

    els.editorCopyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(buildContentJsString());
        showToast("Copied content.js to clipboard");
      } catch (_) {
        showToast("Could not access clipboard — use Download instead");
      }
    });

    els.editorResetBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      content = structuredCloneSafe(defaultContent);
      renderAll();
      showToast("Reset to content.js defaults");
    });

    // Keyboard shortcuts (Escape closes overlays, E toggles editor, 1/2/3 & arrows switch tabs)
    window.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.key === "Escape") {
        if (!els.lightboxModal.hidden) return closeModal(els.lightboxModal);
        if (!els.contactModal.hidden) return closeModal(els.contactModal);
        if (!els.editorDrawer.hidden) return closeEditor();
      }
      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.toLowerCase() === "e") {
        if (els.editorDrawer.hidden) {
          const map = ["messages", "photos", "projects"];
          openEditor(map[activeTabIndex] || "photos");
        } else {
          closeEditor();
        }
      } else if (e.key === "1") {
        setActiveTab(0);
      } else if (e.key === "2") {
        setActiveTab(1);
      } else if (e.key === "3") {
        setActiveTab(2);
      } else if (e.key === "ArrowRight") {
        setActiveTab((activeTabIndex + 1) % TABS.length);
      } else if (e.key === "ArrowLeft") {
        setActiveTab((activeTabIndex + TABS.length - 1) % TABS.length);
      }
    });

    window.addEventListener("hashchange", () => {
      setActiveTab(getInitialTabIndex(), { updateHash: false });
    });

    setupDockDrag();
  }

  /* Init */
  renderAll();
  setActiveTab(activeTabIndex, { animate: false, updateHash: false });
  bindEvents();
})();
