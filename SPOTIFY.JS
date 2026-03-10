console.log("Welcome to Spotify");

// Initialize Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    { songName: "Suno - na [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "teri- meri-khani", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "Pal-Pal-dil ke pass", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "Lag-ga-gale - My Heart", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "Kabil-hoon. Johnning", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songName: "Kaun-tuje", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Bula-dena-muje", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songName: "Khamli", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songName: "Tumhari Kasam", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" },
    { songName: "Na Jaana", filePath: "songs/10.mp3", coverPath: "covers/10.jpg" }
];

// Set song list info
songItems.forEach((element, i) => {
    if (songs[i]) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath;
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
    }
});

// Handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

// Update progress bar and time
audioElement.addEventListener('timeupdate', () => {
    if (audioElement.duration) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myProgressBar.value = progress;
        document.getElementById('currentTime').innerText = formatTime(audioElement.currentTime);
        document.getElementById('totalTime').innerText = formatTime(audioElement.duration);
    }
});

// Format time (mm:ss)
function formatTime(time) {
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);
    if (seconds < 10) seconds = "0" + seconds;
    if (minutes < 10) minutes = "0" + minutes;
    return `${minutes}:${seconds}`;
}

// Change progress bar manually
myProgressBar.addEventListener('change', () => {
    if (audioElement.duration) {
        audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
    }
});

// Make all play icons default
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};

// Play specific song from list
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    });
});

// Next Button
document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= songs.length - 1) songIndex = 0;
    else songIndex += 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
});

// Previous Button
document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) songIndex = 0;
    else songIndex -= 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
});

// 🔁 Auto change song when current ends
audioElement.addEventListener('ended', () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});

// ===== LOGIN MODAL =====
const loginModal = document.getElementById('loginModal');
const homeBtn = document.getElementById('homeBtn');
const closeLogin = document.getElementById('closeLogin');
const username = document.getElementById('username');
const password = document.getElementById('password');

// Open login modal
homeBtn.onclick = () => loginModal.style.display = 'block';

// Close login modal + reset
closeLogin.onclick = () => {
    loginModal.style.display = 'none';
    username.value = '';
    password.value = '';
};

// Login button
document.getElementById('loginBtn').addEventListener('click', () => {
    alert('✅ Login Successful!');
    loginModal.style.display = 'none';
    username.value = '';
    password.value = '';
});

// 🟢 Go to Signup (inside login)
const goToSignup = document.getElementById('goToSignup');
const signupModal = document.getElementById('signupModal');

goToSignup.onclick = () => {
    loginModal.style.display = 'none';
    signupModal.style.display = 'block';
    username.value = '';
    password.value = '';
};

// ===== SIGNUP MODAL =====
const signupBtn = document.getElementById('signupBtn');
const closeSignup = document.getElementById('closeSignup');

signupBtn.onclick = () => signupModal.style.display = 'block';
closeSignup.onclick = () => {
    signupModal.style.display = 'none';
    document.getElementById('newUsername').value = '';
    document.getElementById('newPassword').value = '';

};

// Signup Submit
document.getElementById('signupSubmit').addEventListener('click', () => {
    alert('🎉 Signup Successful!');
    signupModal.style.display = 'none';
    username.value = '';
    password.value = '';
});

// ===== RATE US MODAL =====
const rateModal = document.getElementById('rateModal');
const aboutBtn = document.getElementById('aboutBtn');
const closeRate = document.getElementById('closeRate');
const stars = document.querySelectorAll('.rate-stars i');

aboutBtn.onclick = () => rateModal.style.display = 'block';
closeRate.onclick = () => rateModal.style.display = 'none';

// Stars click
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        stars.forEach((s, i) => s.classList.toggle('active', i <= index));
    });
});

document.getElementById('submitRate').addEventListener('click', () => {
    alert('⭐ Thank you for rating us!');
    rateModal.style.display = 'none';
});

// Close modals on outside click
window.onclick = (event) => {
    if (event.target == loginModal) closeLogin.onclick();
    if (event.target == signupModal) closeSignup.onclick();
    if (event.target == rateModal) rateModal.style.display = "none";
};