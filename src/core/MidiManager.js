export class MidiManager {
    constructor() {
        this.midiAccess = null;
        this.inputs = [];
        this.values = new Map(); // Map to store CC values: key = "channel-cc", value = 0-127
        this.listeners = new Set();
    }

    async setup() {
        if (!navigator.requestMIDIAccess) {
            console.warn('Web MIDI API not supported');
            return;
        }

        try {
            this.midiAccess = await navigator.requestMIDIAccess();
            this.midiAccess.inputs.forEach((input) => {
                this.inputs.push(input);
                input.onmidimessage = this.onMidiMessage.bind(this);
                console.log(`MIDI Input connected: ${input.name}`);
            });

            this.midiAccess.onstatechange = (e) => {
                console.log(`MIDI State Change: ${e.port.name} ${e.port.state}`);
            };
        } catch (err) {
            console.error('MIDI Access failed:', err);
        }
    }

    onMidiMessage(event) {
        const [status, data1, data2] = event.data;
        const command = status & 0xf0;
        const channel = status & 0x0f;

        // Note On: 144 (0x90), Note Off: 128 (0x80), CC: 176 (0xB0)
        if (command === 176) { // Control Change
            const key = `${channel}-${data1}`;
            this.values.set(key, data2);
            this.notifyListeners(key, data2);
        }
    }

    getValue(channel, cc) {
        const key = `${channel}-${cc}`;
        return (this.values.get(key) || 0) / 127.0; // Normalize to 0-1
    }

    addListener(callback) {
        this.listeners.add(callback);
    }

    notifyListeners(key, value) {
        this.listeners.forEach(callback => callback(key, value));
    }
}
