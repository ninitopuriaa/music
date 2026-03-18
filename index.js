const audio = document.querySelector('audio');
const playButton = document.querySelector('.play');
const pauseButton = document.querySelector('.pause');
playButton.addEventListener('click', () => {
    audio.play();
    playButton.style.display = 'none';
    pauseButton.style.display = 'block';
});

pauseButton.addEventListener('click', () => {
    audio.pause();
    playButton.style.display = 'block';
    pauseButton.style.display = 'none';
});





