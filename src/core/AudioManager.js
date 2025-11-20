export class AudioManager {
    constructor() {
        this.audioContext = null;
        this.analyser = null;
        this.dataArray = null;
        this.source = null;
        this.isReady = false;

        // BPM Mode
        this.useBPM = false;
        this.bpm = 120;
        this.startTime = 0;
    }

    async setup() {
        if (this.audioContext) return;

        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 512; // Resolution
        const bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(bufferLength);
        this.startTime = Date.now();

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.source = this.audioContext.createMediaStreamSource(stream);
            this.source.connect(this.analyser);
            this.isReady = true;
            console.log('Audio initialized');
        } catch (err) {
            console.warn('Microphone access denied, switching to BPM mode');
            this.useBPM = true;
            this.isReady = true; // Treat as ready for BPM mode
        }
    }

    update() {
        if (!this.isReady) return;

        if (this.useBPM) {
            this.simulateAudio();
        } else {
            this.analyser.getByteFrequencyData(this.dataArray);
        }
    }

    simulateAudio() {
        const time = (Date.now() - this.startTime) / 1000;
        const beatDuration = 60 / this.bpm;
        const beat = (time % beatDuration) / beatDuration;

        // Simulate kick (Low) - sharp peak at start of beat
        const kick = Math.exp(-beat * 10);

        // Simulate hi-hat (High) - 16th notes
        const sixteenth = (time % (beatDuration / 4)) / (beatDuration / 4);
        const hat = Math.exp(-sixteenth * 20);

        // Simulate synth (Mid) - sine wave
        const synth = (Math.sin(time * 2) + 1) / 2;

        // Fill dataArray with simulated values
        // Low: 0-10%
        const lowCount = Math.floor(this.dataArray.length * 0.1);
        for (let i = 0; i < lowCount; i++) this.dataArray[i] = kick * 255;

        // Mid: 10-50%
        const midStart = Math.floor(this.dataArray.length * 0.1);
        const midEnd = Math.floor(this.dataArray.length * 0.5);
        for (let i = midStart; i < midEnd; i++) this.dataArray[i] = synth * 200;

        // High: 50-100%
        const highStart = Math.floor(this.dataArray.length * 0.5);
        for (let i = highStart; i < this.dataArray.length; i++) this.dataArray[i] = hat * 150;
    }

    getFrequency(index) {
        if (!this.isReady) return 0;
        return this.dataArray[index] || 0;
    }

    getAverageFrequency() {
        if (!this.isReady) return 0;
        let sum = 0;
        for (let i = 0; i < this.dataArray.length; i++) {
            sum += this.dataArray[i];
        }
        return sum / this.dataArray.length;
    }

    getLow() {
        if (!this.isReady) return 0;
        // Approximate low frequencies (first 10% of bins)
        let sum = 0;
        const count = Math.floor(this.dataArray.length * 0.1);
        for (let i = 0; i < count; i++) {
            sum += this.dataArray[i];
        }
        return sum / count;
    }

    getMid() {
        if (!this.isReady) return 0;
        // Approximate mid frequencies (10% to 50%)
        let sum = 0;
        const start = Math.floor(this.dataArray.length * 0.1);
        const end = Math.floor(this.dataArray.length * 0.5);
        for (let i = start; i < end; i++) {
            sum += this.dataArray[i];
        }
        return sum / (end - start);
    }

    getHigh() {
        if (!this.isReady) return 0;
        // Approximate high frequencies (50% to 100%)
        let sum = 0;
        const start = Math.floor(this.dataArray.length * 0.5);
        for (let i = start; i < this.dataArray.length; i++) {
            sum += this.dataArray[i];
        }
        return sum / (this.dataArray.length - start);
    }
}
