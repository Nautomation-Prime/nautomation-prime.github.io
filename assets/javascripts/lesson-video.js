/*
  Lesson videos: load the YouTube player only when the visitor presses play
  (see overrides/partials/lesson-video.html). Ctrl/Cmd/Shift-click still
  opens the video on YouTube, as for any link.
*/
document.addEventListener("click", function (event) {
  var cover = event.target.closest(".np-video__cover");
  if (!cover || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();

  var player = document.createElement("iframe");
  player.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(cover.dataset.videoId) + "?autoplay=1&rel=0";
  player.title = cover.dataset.videoTitle;
  player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allowFullscreen = true;
  cover.replaceWith(player);
  player.focus();
});
