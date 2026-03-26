const soundboard = document.getElementById('soundboard');

const soundMap = {
    Q: 'work_it',
    W: 'make_it',
    E: 'do_it',
    R: 'makes_us',
    T: 'harder',
    y: 'better',
    U: 'faster',
    I: 'stronger',
    O: 'more_than',
    P: 'hour',
    A: 'our',
    S: 'never',
    D: 'ever',
    F: 'after',
    G: 'work_is',
    H: 'over'
}

for (let key in soundMap) {
	const sampleTrigger = document.createElement('button');
	sampleTrigger.classList.add('btn-soundboard');
	sampleTrigger.textContent = `${key}: ${soundMap[key]}`;
	sampleTrigger.id = `$btn-${key}`;
	soundboard.append(sampleTrigger);
	sampleTrigger.addEventListener('click', () => playSound(soundMap[key]));
}

const playSound = (sound) => {
	const audio = new Audio(`./sounds/${sound}.wav`);
	audio.volume = 0.5;
	audio.play();
}

document.addEventListener('keydown', (e) => {
	const keyPressed = e.key;
	const sound = soundMap[keyPressed];
	if (sound) {
		playSound(sound);
	}
})