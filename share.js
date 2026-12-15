(() => {
  function homeUrl() {
    try {
      const u = new URL(location.href);
      u.hash = "";
      u.search = "";
      if (/howto\.html$/i.test(u.pathname)) {
        u.pathname = u.pathname.replace(/howto\.html$/i, "index.html");
      }
      return u.href;
    } catch (_) {
      return String(location.href || "").split("#")[0];
    }
  }

  function showShareToast(message) {
    let el = document.getElementById("wrShareToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "wrShareToast";
      el.setAttribute("role", "status");
      el.style.cssText = [
        "position:fixed",
        "left:50%",
        "bottom:calc(5.5rem + env(safe-area-inset-bottom,0px))",
        "transform:translateX(-50%)",
        "z-index:9999",
        "max-width:90vw",
        "padding:0.55rem 0.9rem",
        "border-radius:999px",
        "border:1px solid rgba(43,45,47,0.14)",
        "background:#111",
        "color:#fff",
        "font:600 0.82rem/1.3 system-ui,sans-serif",
        "box-shadow:0 4px 16px rgba(0,0,0,0.2)",
        "pointer-events:none",
        "opacity:0",
        "transition:opacity 160ms ease",
      ].join(";");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.style.opacity = "1";
    clearTimeout(showShareToast._t);
    showShareToast._t = setTimeout(() => {
      el.style.opacity = "0";
    }, 1800);
  }

  async function copyText(text) {
    if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;";
    document.body.appendChild(ta);
    const sel = document.getSelection();
    const range = document.createRange();
    range.selectNodeContents(ta);
    sel.removeAllRanges();
    sel.addRange(range);
    ta.setSelectionRange(0, ta.value.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    sel.removeAllRanges();
    ta.remove();
    return ok;
  }

  function markCopied(btn, msg, pack) {
    showShareToast(msg);
    if (!btn) return;
    const prev = btn.getAttribute("aria-label") || "Share";
    btn.setAttribute("aria-label", msg);
    btn.title = msg;
    setTimeout(() => {
      btn.setAttribute("aria-label", (pack && pack.share) || prev);
      btn.title = (pack && pack.share) || prev;
    }, 1400);
  }

  async function shareWindowRunner(btn) {
    const pack = window.__wrI18n || {};
    const text = pack.shareText || "Look at that runner racing past the window!";
    const url = homeUrl();
    const payload = `${text} ${url}`;
    const copiedMsg = pack.shareCopied || "Link copied";

    try {
      if (typeof navigator.share === "function") {
        // Prefer a single text field — some browsers error on text+url together
        const data = { title: "Window Runner", text: payload };
        let okToShare = true;
        try {
          if (typeof navigator.canShare === "function") {
            okToShare = navigator.canShare(data);
          }
        } catch (_) {
          okToShare = true;
        }
        if (okToShare) {
          try {
            await navigator.share(data);
            return true;
          } catch (err) {
            if (err && err.name === "AbortError") return false;
            // fall through to copy on TypeError / NotAllowedError / DataError
          }
        }
      }
    } catch (_) {
      /* ignore and copy */
    }

    try {
      if (await copyText(payload)) {
        markCopied(btn, copiedMsg, pack);
        return true;
      }
    } catch (_) {
      /* ignore */
    }

    // Visible fallback without window.prompt (can throw / look like an error)
    showShareToast(url);
    try {
      window.alert(`${copiedMsg}\n\n${payload}`);
    } catch (_) { /* ignore */ }
    return false;
  }

  function bindShareButtons() {
    document.querySelectorAll("[data-share], #shareBtn").forEach((btn) => {
      if (btn.dataset.shareBound === "1") return;
      btn.dataset.shareBound = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        Promise.resolve(shareWindowRunner(btn)).catch(() => {
          try {
            showShareToast(homeUrl());
          } catch (_) { /* never throw from click */ }
        });
      });
    });
  }

  window.__shareWindowRunner = shareWindowRunner;
  window.__bindShareButtons = bindShareButtons;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindShareButtons);
  } else {
    bindShareButtons();
  }
})();
