---
name: gl-1-2-time-based-media
applyTo: "**/*video*, **/*media*, **/*audio*, **/*stream*, **/*player*"
description: "WCAG 2.2 Guideline 1.2 — Time-Based Media. USE THIS SKILL whenever you work with: <video>, <audio>, media players, streaming content, embedded YouTube/Vimeo, podcast players, or any audio/video element. Covers captions, audio descriptions, transcripts, and sign language. If the page plays sound or shows moving images — this skill applies."
globs:
  - "**/*video*"
  - "**/*media*"
  - "**/*audio*"
  - "**/*stream*"
  - "**/*player*"
tags:
  - accessibility
  - wcag22
  - gl-1-2
---

# Guideline 1.2 — Time-Based Media

**Principle:** 1 — Perceivable
**Source:** https://www.w3.org/TR/WCAG22/#time-based-media
**SC in this guideline:** 9 (3 A, 2 AA, 4 AAA)
**axe-core coverage:** 0 automated, 0 partial, 9 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 1.2.1 | Audio-only and Video-only (Prerecorded) | A | Manual | — |
| 1.2.2 | Captions (Prerecorded) | A | Manual | — |
| 1.2.3 | Audio Description or Media Alternative (Prerecorded) | A | Manual | — |
| 1.2.4 | Captions (Live) | AA | Manual | — |
| 1.2.5 | Audio Description (Prerecorded) | AA | Manual | — |

---

## SC 1.2.1 — Audio-only and Video-only (Prerecorded)

**Level:** A
**Applies to:** podcast players, audio clips, silent video/animation, background videos
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html

### Requirement

For prerecorded audio-only content, provide a text transcript. For prerecorded video-only content (no audio track), provide either a text description or an audio track describing the visual content.

### Do This ✅

1. For audio-only: provide a transcript linked immediately after the player
2. For video-only: provide a text description of the visual content

```html
<!-- Audio with transcript -->
<audio controls src="/podcast-ep12.mp3">
  <p>Your browser does not support audio.</p>
</audio>
<a href="/transcripts/podcast-ep12.html">Read transcript for Episode 12</a>

<!-- Video-only (no audio) with description -->
<video controls src="/product-demo-silent.mp4">
  <p>Your browser does not support video.</p>
</video>
<details>
  <summary>Text description of this video</summary>
  <p>The video shows a user clicking the "Add to Cart" button, 
     then the cart icon updates to show "1 item". The user proceeds 
     to checkout by clicking the cart icon.</p>
</details>
```

### Don't Do This ❌ (Anti-Patterns)

1. Embedding audio with no transcript link
2. Using auto-generated transcripts without review (often inaccurate)
3. Background video loops with no description when they convey information

```html
<!-- ❌ No transcript -->
<audio controls src="/interview.mp3"></audio>

<!-- ❌ Background video conveys info but has no alternative -->
<video autoplay muted loop class="hero-video" src="/how-it-works.mp4"></video>
```

**Why AI makes this mistake:** AI generates the player element but has no awareness that media content requires separate text alternatives. Transcripts are a content concern, not a code pattern.

### axe-core Automation

- **No axe-core coverage.** Requires manual verification that appropriate alternatives exist.

### Manual Test Steps

1. Identify all audio-only and video-only content
2. For each audio element: verify a text transcript is available and linked
3. For each video-only element: verify a text description or audio description is provided
4. **Pass criterion:** Every audio has a transcript; every video-only has a text/audio alternative
5. **Fail criterion:** Any audio or video-only content lacks its required alternative

### Dependencies

- Cross-ref: SC 1.1.1 (poster images on video elements need alt text)

---

## SC 1.2.2 — Captions (Prerecorded)

**Level:** A
**Applies to:** all prerecorded video with audio (tutorials, product demos, marketing videos)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html

### Requirement

All prerecorded video with audio must have synchronized captions. Captions must include dialogue, speaker identification, and relevant sound effects.

### Do This ✅

1. Include a `<track>` element with `kind="captions"` for every video with audio
2. Set a default track matching the page language
3. Provide captions in WebVTT format

```html
<video controls>
  <source src="/tutorial.mp4" type="video/mp4" />
  <track
    src="/captions/tutorial-en.vtt"
    kind="captions"
    srclang="en"
    label="English"
    default
  />
  <track
    src="/captions/tutorial-es.vtt"
    kind="captions"
    srclang="es"
    label="Español"
  />
</video>
```

### Don't Do This ❌ (Anti-Patterns)

1. Using `kind="subtitles"` instead of `kind="captions"` (subtitles are translations; captions include sound effects)
2. Omitting speaker identification in multi-speaker video
3. Auto-captions without human review

```html
<!-- ❌ Wrong kind — subtitles don't include sound effects -->
<track src="/subs.vtt" kind="subtitles" srclang="en" default />
```

### axe-core Automation

- **No axe-core coverage.** Tools cannot verify caption quality or synchronization.

### Manual Test Steps

1. Play the video and enable captions
2. Verify captions match spoken dialogue accurately
3. Verify speaker identification when multiple speakers are present
4. Verify relevant sound effects are captioned (e.g., "[door slams]", "[applause]")
5. **Pass criterion:** Captions are synchronized, accurate, and include non-speech audio
6. **Fail criterion:** Missing captions, out-of-sync, or missing sound effects/speaker ID

