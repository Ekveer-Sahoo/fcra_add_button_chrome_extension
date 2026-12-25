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

  // Walk up the DOM and make any container that cuts off its content
  // scrollable, so the button below a long list can be reached without
  // spilling the list over the sticky Previous / Save & Next bar.
  function unclip(el) {
    var node = el.parentElement;
    while (node && node !== document.documentElement) {
      var overflowY = window.getComputedStyle(node).overflowY;
      if (
        (overflowY === "hidden" || overflowY === "clip") &&
        node.scrollHeight > node.clientHeight + 1
      ) {
        node.style.setProperty("overflow-y", "auto", "important");
      }
      node = node.parentElement;
    }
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
        bottom: "88px",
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
    var label = disabled
      ? "Add Activity/Project (waiting...)"
      : "+ Add Activity/Project";
    // Only write on change: setting textContent is itself a DOM mutation, and
    // doing it on every tick makes the observer below loop and freeze the tab.
    if (fab.textContent !== label) {
      fab.textContent = label;
      fab.style.opacity = disabled ? "0.6" : "1";
    }
  }

  function tick() {
    var target = findTargetButton();
    if (target) unclip(target);
    ensureFab(target);
  }

  // Batch bursts of page updates into one tick.
  var pending = false;
  var observer = new MutationObserver(function () {
    if (pending) return;
    pending = true;
    setTimeout(function () {
      pending = false;
      tick();
    }, 100);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  tick();
  setInterval(tick, 1200);
})();
