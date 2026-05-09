// --- Dummy Data ---
// High-quality dummy audio URLs (Public domain / Royalty Free samples)
const songs = [
    {
        id: 1,
        title: "Neon City Lights",
        artist: "Synthwave Dreams",
        album: "Midnight EP",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=300&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        duration: "6:12"
    },
    {
        id: 2,
        title: "Acoustic Breeze",
        artist: "Benjamin Tissot",
        album: "Acoustic Soul",
        cover: "https://images.unsplash.com/photo-1493225457124-a1a2a56dfa19?auto=format&fit=crop&w=300&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        duration: "7:05"
    },
    {
        id: 3,
        title: "Electronic Vibe",
        artist: "DJ Matrix",
        album: "Future Bass",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        duration: "5:44"
    },
    {
        id: 4,
        title: "Chillout Lounge",
        artist: "Relax Vibes",
        album: "Summer Chill",
        cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        duration: "5:02"
    },
    {
        id: 5,
        title: "Epic Orchestral",
        artist: "Cinematic Sounds",
        album: "Movie Themes",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        duration: "5:53"
    }
];

// --- State Variables ---
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let audio = new Audio();
audio.volume = 0.8;

// --- DOM Elements ---
const playlistContainer = document.getElementById('playlist-container');

// Player Elements
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playerArtImg = document.querySelector('#player-art img');
const playerArtContainer = document.getElementById('player-art');

// Controls
const playPauseBtn = document.getElementById('btn-play-pause');
const prevBtn = document.getElementById('btn-prev');
const nextBtn = document.getElementById('btn-next');
const shuffleBtn = document.getElementById('btn-shuffle');
const repeatBtn = document.getElementById('btn-repeat');

// Progress
const progressBar = document.getElementById('progress-bar');
const progressArea = document.getElementById('progress-area');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');

// Volume
const volumeBar = document.getElementById('volume-bar');
const volumeArea = document.getElementById('volume-area');
const volumeIcon = document.getElementById('volume-icon');

// Featured Banner Updates
const featuredTitle = document.getElementById('featured-title');
const featuredArtist = document.getElementById('featured-artist');
const featuredBg = document.getElementById('featured-bg');
const btnPlayFeatured = document.getElementById('btn-play-featured');

// --- Initialization ---
function init() {
    renderPlaylist();
    loadSong(currentSongIndex);
    setupEventListeners();
}

// --- Render Playlist ---
function renderPlaylist() {
    playlistContainer.innerHTML = '';
    songs.forEach((song, index) => {
        const div = document.createElement('div');
        div.className = `playlist-item ${index === currentSongIndex ? 'active' : ''}`;
        div.dataset.index = index;
        
        div.innerHTML = `
            <div class="song-num">${index + 1}</div>
            <div class="playing-gif">
                <span></span><span></span><span></span>
            </div>
            <div class="song-info">
                <img src="${song.cover}" alt="${song.title}">
                <div class="song-details">
                    <h4>${song.title}</h4>
                    <p>${song.artist}</p>
                </div>
            </div>
            <div class="song-album">${song.album}</div>
            <div class="song-duration">${song.duration}</div>
        `;
        
        div.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(currentSongIndex);
            playSong();
        });
        
        playlistContainer.appendChild(div);
    });
}

// --- Update UI for Current Song ---
function loadSong(index) {
    const song = songs[index];
    audio.src = song.audio;
    
    // Update Bottom Controller
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;
    playerArtImg.src = song.cover;
    
    // Update Featured Banner
    featuredTitle.textContent = song.title;
    featuredArtist.textContent = song.artist;
    featuredBg.src = song.cover;
    
    // Update Playlist Active State
    document.querySelectorAll('.playlist-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Reset progress text until metadata loads
    currentTimeEl.textContent = "0:00";
    // We use the hardcoded duration for UI immediately to avoid empty 0:00 before load
    totalTimeEl.textContent = song.duration; 
}

// --- Audio Controls ---
function playSong() {
    isPlaying = true;
    audio.play();
    playPauseBtn.innerHTML = '<i class="ph-fill ph-pause"></i>';
    playerArtContainer.classList.add('playing');
}

function pauseSong() {
    isPlaying = false;
    audio.pause();
    playPauseBtn.innerHTML = '<i class="ph-fill ph-play"></i>';
    playerArtContainer.classList.remove('playing');
}

function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function nextSong() {
    if (isShuffle) {
        let newIndex = currentSongIndex;
        while (newIndex === currentSongIndex) {
            newIndex = Math.floor(Math.random() * songs.length);
        }
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
}

// --- Utility Functions ---
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// --- Event Listeners ---
function setupEventListeners() {
    // Play/Pause
    playPauseBtn.addEventListener('click', togglePlay);
    btnPlayFeatured.addEventListener('click', () => {
        if (!isPlaying) playSong();
    });

    // Next/Prev
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);

    // Shuffle/Repeat toggles
    shuffleBtn.addEventListener('click', () => {
        isShuffle = !isShuffle;
        shuffleBtn.classList.toggle('active', isShuffle);
    });
    
    repeatBtn.addEventListener('click', () => {
        isRepeat = !isRepeat;
        repeatBtn.classList.toggle('active', isRepeat);
    });

    // Audio Time Update
    audio.addEventListener('timeupdate', (e) => {
        const currentTime = e.target.currentTime;
        const duration = e.target.duration;
        
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            progressBar.style.width = `${progressPercent}%`;
            currentTimeEl.textContent = formatTime(currentTime);
        }
    });

    // Update duration when metadata loaded (if we want real duration instead of hardcoded)
    audio.addEventListener('loadeddata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
    });

    // Auto next on song end
    audio.addEventListener('ended', () => {
        if (isRepeat) {
            audio.currentTime = 0;
            playSong();
        } else {
            nextSong();
            playSong(); // ensure next song plays automatically
        }
    });

    // Seek via Progress Bar
    progressArea.addEventListener('click', (e) => {
        const width = progressArea.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    });

    // Volume Control
    volumeArea.addEventListener('click', (e) => {
        const width = volumeArea.clientWidth;
        const clickX = e.offsetX;
        let volume = clickX / width;
        
        // Boundaries
        if (volume < 0) volume = 0;
        if (volume > 1) volume = 1;
        
        audio.volume = volume;
        volumeBar.style.width = `${volume * 100}%`;
        
        // Update Icon based on volume
        if (volume === 0) {
            volumeIcon.className = 'ph ph-speaker-none';
        } else if (volume < 0.5) {
            volumeIcon.className = 'ph ph-speaker-low';
        } else {
            volumeIcon.className = 'ph ph-speaker-high';
        }
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        // Prevent shortcuts if user is typing in search
        if (document.activeElement.tagName === 'INPUT') return;

        switch (e.code) {
            case 'Space':
                e.preventDefault(); // Prevent page scroll
                togglePlay();
                break;
            case 'ArrowRight':
                nextSong();
                break;
            case 'ArrowLeft':
                prevSong();
                break;
        }
    });
}

// Start App
init();
