const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll("[data-nav]");
const sheets = document.querySelectorAll(".sheet");
const toast = document.getElementById("toast");
const privacyOverlay = document.getElementById("privacyOverlay");
const privacyText = document.getElementById("privacyText");

let toastTimer = null;
let recording = false;
let privacy = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 1800);
}

function goTo(screenName) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === screenName);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.nav === screenName);
  });
}

function openSheet(id) {
  const target = document.getElementById(id);
  if (target) target.classList.remove("hidden");
}

function closeSheets() {
  sheets.forEach((sheet) => sheet.classList.add("hidden"));
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-nav]");
  if (nav) {
    goTo(nav.dataset.nav);
  }

  const open = event.target.closest("[data-open]");
  if (open) {
    openSheet(open.dataset.open);
  }

  if (event.target.closest("[data-close]")) {
    closeSheets();
  }

  const toastButton = event.target.closest("[data-toast]");
  if (toastButton) {
    showToast(toastButton.dataset.toast);
  }

  if (event.target.closest("[data-toggle-record]")) {
    recording = !recording;
    event.target.closest("[data-toggle-record]").textContent = recording ? "停止" : "录屏";
    showToast(recording ? "开始录屏，保存到手机相册" : "录屏已保存到手机相册");
  }

  if (event.target.closest("[data-toggle-privacy]")) {
    privacy = !privacy;
    privacyOverlay.classList.toggle("hidden", !privacy);
    privacyText.textContent = privacy ? "已开启" : "未开启";
    showToast(privacy ? "隐私模式已开启" : "隐私模式已关闭");
  }

  if (event.target.classList.contains("sheet")) {
    closeSheets();
  }
});

document.querySelectorAll(".segmented button, .song-grid button, .chip").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.parentElement;
    group.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});
