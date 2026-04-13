# Signal by Moe

Signal by Moe is a browser-based polyphonic synth focused on teaching the signal path while still being playable as an instrument.

It combines:

- 3 oscillators
- 2 filters
- 3 envelopes
- 4 LFOs
- a modulation matrix
- built-in performance controls
- MIDI input
- WAV export

The project is intentionally simple at the file level:

- `index.html`
- `styles.css`
- `app.js`

No build step is required.

## What It Does

Signal by Moe is designed to make the synth architecture visible while you play:

- oscillator, filter, envelope, LFO, and master sections are all exposed in the UI
- module visuals update as the sound engine runs
- performance controls can be played from the computer keyboard
- external MIDI controllers can take over the performance area
- the master output can be recorded and saved as a `.wav`

## Features

### Synth Engine

- 8-voice polyphony
- three oscillators with waveform, transpose, fine tune, level, pan, unison, phase, and morph controls
- two parallel filters with mix, resonance, drive, and key tracking
- three DAHDSR-style envelopes with editable curve points
- four LFOs with different modes and routable targets
- modulation matrix for envelope/LFO assignments
- global effects and master EQ/compression controls

### Performance

- `1-8` on the computer keyboard plays the current diatonic row when MIDI is not connected
- chord mode and key mode are both supported
- arrow keys and `<` `>` act as performance modifiers when MIDI is not connected
- performance controls are mirrored in Music Settings and the dock

### MIDI

- Web MIDI input support
- MIDI note input can drive the performance layer
- when MIDI is connected, the Performance area switches to a piano keyboard view
- MIDI mode can lock or hide performance-only controls that no longer apply
- MIDI can be enabled and disabled from the UI

### Recording

- record the master output directly from the browser
- stop recording and download a stereo WAV file

## Files

### `index.html`

Contains the app layout, sections, controls, and the top-level UI structure.

### `styles.css`

Contains the visual system, layout, dock styling, module cards, and the MIDI piano keyboard styling.

### `app.js`

Contains:

- synth state
- DSP graph setup with the Web Audio API
- rendering logic for module controls and visuals
- performance keyboard behavior
- MIDI handling
- WAV recording/export

## Running Locally

Because this is a browser app with no build pipeline, the easiest way to run it is from a small local server.

Example:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Opening `index.html` directly may work for some features, but running a local server is the safer option.

## How To Use

### 1. Start Audio

Click `Start Audio To Enable Sound`.

That initializes the Web Audio graph and unlocks the interactive controls.

### 2. Choose a Preset

Use the preset section to load a starting patch and hear how the architecture is configured.

### 3. Play the Synth

Without MIDI:

- use the Performance area or the `1-8` keys
- use the Music Settings / dock controls to change key, scale, mode, and octave

With MIDI:

- click `Enable MIDI`
- connect a controller
- the Performance area switches to a piano-style keyboard view
- the app can route MIDI notes through the current performance mode

### 4. Record Audio

- click `Record WAV`
- play the synth
- click the button again to stop and save the recording

## Notes

- MIDI support depends on browser Web MIDI support
- audio depends on browser Web Audio support
- WAV export is captured from the synth's master output inside the browser

## Project Goal

This project is not just a playable synth. It is also a visual learning surface for synthesis:

- hear the result
- see the module state
- understand the routing
- experiment quickly

## License

Signal By Moe is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
