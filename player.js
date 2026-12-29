for (const video of document.querySelectorAll('video')) {
  const cover = video.nextElementSibling;
  video.controls = false;
  cover.hidden = false;
  cover.addEventListener('click', () => {
    cover.hidden = true;
    video.controls = true;
    video.focus();
    video.play().catch(() => { video.controls = true; });
  });
  video.addEventListener('play', () => {
    for (const other of document.querySelectorAll('video')) {
      if (other !== video) other.pause();
    }
  });
}
