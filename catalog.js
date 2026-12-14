const archiveTitles = [
"من باهات قهرم","لیدوکائین","رفتم که رفتم","آهنگ چهارم","آهنگ پنجم",
"آهنگ ششم","آهنگ هفتم","آهنگ هشتم","آهنگ نهم"
];
const grid = document.getElementById("allSongsGrid");
archiveTitles.forEach((title, index) => {
  const number = index + 1;
  const card = document.createElement("a");
  card.className = `music-card cover-card cover-${number}`;
  card.href = `song.html?id=song${number}`;
  card.setAttribute("aria-label", title);
  const cover = document.createElement("span");
  cover.className = "cover-image";
  cover.setAttribute("role", "img");
  cover.setAttribute("aria-label", `کاور ${title}`);
  card.appendChild(cover);
  grid.appendChild(card);
});
