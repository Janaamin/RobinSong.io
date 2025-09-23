# Bird Sound Files

## Adding Bird Sounds

To add bird sound files to the Birdsong Detective Challenge:

1. **File Format**: Use MP3, WAV, or OGG format
2. **File Naming**: Use descriptive names like:
   - `robin-sound.mp3` - American Robin
   - `cardinal-bird-call.mp3` - Northern Cardinal  
   - `blue-jay-sounds.mp3` - Blue Jay
   - `red-winged-blackbird-sound.mp3` - Red-winged Blackbird

3. **File Location**: Place files in this folder (`assets/sounds/bird-sounds/`)

4. **Duration**: Recommended 10-30 seconds for educational purposes

## Current Files

- `robin-sound.mp3` - American Robin song (mystery sound for detective challenge)
- `cardinal-bird-call.mp3` - Northern Cardinal call
- `blue-jay-sounds.mp3` - Blue Jay sounds
- `red-winged-blackbird-sound.mp3` - Red-winged Blackbird call
- `sparrow-sound-effect.mp3` - House Sparrow sounds
- `dove-bird-call-sound.mp3` - Mourning Dove call
- `goose-sounds.mp3` - Canada Goose sounds
- `woodpecker-sounds.mp3` - Woodpecker drumming and tapping sounds
- `raven-sounds.mp3` - Common Raven calls and vocalizations

## Supported Formats

- MP3 (recommended for web compatibility)
- WAV (high quality, larger file size)
- OGG (good compression, good quality)

## Usage in Code

The JavaScript automatically looks for files in this folder:
```javascript
this.mysteryAudio = new Audio('assets/sounds/bird-sounds/robin-sound.mp3');
```

## Fallback

If audio files are not found, the system will automatically use synthetic sounds generated with Web Audio API.
