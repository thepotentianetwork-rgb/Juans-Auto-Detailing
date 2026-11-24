// Winter drop-off notice for Juan's Auto Detailing.
// Dismissed state is remembered for 3 days in localStorage.
(function () {
  var STORAGE_KEY = "juans-winter-dropoff-notice-v1";
  var DISMISS_MS = 3 * 24 * 60 * 60 * 1000;
  var BOOK_URL = "https://portal.potentianetwork.com/crm/juans-auto-detailing/portal";
  var DROPOFF_NOTE = "Drop-off in Tremonton, UT. Juan will confirm and send you the exact address after you book.";

  function dismissed() {
    try {
      var until = parseInt(localStorage.getItem(STORAGE_KEY) || "", 10);
      return !!until && Date.now() < until;
    } catch (e) {
      return false;
    }
  }

  function remember() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now() + DISMISS_MS));
    } catch (e) { /* private mode, etc. */ }
  }

  if (dismissed()) return;

  var overlay = document.createElement("div");
  overlay.className = "winter-notice-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "winterNoticeTitle");
  overlay.setAttribute("aria-describedby", "winterNoticeBody");
  overlay.innerHTML =
    '<div class="winter-notice-card">' +
      '<button type="button" class="winter-notice-close" aria-label="Close notice">&times;</button>' +
      '<p class="winter-notice-kicker">Winter update</p>' +
      '<h2 class="winter-notice-title" id="winterNoticeTitle">Drop-off only this season</h2>' +
      '<p class="winter-notice-body" id="winterNoticeBody">From now through the cold season, we&rsquo;re doing drop-off service only &mdash; no mobile detailing for now. Book your drop-off below!</p>' +
      '<p class="winter-notice-address">' + DROPOFF_NOTE + "</p>" +
      '<div class="winter-notice-actions">' +
        '<a class="winter-notice-cta" href="' + BOOK_URL + '">Book your drop-off</a>' +
        '<button type="button" class="winter-notice-dismiss">Got it</button>' +
      "</div>" +
    "</div>";

  var previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  document.body.appendChild(overlay);

  function close() {
    remember();
    overlay.remove();
    document.body.style.overflow = previousOverflow;
    document.removeEventListener("keydown", onKey);
  }

  function onKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  }

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) close();
  });
  overlay.querySelector(".winter-notice-close").addEventListener("click", close);
  overlay.querySelector(".winter-notice-dismiss").addEventListener("click", close);
  document.addEventListener("keydown", onKey);

  var closeBtn = overlay.querySelector(".winter-notice-close");
  if (closeBtn && closeBtn.focus) closeBtn.focus();
})();
