(() => {
  const player = document.querySelector("#media-actividad-secuencia");
  if (!player) return;
  const clips = JSON.parse(player.dataset.playlist || "[]");
  let current = 0;
  player.muted = true;
  player.addEventListener("ended", () => {
    current += 1;
    if (current >= clips.length) return;
    player.src = clips[current];
    player.load();
    player.play().catch(() => {});
  });
})();