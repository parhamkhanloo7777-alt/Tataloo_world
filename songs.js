/*
  اطلاعات آهنگ‌ها را اینجا ویرایش کن.
  برای هر آهنگ، کاور را در assets و فایل‌های صوتی مجاز را در media قرار بده.
*/
const songs = {
  song1: {
    title: "من باهات قهرم",
    cover: "assets/tataloo-1.jpg",
    stream: "music/من باهات قهرم/man bahat ghahram.mp3",
    mp3_320: "music/من باهات قهرم//Man Bahat Ghahram.mp3",
    mp3_128: "music/من باهات قهرم//Man Bahat Ghahram128.mp3"
  },
  song2: {
    title: "لیدوکائین",
    cover: "assets/tataloo-2.jpg",
    stream: "music/لیدوکائین/Lidocaine320.mp3",
    mp3_320: "music/لیدوکائین/Lidocaine320.mp3",
    mp3_128: "music/لیدوکائین/Lidocaine128.mp3"
  },
  song3: {
    title: "رفتم که رفتم",
    cover: "assets/tataloo-3.jpg",
    stream: "music/رفتم که رفتم/Raftam Ke Raftam320.mp3",
    mp3_320: "music/رفتم که رفتم/Raftam Ke Raftam320.mp3",
    mp3_128: "music/رفتم که رفتم/Raftam Ke Raftam128.mp3"
  },
  song4: {
    title: "الله",
    cover: "assets/tataloo-4.jpg",
    stream: "music/الله/allah320.mp3",
    mp3_320: "music/الله/allah320.mp3",
    mp3_128: "music/الله/allah128.mp3"
  },
  song5: {
    title: "من اولی نبودم ولی اخریشم",
    cover: "assets/tataloo-5.jpg",
    stream: "music/من اولی نبودم ولی اخریشم/Man Avali Naboodam Vali Akharisham320.mp3",
    mp3_320: "music/من اولی نبودم ولی اخریشم/Man Avali Naboodam Vali Akharisham320.mp3",
    mp3_128: "music/من اولی نبودم ولی اخریشم/Man Avali Naboodam Vali Akharisham128.mp3"
  },
  song6: {
    title: "میخوام",
    cover: "assets/tataloo-6.jpg",
    stream: "music/میخوام/mikham320.mp3",
    mp3_320: "music/میخوام/mikham320.mp3",
    mp3_128: "music/میخوام/mikham128.mp3"
  },
  song7: {
    title: "عجب",
    cover: "assets/tataloo-7.jpg",
    stream: "music/عجب/ajab320.mp3",
    mp3_320: "music/عجب/ajab320.mp3",
    mp3_128: "music/عجب/ajab128.mp3"
  },
  song8: {
    title: "بچه های کار",
    cover: "assets/tataloo-8.jpg",
    stream: "music/بچه های کار/Bachehaye Kar320.mp3",
    mp3_320: "music/بچه های کار/Bachehaye Kar320.mp3",
    mp3_128: "music/بچه های کار/Bachehaye Kar128.mp3"
  },
  song9: {
    title: "الو3 ",
    cover: "assets/tataloo-9.jpg",
    stream: "music/الو3/alo 3-320.mp3",
    mp3_320: "music/الو3/alo 3-320.mp3",
    mp3_128: "music/الو3/alo 3-128.mp3"
  }
};

const params = new URLSearchParams(window.location.search);
const songId = params.get("id");
const song = songs[songId];

const titleEl = document.getElementById("songTitle");
const coverEl = document.getElementById("songCover");
const audioEl = document.getElementById("songAudio");
const messageEl = document.getElementById("playerMessage");

if (!song) {
  titleEl.textContent = "آهنگ پیدا نشد";
  messageEl.textContent = "این آهنگ در آرشیو ثبت نشده است.";
  document.querySelector(".download-area").hidden = true;
} else {
  document.title = `${song.title} | TATALOO WORLD`;
  titleEl.textContent = song.title;
  if (song.cover) coverEl.innerHTML = `<img src="${song.cover}" alt="کاور ${song.title}" onerror="this.remove()">`;
  if (song.stream) {
    audioEl.src = song.stream;
    audioEl.load();
    messageEl.textContent = "برای پخش آنلاین، دکمه پخش را بزن.";
  }
  setDownload("download320", song.mp3_320);
  setDownload("download128", song.mp3_128);
}
function setDownload(id, path) {
  const link = document.getElementById(id);
  if (path) {
    link.href = path;
    link.classList.remove("disabled");
    link.setAttribute("download", "");
  } else {
    link.href = "#";
    link.classList.add("disabled");
    link.addEventListener("click", e => e.preventDefault());
  }
}