### Dependencies

- Cross-ref: SC 1.2.4 (live captions for live video)

---

## SC 1.2.3 — Audio Description or Media Alternative (Prerecorded)

**Level:** A
**Applies to:** prerecorded video where visual content conveys information not in the audio track
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/audio-description-or-media-alternative-prerecorded.html

### Requirement

Provide audio description of visual content OR a full text alternative (transcript including visual descriptions) for prerecorded video with audio.

### Do This ✅

1. Add an audio description track for video where visual information is not described in the main audio
2. OR provide a full descriptive transcript

```html
<video controls>
  <source src="/demo.mp4" type="video/mp4" />
  <track src="/captions/demo-en.vtt" kind="captions" srclang="en" default />
  <track src="/descriptions/demo-en.vtt" kind="descriptions" srclang="en" label="Audio descriptions" />
</video>
<a href="/transcripts/demo-full.html">Full descriptive transcript</a>
```

### axe-core Automation

- **No axe-core coverage.** Requires review of visual content vs audio content.

### Manual Test Steps

1. Watch video with audio muted — note visual information not spoken aloud
2. Verify an audio description track or text alternative covers that visual content
3. **Pass criterion:** All visual-only information is available through audio or text
4. **Fail criterion:** Important visual content has no alternative

### Dependencies

- Required with: SC 1.2.2 (captions and descriptions often provided together)
- Cross-ref: SC 1.2.5 (AA requires audio description specifically, not just text alternative)

---

## SC 1.2.4 — Captions (Live)

**Level:** AA
**Applies to:** live video with audio (webinars, live streams, video calls)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/captions-live.html

### Requirement

Live video with audio must have real-time captions. This typically requires a live captioning service (CART) or real-time speech-to-text with human correction.

### Do This ✅

1. Integrate a live captioning API or CART service
2. Display captions synchronized with live stream
3. Provide a way for users to toggle captions

```jsx
<div className="live-stream-container">
  <video id="live-feed" autoPlay />
  <div
    role="log"
    aria-live="off"
    aria-label="Live captions"
    className="captions-overlay"
  >
    {/* Captions update via live transcription service */}
    {captionText}
  </div>
  <button onClick={toggleCaptions}>
    {showCaptions ? 'Hide captions' : 'Show captions'}
  </button>
</div>
```

### axe-core Automation

- **No axe-core coverage.** Live captioning quality requires real-time human verification.

### Manual Test Steps

1. During a live broadcast, enable captions
2. Verify captions appear within a few seconds of speech
3. Verify reasonable accuracy (minor delays acceptable for live)
4. **Pass criterion:** Live captions are available and reasonably synchronized
5. **Fail criterion:** No captions during live broadcast

### Dependencies

- Cross-ref: SC 1.2.2 (if live video is recorded and published, it then needs prerecorded captions)

---

## SC 1.2.5 — Audio Description (Prerecorded)

**Level:** AA
**Applies to:** same as 1.2.3 but specifically requires audio description (text alternative alone is not sufficient at AA)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded.html

### Requirement

Prerecorded video with audio must have an audio description track narrating important visual content during natural pauses in dialogue.

### Do This ✅

1. Provide a `<track kind="descriptions">` or a separate audio-described version of the video
2. Allow users to toggle audio descriptions on/off

```html
<video controls>
  <source src="/tutorial.mp4" type="video/mp4" />
  <track src="/captions/tutorial.vtt" kind="captions" srclang="en" default />
  <track src="/descriptions/tutorial.vtt" kind="descriptions" srclang="en" />
</video>
```

### axe-core Automation

- **No axe-core coverage.** Audio description quality requires human evaluation.

### Manual Test Steps

1. Enable audio descriptions and play the video
2. Verify visual-only information is narrated during pauses
3. **Pass criterion:** Audio descriptions convey all significant visual content
4. **Fail criterion:** Important visual information is not described

### Dependencies

- Builds on: SC 1.2.3 (1.2.3 allows text alternative OR audio description; 1.2.5 requires audio description)

---

## Level AAA Criteria (Optional)

> **AAA Notice:** The following criteria are Level AAA and are NOT required for
> legal conformance (EAA, ADA, EN 301 549). Apply them only when the user
> explicitly requests AAA conformance or when the specific criterion adds
> significant value to the use case.

### SC 1.2.6 — Sign Language (Prerecorded) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/sign-language-prerecorded.html
Provide sign language interpretation for all prerecorded audio content in synchronized media. This requires a sign language video overlay or picture-in-picture.

### SC 1.2.7 — Extended Audio Description (Prerecorded) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/extended-audio-description-prerecorded.html
When pauses in the video are insufficient for audio descriptions, provide extended audio description that pauses the video to allow description.

### SC 1.2.8 — Media Alternative (Prerecorded) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/media-alternative-prerecorded.html
Provide a full text alternative for all prerecorded synchronized media (beyond what 1.2.3 requires).

### SC 1.2.9 — Audio-only (Live) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/audio-only-live.html
Provide a text alternative for live audio-only content (e.g., live radio broadcast → real-time transcript).
