console.log("Welcome to Spotify");

// Initialize Variables
let songIndex = 0;
let audioElement = new Audio("song/1.mp3.mp3");
let masterPlay = document.getElementById("masterPlay");
let myprogressbar = document.getElementById("myprogressbar");
let gif = document.getElementById("gif");
let mastersongName = document.getElementById("mastersongName");

let songItems = Array.from(document.getElementsByClassName("songitems"));

let songs = [
  { songName: "Star-Boy", filePath: "song/1.mp3.mp3", coverPath: "cover/1.jpg.png" },
  {
    songName: "Likhe jo khat Tujhe",
    filePath: "song/2.mp3.mp3",
    coverPath: "cover/2.jpg.png",
  },
  { songName: "Far away", filePath: "song/3.mp3.mp3", coverPath: "cover/3.jpg.png" },
  {
    songName: "Naadaan Parinde",
    filePath: "song/4.mp3.mp3",
    coverPath: "cover/4.jpg.png",
  },
  {
    songName: "Mann Mast Magan",
    filePath: "song/5.mp3.mp3",
    coverPath: "cover/5.jpg.png",
  },
  {
    songName: "Kahi Ye mann Chaala",
    filePath: "song/6.mp3.mp3",
    coverPath: "cover/6.jpg.png",
  },
  { songName: "Tu hi hai", filePath: "song/7.mp3.mp3", coverPath: "cover/7.jpg.png" },
  { songName: "Salame Ishq", filePath: "song/8.mp3.mp3", coverPath: "cover/8.jpg.png" },
  { songName: "Bond Bond", filePath: "song/9.mp3.mp3", coverPath: "cover/9.jpg.png" },
  {
    songName: "Ashique Banaya",
    filePath: "song/10.mp3.mp3",
    coverPath: "cover/10.jpg.png",
  },
];

// Add song details to UI
songItems.forEach((element, i) => {
  element.getElementsByTagName("img")[0].src = songs[i].coverPath;
  element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Play / Pause Master Button
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove("fa-play-circle");
    masterPlay.classList.add("fa-pause-circle");
    gif.style.opacity = 1;
  } else {
    audioElement.pause();
    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");
    gif.style.opacity = 0;
  }
});

// Update Progress Bar
audioElement.addEventListener("timeupdate", () => {
  let progress = parseInt(
    (audioElement.currentTime / audioElement.duration) * 100,
  );
  myprogressbar.value = progress;
});

// Seekbar Change
myprogressbar.addEventListener("change", () => {
  audioElement.currentTime =
    (myprogressbar.value * audioElement.duration) / 100;
});

// Reset all play buttons
const makeAllPlays = () => {
  Array.from(document.getElementsByClassName("songItemPlay")).forEach(
    (element) => {
      element.classList.remove("fa-pause-circle");
      element.classList.add("fa-play-circle");
    },
  );
};

// Play individual song
Array.from(document.getElementsByClassName("songItemPlay")).forEach(
  (element) => {
    element.addEventListener("click", (e) => {
      makeAllPlays();
      songIndex = parseInt(e.target.id);
      e.target.classList.remove("fa-play-circle");
      e.target.classList.add("fa-pause-circle");

      audioElement.src = songs[songIndex].filePath;
      mastersongName.innerText = songs[songIndex].songName;

      audioElement.currentTime = 0;
      audioElement.play();

      masterPlay.classList.remove("fa-play-circle");
      masterPlay.classList.add("fa-pause-circle");
      gif.style.opacity = 1;
    });
  },
);

// Next Button
document.getElementById("next").addEventListener("click", () => {
  if (songIndex >= songs.length - 1) {
    songIndex = 0;
  } else {
    songIndex += 1;
  }

  audioElement.src = songs[songIndex].filePath;
  mastersongName.innerText = songs[songIndex].songName;

  audioElement.currentTime = 0;
  audioElement.play();
});

// Previous Button
document.getElementById("previous").addEventListener("click", () => {
  if (songIndex <= 0) {
    songIndex = songs.length - 1;
  } else {
    songIndex -= 1;
  }

  audioElement.src = songs[songIndex].filePath;
  mastersongName.innerText = songs[songIndex].songName;

  audioElement.currentTime = 0;
  audioElement.play();
});
