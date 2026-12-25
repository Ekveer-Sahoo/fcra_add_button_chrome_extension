(function () {
  "use strict";

  var BUTTON_HINTS = [
    "add detail of activity",
    "add detail of activity/project",
  ];
  var FAB_ID = "fcra-fix-fab";

  function matchesTarget(el) {
    var text = (el.innerText || el.value || el.textContent || "").trim().toLowerCase();
    if (!text) return false;
    for (var i = 0; i < BUTTON_HINTS.length; i++) {
      if (text.indexOf(BUTTON_HINTS[i]) !== -1) return true;
    }
    return false;
  }

  function findTargetButton() {
    var candidates = document.querySelectorAll(
      'button, a.btn, input[type="button"], input[type="submit"]'
    );
    for (var i = 0; i < candidates.length; i++) {
      if (matchesTarget(candidates[i])) return candidates[i];
    }
    return null;
  }

  function isDisabled(el) {
    return !!(el.disabled || el.getAttribute("aria-disabled") === "true");
  }

  // Walk up the DOM and strip any clipping (overflow/max-height) that could
  // be hiding the button below a long list, and force the button itself to
  // be visible, on top, and interactive.
  function unclip(el) {
    var node = el.parentElement;
    var depth = 0;
    while (node && depth < 15) {
      var style = window.getComputedStyle(node);
      if (style.overflow === "hidden" || style.overflowY === "hidden") {
        node.style.setProperty("overflow", "visible", "important");
        node.style.setProperty("overflow-y", "visible", "important");
      }
      if (style.maxHeight && style.maxHeight !== "none") {
        node.style.setProperty("max-height", "none", "important");
      }
      node = node.parentElement;
      depth++;
    }
    el.style.setProperty("display", "inline-block", "important");
    el.style.setProperty("visibility", "visible", "important");
    el.style.setProperty("opacity", "1", "important");
    el.style.setProperty("pointer-events", "auto", "important");
    if (window.getComputedStyle(el).position === "static") {
      el.style.setProperty("position", "relative", "important");
    }
    el.style.setProperty("z-index", "2147483647", "important");
  }

  function ensureFab(target) {
    var fab = document.getElementById(FAB_ID);

    if (!target) {
      if (fab) fab.remove();
      return;
    }

    if (!fab) {
      fab = document.createElement("button");
      fab.id = FAB_ID;
      fab.type = "button";
      Object.assign(fab.style, {
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: "2147483647",
        padding: "12px 20px",
        background: "#0b3d91",
        color: "#fff",
        border: "none",
        borderRadius: "999px",
        boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        fontFamily: "Arial, sans-serif",
      });
      fab.addEventListener("click", function () {
        var btn = findTargetButton();
        if (!btn) return;
        unclip(btn);
        btn.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(function () {
          if (!isDisabled(btn)) btn.click();
        }, 300);
      });
      document.body.appendChild(fab);
    }

    var disabled = isDisabled(target);
    fab.textContent = disabled
      ? "Add Activity/Project (waiting...)"
      : "+ Add Activity/Project";
    fab.style.opacity = disabled ? "0.6" : "1";
  }

  function tick() {
    var target = findTargetButton();
    if (target) unclip(target);
    ensureFab(target);
  }

  var observer = new MutationObserver(function () {
    tick();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  tick();
  setInterval(tick, 1200);
})();
