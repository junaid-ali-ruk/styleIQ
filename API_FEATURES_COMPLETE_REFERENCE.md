# Complete API Reference: Features, Usage & Problems Solved

> **Total APIs Covered:** 286+ (2025–2026)
> **Compiled:** April 2026

---

## TABLE OF CONTENTS

1. [JavaScript Language (ES2025+)](#1-javascript-language-es2025)
2. [DOM & HTML Manipulation](#2-dom--html-manipulation)
3. [Storage & File System](#3-storage--file-system)
4. [Fetch, Networking & HTTP](#4-fetch-networking--http)
5. [Authentication & Identity](#5-authentication--identity)
6. [Media & Graphics](#6-media--graphics)
7. [WebGPU & WebAssembly](#7-webgpu--webassembly)
8. [Performance & Scheduling](#8-performance--scheduling)
9. [Workers & Service Workers](#9-workers--service-workers)
10. [Privacy & Security APIs](#10-privacy--security-apis)
11. [Sensors & Device APIs](#11-sensors--device-apis)
12. [Internationalization & Text](#12-internationalization--text)
13. [AI & Machine Learning APIs](#13-ai--machine-learning-apis)
14. [Web Authentication (WebAuthn / FedCM / Passkeys)](#14-web-authentication-webauthn--fedcm--passkeys)
15. [Observers & Events](#15-observers--events)
16. [Navigation & Routing](#16-navigation--routing)
17. [HTML New Elements & Attributes](#17-html-new-elements--attributes)
18. [CSS APIs (Layers, Nesting, Scoping, Animations)](#18-css-apis)
19. [PWA & System APIs](#19-pwa--system-apis)
20. [Miscellaneous / Experimental](#20-miscellaneous--experimental)

---

## 1. JavaScript Language (ES2025+)

### `Promise.try()`
- **Usage:** `Promise.try(() => mightThrow())` — wraps sync/async code in a Promise uniformly
- **Problem Fixed:** Eliminates try/catch boilerplate when you don't know if a function is sync or async

### Set Operations (`union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`)
- **Usage:** `set1.union(set2)`, `set1.intersection(set2)`, etc.
- **Problem Fixed:** Manual iteration and comparison logic for set math; error-prone custom implementations

### `RegExp.escape(str)`
- **Usage:** `RegExp.escape('user.input')` → `'user\.input'`
- **Problem Fixed:** Manual escaping of regex special characters; prevents regex injection vulnerabilities

### RegExp Inline Flags `(?i:...)`
- **Usage:** `/(?i:hello)/` — case-insensitive match scoped to a group
- **Problem Fixed:** Global flags affecting entire pattern; need for partial case-insensitive matching

### RegExp Duplicate Named Capture Groups
- **Usage:** `/(?<date>\d{4}-\d{2}-\d{2})|(?<date>\d{2}\/\d{2}\/\d{4})/`
- **Problem Fixed:** Cannot reuse same group name across alternation branches; verbose workarounds

### Iterator Helpers (`.map()`, `.filter()`, `.take()`, `.drop()`, `.flatMap()`, `.reduce()`, `.toArray()`)
- **Usage:** `iterator.filter(x => x > 0).map(x => x * 2).toArray()`
- **Problem Fixed:** Converting iterators to arrays first; losing lazy evaluation; memory waste on large datasets

### Iterator Sequencing (`Iterator.concat()`)
- **Usage:** `Iterator.concat(iter1, iter2, iter3)` — chain iterators lazily
- **Problem Fixed:** Manual concatenation logic; eager evaluation breaking lazy patterns

### `Uint8Array.fromBase64()` / `.toBase64()`
- **Usage:** `Uint8Array.fromBase64('SGVsbG8=')` → `[72, 101, 108, 108, 111]`
- **Problem Fixed:** External base64 libraries; slow string-based encode/decode; security risks with `atob/btoa`

### `Uint8Array.fromHex()` / `.toHex()`
- **Usage:** `Uint8Array.fromHex('48656c6c6f')` → `[72, 101, 108, 108, 111]`
- **Problem Fixed:** Manual hex parsing; external crypto utility libraries

### `Error.isError(val)`
- **Usage:** `Error.isError(someValue)` — cross-realm error detection
- **Problem Fixed:** `instanceof Error` fails across iframes/workers; unreliable error type checking

### `Atomics.pause()`
- **Usage:** `Atomics.pause()` inside spin-wait loops
- **Problem Fixed:** CPU waste in busy-wait loops; power drain in shared memory concurrency

### `Atomics.waitAsync()`
- **Usage:** `Atomics.waitAsync(typedArray, index, expectedValue)` — non-blocking shared memory wait
- **Problem Fixed:** Blocking main thread with `Atomics.wait`; cannot await in async contexts

### `Float16Array`
- **Usage:** `new Float16Array([1.5, 2.5, 3.5])` — 16-bit floating point typed array
- **Problem Fixed:** Memory waste with Float32Array for ML/AI models; bandwidth bottlenecks in GPU transfers

### Explicit Resource Management (`using`, `await using`)
- **Usage:** `using file = await openFile();` — auto-cleanup via `Symbol.dispose` / `Symbol.asyncDispose`
- **Problem Fixed:** Manual cleanup in try/finally blocks; resource leaks on errors; verbose disposal patterns

### JSON Import Attributes
- **Usage:** `import data from './config.json' with { type: 'json' };`
- **Problem Fixed:** Fetching JSON as text then parsing; bundler-specific JSON loading patterns

### Multiple Import Maps
- **Usage:** Multiple `<script type="importmap">` tags per document
- **Problem Fixed:** Single import map limitation; complex module override scenarios; micro-frontend conflicts

### Import Map Integrity
- **Usage:** `{ "imports": { "lodash": { "url": "...", "integrity": "sha256-..." } } }`
- **Problem Fixed:** Supply chain attacks via import maps; no SRI for dynamic module loading

### WebAssembly JS String Builtins
- **Usage:** Native string operations inside Wasm without JS interop
- **Problem Fixed:** Costly JS↔Wasm string marshalling; performance loss in text-heavy Wasm apps

### WebAssembly Memory64
- **Usage:** 64-bit linear memory for Wasm modules
- **Problem Fixed:** 4GB memory ceiling; large dataset processing (video, AI, CAD) in Wasm

### WebAssembly JavaScript Promise Integration
- **Usage:** `async`/`await` interop inside Wasm modules
- **Problem Fixed:** Complex callback chaining for async Wasm operations; thunk-based workarounds

### WebAssembly Branch Hints
- **Usage:** Compiler-inserted branch prediction hints in Wasm
- **Problem Fixed:** Suboptimal JIT compilation; unpredictable branch performance in compute-heavy Wasm

---

## 2. DOM & HTML Manipulation

### `element.moveBefore()`
- **Usage:** `container.moveBefore(element, referenceNode)` — state-preserving DOM move
- **Problem Fixed:** Losing focus, scroll position, video playback, CSS animations when reordering DOM nodes

### `setHTMLUnsafe()` / `parseHTMLUnsafe()`
- **Usage:** `element.setHTMLUnsafe(trustedHTML)` — parses HTML with declarative Shadow DOM
- **Problem Fixed:** Shadow DOM stripped during `innerHTML`; trusted content sanitization overhead

### Declarative Shadow DOM Serialization
- **Usage:** `element.getHTML({ serializableShadowRoots: true })` — serializes shadow trees
- **Problem Fixed:** Server-side rendering of Shadow DOM; losing shadow state during serialization

### `element.checkVisibility()` Improvements
- **Usage:** `el.checkVisibility()` — detects viewport visibility
- **Problem Fixed:** Expensive IntersectionObserver setup; lazy scroll-position calculations

### `<dialog>` Light Dismiss
- **Usage:** Clicking outside `<dialog>` closes it natively
- **Problem Fixed:** Manual overlay click handlers; inconsistent dismiss UX across implementations

### `dialog.requestClose()`
- **Usage:** `dialog.requestClose()` — fires cancel event (preventable)
- **Problem Fixed:** Forced `dialog.close()` bypassing validation; no graceful close handling

### `closedby` Attribute on `<dialog>`
- **Usage:** `<dialog closedby="any">` — controls auto-close on outside click
- **Problem Fixed:** Hardcoded dialog dismiss behavior; no declarative close control

### `<dialog>` Toggle Events
- **Usage:** `dialog.addEventListener('toggle', ...)` — fires on open/close
- **Problem Fixed:** MutationObserver polling for dialog state; manual event dispatching

### `popover` Attribute — `hint` Value
- **Usage:** `<div popover="hint">` — tooltip-like auto-dismiss behavior
- **Problem Fixed:** Custom tooltip libraries; manual hover intent detection

### Popover Light Dismiss Fix (Mobile)
- **Usage:** Native tap-outside-to-dismiss on touchscreen
- **Problem Fixed:** Broken tap-dismiss on mobile; custom touch handler overhead

### Invoker Commands: `command` + `commandfor`
- **Usage:** `<button commandfor="my-popover" command="show-popover">` — declarative actions
- **Problem Fixed:** Boilerplate event listeners for simple interactions; JS dependency for basic UX

### `interestfor` Attribute
- **Usage:** `<link interestfor="#target">` — prefetch/pre-render on hover/focus
- **Problem Fixed:** Wasteful prefetching; no intent-based loading optimization

### `request-close` Invoker Command
- **Usage:** `<button command="request-close" commandfor="my-dialog">`
- **Problem Fixed:** Custom close button handlers; preventable close logic without JS

### `hidden="until-found"` + `beforematch` Event
- **Usage:** `<section hidden="until-found">` — revealed by Find-in-page or fragment nav
- **Problem Fixed:** Inaccessible collapsed content; breaking browser Find with JS hide/show

### Element Reflection (ARIA)
- **Usage:** `el.ariaLabelledByElements = [labelEl]` — ARIA refs without ID strings
- **Problem Fixed:** Global ID collision in components; Shadow DOM ARIA relationship breaks

### Reference Target for Cross-Root ARIA
- **Usage:** ARIA relationships across Shadow DOM boundaries
- **Problem Fixed:** ARIA inaccessible across shadow roots; accessibility compliance in Web Components

### `ClipboardItem.supports()`
- **Usage:** `ClipboardItem.supports('text/html')` — detect clipboard type support
- **Problem Fixed:** Guessing clipboard capabilities; write failures on unsupported types

### Custom Clipboard `Promise<DOMString>`
- **Usage:** `new ClipboardItem({ 'text/html': promise })` — lazy clipboard content
- **Problem Fixed:** Eager content generation for clipboard; memory waste on unused copy data

### `document.caretPositionFromPoint()`
- **Usage:** `document.caretPositionFromPoint(x, y)` — get caret position at coordinates
- **Problem Fixed:** Non-standard `caretRangeFromPoint`; cross-browser caret calculation

### Selection API `getComposedRanges()` + `direction`
- **Usage:** `selection.getComposedRanges()` — cross-Shadow DOM selection; `selection.direction` — forward/backward
- **Problem Fixed:** Selection broken inside Shadow DOM; no way to know selection direction

### `ToggleEvent.source`
- **Usage:** `event.source` — the element that triggered a toggle
- **Problem Fixed:** No way to identify which button/control toggled a popover/details element

### `pageswap` Event
- **Usage:** `window.addEventListener('pageswap', ...)` — fires before page swap in navigation
- **Problem Fixed:** No hook into cross-document navigation lifecycle; state loss during transitions

### Shadow DOM: Fix `isCollapsed` in Shadow DOM
- **Usage:** `selection.isCollapsed` now works correctly inside shadow roots
- **Problem Fixed:** Incorrect selection state inside Web Components; broken text selection features

### `writingsuggestions` Attribute
- **Usage:** `<input writingsuggestions="off">` — control browser writing suggestions
- **Problem Fixed:** Unwanted IME suggestions interfering with custom input handling

### `<link rel="facilitated-payment">`
- **Usage:** Signals payment facilitation intent to browser
- **Problem Fixed:** No standard way to declare payment facilitation; fragmented payment integration

### HTML Sanitizer API
- **Usage:** `new Sanitizer().sanitize(dirtyHTML)` — native XSS-safe HTML insertion
- **Problem Fixed:** Third-party sanitizing libraries (DOMPurify); inconsistent XSS protection; supply chain risk

### `<geolocation>` Element
- **Usage:** `<geolocation>` — declarative geolocation permission request via HTML
- **Problem Fixed:** Imperative permission prompts; complex geolocation permission flows

---

## 3. Storage & File System

### `FileSystemObserver` Interface
- **Usage:** `observer.watch(handle, { recursive: true })` — watch OPFS changes
- **Problem Fixed:** Polling for file changes; no native file watch in browser file systems

### File System Access API on Android & WebView
- **Usage:** Full file picker, OPFS support on Android
- **Problem Fixed:** No native file access on mobile browsers; Android WebView limitations

### Web Locks API in Shared Storage
- **Usage:** `navigator.locks` inside Shared Storage worklets
- **Problem Fixed:** Race conditions in background storage operations; no synchronization in worklets

### Storage Access API (SAA) for Non-Cookie Storage
- **Usage:** `requestStorageAccess()` extends to IndexedDB, localStorage, caches
- **Problem Fixed:** ITP blocking all storage types; broken cross-site functionality beyond cookies

### Storage Access Headers
- **Usage:** HTTP header opts into cookies on cross-site requests without JS
- **Problem Fixed:** JS-dependent storage access; no server-side opt-in for cross-site cookies

### CHIPS (Cookies Having Independent Partitioned State)
- **Usage:** `Set-Cookie: name=value; Partitioned` — partitioned cookies per top-level site
- **Problem Fixed:** Third-party cookie deprecation breaking embedded content; cross-site tracking concerns

### `IndexedDB.getAllRecords()`
- **Usage:** `store.getAllRecords()` — get all key+value pairs in one call
- **Problem Fixed:** Cursor iteration for bulk reads; slow full-store retrieval; multiple round-trips

### `IDBObjectStore.getAll()` Direction Option
- **Usage:** `store.getAll(undefined, undefined, 'prev')` — reverse traversal
- **Problem Fixed:** Manual reverse iteration; inefficient backward scans

### `sharedStorage.selectURL()` Saved Queries
- **Usage:** Reuse saved query results across Shared Storage calls
- **Problem Fixed:** Repeated query execution; wasted computation in ad-tech worklets

### Shared Storage Allow Reading Interest Groups
- **Usage:** Read Protected Audience interest groups inside Shared Storage worklets
- **Problem Fixed:** Isolated interest group data; no cross-API data sharing in privacy sandbox

### `OffscreenCanvas.getContextAttributes()`
- **Usage:** Retrieve context attributes from an OffscreenCanvas
- **Problem Fixed:** No way to inspect existing canvas context configuration

---

## 4. Fetch, Networking & HTTP

### `Request.bytes()` / `Response.bytes()`
- **Usage:** `await response.bytes()` — read body as `Uint8Array` directly
- **Problem Fixed:** `.arrayBuffer()` then wrapping in Uint8Array; extra memory copy step

### `PushMessageData.bytes()`
- **Usage:** `event.data.bytes()` — read push message body as bytes
- **Problem Fixed:** ArrayBuffer wrapping for push payloads; push message parsing overhead

### `fetchLater()` API
- **Usage:** `fetchLater('/analytics', { body, method: 'POST' })` — fires on page unload
- **Problem Fixed:** `sendBeacon()` limitations (no custom methods, small payload); lost analytics on navigation

### `WebSocketStream` API
- **Usage:** WHATWG Streams-based WebSocket with backpressure
- **Problem Fixed:** No backpressure in classic WebSocket; message flooding and memory spikes

### Accept HTTP/HTTPS URLs in `new WebSocket()`
- **Usage:** `new WebSocket('https://example.com/socket')` — uses http/https instead of ws/wss
- **Problem Fixed:** URL scheme confusion; WebSocket upgrade complexity; proxy configuration issues

### `priority` HTTP Request Header
- **Usage:** `fetch(url, { priority: 'high' })` — signal resource priority to servers
- **Problem Fixed:** No resource priority signaling; suboptimal server resource allocation

### Compression Dictionary Transport (Shared Brotli / Zstandard)
- **Usage:** Shared dictionary for compression across repeated resources
- **Problem Fixed:** Redundant compression work; wasted bandwidth on similar resources

### Zstandard (Zstd) Compression
- **Usage:** `Content-Encoding: zstd` in fetch/responses
- **Problem Fixed:** Slower gzip compression; large payload transfer times; bandwidth waste

### `Blob` Support in WebRTC Data Channels
- **Usage:** `channel.send(blob)` — send Blob objects directly over RTCDataChannel
- **Problem Fixed:** Converting Blob to ArrayBuffer before sending; unnecessary data copying

### `fetchLater` ServiceWorker Prefetch
- **Usage:** Service Workers intercept `fetchLater` scheduled requests
- **Problem Fixed:** Deferred fetch bypassing SW; offline analytics data loss

### `No-Vary-Search` for Prerender
- **Usage:** Ignore query params when matching prerendered pages
- **Problem Fixed:** Prerender cache miss on query variations; redundant prerendering

### Speculation Rules: `tag` Field
- **Usage:** Tag rules for selective cancellation
- **Problem Fixed:** No way to manage competing speculations; wasted prerender resources

### Speculation Rules: `target_hint` Field
- **Usage:** Hint which window speculation targets
- **Problem Fixed:** Speculation targeting wrong frame/window; wasted prerender in multi-frame pages

### ServiceWorker Static Router Timing Info
- **Usage:** Performance entries for SW static router matches
- **Problem Fixed:** No visibility into SW routing performance; unmeasurable SW optimizations

### `Clear-Site-Data`: `prefetchCache` / `prerenderCache`
- **Usage:** Clear speculation/prefetch caches via header
- **Problem Fixed:** Stale prerendered content; no way to invalidate prefetch caches programmatically

### Integrity Policy HTTP Header
- **Usage:** `Integrity-Policy: require-for-script` — require SRI for all scripts
- **Problem Fixed:** Per-script integrity attributes; supply chain attacks on non-SRI scripts

---

## 5. Authentication & Identity

### Temporal API
- **Usage:** `Temporal.Now.plainDateTimeISO()` — complete date/time library with calendars, time zones, durations
- **Problem Fixed:** `Date` object flaws (mutable, no timezone support); Moment.js dependency; date math bugs

### WebAuthn Signal API
- **Usage:** Credential provider signals browser to update/remove credentials
- **Problem Fixed:** Stale browser credentials after server-side changes; credential sync issues

### WebAuthn `getClientCapabilities()`
- **Usage:** Query which authenticator features are supported
- **Problem Fixed:** Guessing authenticator capabilities; failed ceremonies on unsupported features

### WebAuthn JSON Serialization
- **Usage:** `PublicKeyCredential.toJSON()` / `.fromJSON()` — easy credential serialization
- **Problem Fixed:** Manual base64url encoding; credential storage complexity; cross-device sync issues

### WebAuthn Hints
- **Usage:** Suggest preferred authenticator types during registration
- **Problem Fixed:** Suboptimal authenticator selection; poor UX on first-time registration

### WebAuthn Conditional Create (Passkey Upgrades)
- **Usage:** Upgrade password login to passkey seamlessly during auth
- **Problem Fixed:** Separate passkey registration flow; user friction during migration

### WebAuthn Attestation Formats
- **Usage:** Specify preferred attestation statement formats
- **Problem Fixed:** Limited attestation options; enterprise compliance restrictions

### FedCM Login Status API
- **Usage:** IdP signals login state to browser for seamless sign-in
- **Problem Fixed:** Third-party cookie dependency for SSO; cross-origin login tracking

### FedCM Button Mode API
- **Usage:** Trigger FedCM from button click without existing session
- **Problem Fixed:** FedCM only working with existing sessions; new user onboarding friction

### FedCM Use Other Account API
- **Usage:** Allow user to pick different account in FedCM dialog
- **Problem Fixed:** Locked to first account; no multi-account switching in FedCM

### FedCM as Trust Signal for Storage Access
- **Usage:** FedCM session grants cross-site storage access
- **Problem Fixed:** Storage access denied post-login; fragmented auth and storage permissions

### FedCM CORS on ID Assertion Endpoint
- **Usage:** ID assertion requests now require CORS
- **Problem Fixed:** Unrestricted cross-origin assertion; security vulnerabilities

### FedCM Continuation/Parameters/Fields APIs
- **Usage:** Multi-step login, custom params, selective field sharing
- **Problem Fixed:** Single-step FedCM limitation; complex OAuth flows incompatible

### FedCM Multiple Identity Providers
- **Usage:** Single `get()` call across multiple IdPs
- **Problem Fixed:** Sequential IdP checks; slow login with multiple providers

### Device Bound Session Credentials (DBSC)
- **Usage:** Cryptographically bound session tokens to device
- **Problem Fixed:** Session cookie theft; credential reuse from stolen tokens

### Digital Credentials API
- **Usage:** Request digital credentials (driver's license, ID) from wallet apps
- **Problem Fixed:** Manual document upload for KYC; fragmented identity verification

### Passkey Upgrades (Conditional Create)
- **Usage:** Silently upgrade to passkey after password auth
- **Problem Fixed:** Separate passkey setup step; user drop-off during migration

---

## 6. Media & Graphics

### WebCodecs Video Frame Orientation Metadata
- **Usage:** Honor rotation/flip metadata in video frames
- **Problem Fixed:** Upside-down/rotated video frames; manual orientation correction

### `PointerEvent.deviceProperties` for Multi-Pen
- **Usage:** Identify individual pens when multiple styli used simultaneously
- **Problem Fixed:** Indistinguishable pen input; broken multi-user whiteboard experiences

### `SkipAd` Media Session Action
- **Usage:** Standardized "skip ad" action in Media Session API
- **Problem Fixed:** No standard skip ad control; custom ad skip implementations

### `AudioContext.onerror`
- **Usage:** Error event handler on AudioContext
- **Problem Fixed:** Silent audio failures; no centralized WebAudio error handling

### `AudioContext` Interrupted State
- **Usage:** `context.state === 'interrupted'` when OS interrupts audio
- **Problem Fixed:** Unknown audio interruption cause; no recovery hook for OS interruptions

### MediaRecorder MP4 Container
- **Usage:** Record audio/video directly to MP4 format
- **Problem Fixed:** WebM-only recording; post-recording MP4 conversion overhead

### MediaRecorder H.264/H.265 Codec Updates
- **Usage:** H26x codec support improvements for recording
- **Problem Fixed:** VP8/VP9-only recording; poor compatibility with native players

### H265 (HEVC) in WebRTC
- **Usage:** HEVC codec support in RTCPeerConnection
- **Problem Fixed:** High-bandwidth video calls; inefficient H264 for 4K streaming

### OpusEncoder Signal/Application Params
- **Usage:** Control Opus encoder mode (VoIP, audio, restricted-low-delay)
- **Problem Fixed:** One-size-fits-all Opus encoding; suboptimal audio quality for use case

### `MediaStreamTrack` Support in Web Speech API
- **Usage:** Route speech recognition to a specific track
- **Problem Fixed:** Default mic only; no custom audio source for speech recognition

### Video Chapter in `MediaMetadata`
- **Usage:** Add chapter markers to media session metadata
- **Problem Fixed:** No chapter navigation in media controls; linear video seeking only

### `jitterBufferTarget` Attribute
- **Usage:** Tune audio jitter buffer target
- **Problem Fixed:** Fixed jitter buffer; no control over audio latency vs. stability tradeoff

### Document Picture-in-Picture: Hide Back-to-Tab Button
- **Usage:** Option to hide PiP back button
- **Problem Fixed:** Unwanted PiP close path; confusing UX for custom PiP implementations

### Document Picture-in-Picture: Propagate User Activation
- **Usage:** User activation carries into PiP window
- **Problem Fixed:** PiP window blocked from actions requiring user gesture

### Document Picture-in-Picture: Ignore Window Bounds Cache
- **Usage:** Don't restore previous PiP position
- **Problem Fixed:** Unwanted PiP position restoration; no control over initial placement

### Web Share API on macOS
- **Usage:** `navigator.share()` now works on macOS
- **Problem Fixed:** macOS share not supported; desktop sharing limitations

### Captured Surface Control
- **Usage:** Control shared tab (scroll, zoom) from presenter window
- **Problem Fixed:** No control over shared content; awkward screen sharing UX

### `CapturedSurfaceResolution`
- **Usage:** Get resolution of shared tab/screen
- **Problem Fixed:** Unknown shared content resolution; adaptive quality guesswork

### Canvas Floating Point Color Types
- **Usage:** `float16` pixel format support in Canvas 2D
- **Problem Fixed:** 8-bit color banding; HDR rendering in canvas

### `ImageSmoothingQuality` in PaintCanvas
- **Usage:** Set smoothing quality when painting in worklets
- **Problem Fixed:** Low-quality canvas rendering in worklets; no quality control

### Playout Statistics API for WebAudio
- **Usage:** Measure audio glitch rate and playout latency
- **Problem Fixed:** Blind audio quality monitoring; no metrics for WebAudio debugging

### Web Serial over Bluetooth on Android
- **Usage:** Serial API works over Bluetooth RFCOMM on Android
- **Problem Fixed:** No Bluetooth serial on Android mobile; IoT device management limitation

### WebHID on Dedicated Workers
- **Usage:** HID device access from worker threads
- **Problem Fixed:** Main thread HID blocking; UI freezing during device I/O

### `OffscreenCanvas` in Service Workers
- **Usage:** Render to canvas from service worker context
- **Problem Fixed:** No canvas rendering in background; offline image generation impossible

### Mesh2D Canvas API
- **Usage:** 2D mesh/gradient painting on Canvas
- **Problem Fixed:** Manual mesh gradient implementation; complex gradient effects requiring WebGL

---

## 7. WebGPU & WebAssembly

### WebGPU (Baseline 2025)
- **Usage:** Full GPU compute and rendering API — now cross-browser standard
- **Problem Fixed:** WebGL limitations (old OpenGL); no compute shaders; verbose low-level graphics

### WebGPU Extended Range (HDR) Support
- **Usage:** Render HDR content via WebGPU
- **Problem Fixed:** SDR-only web rendering; HDR display underutilization

### WebGPU Dual Source Blending
- **Usage:** Advanced blending using two fragment shader outputs
- **Problem Fixed:** Limited blending modes; complex blending requiring multiple passes

### WebGPU Clip Distances
- **Usage:** Clip geometry against custom planes in shaders
- **Problem Fixed:** Manual clipping in fragment shaders; inefficient discard-based clipping

### WebGPU `GPUCanvasContext.getConfiguration()`
- **Usage:** Retrieve current canvas context config
- **Problem Fixed:** No way to inspect WebGPU canvas configuration; state tracking overhead

### WebGPU 32-bit Float Texture Blending
- **Usage:** Hardware blending on float32 textures
- **Problem Fixed:** No blending on float textures; manual blend computation in shaders

### WebGPU `GPUAdapterInfo` from `GPUDevice`
- **Usage:** Expose adapter info via `device.adapterInfo`
- **Problem Fixed:** Adapter info only before device creation; no runtime GPU info

### WebGPU Texture View Usage
- **Usage:** Specify usage flags when creating texture views
- **Problem Fixed:** Overly broad texture permissions; security/validation errors

### WebGPU 1-Component Vertex Formats
- **Usage:** `unorm8`, `snorm8`, etc. for compact vertex data
- **Problem Fixed:** Wasted vertex buffer memory; no single-component vertex attributes

### WebGPU Subgroups (SIMD-within-Wavefront)
- **Usage:** Sub-group operations for GPU compute kernels
- **Problem Fixed:** No wavefront-level parallelism; inefficient GPU compute kernels

### WebGPU `GPUTextureView` for External Textures
- **Usage:** Bind external textures via view objects
- **Problem Fixed:** Copying external textures to GPU; video frame texture inefficiency

### WebGPU `copyBufferToBuffer` Overload
- **Usage:** Convenience overload for buffer copies
- **Problem Fixed:** Verbose copy parameters; common case boilerplate

### WebGPU `ServiceWorker` and `SharedWorker` Support
- **Usage:** Access GPU from background workers
- **Problem Fixed:** GPU access restricted to main thread; background GPU compute impossible

### WebGPU: `isFallbackAdapter` on `GPUAdapterInfo`
- **Usage:** Detect software fallback adapter
- **Problem Fixed:** Unknown fallback to CPU rendering; unexpected performance degradation

---

## 8. Performance & Scheduling

### `scheduler.yield()`
- **Usage:** Yield to browser between tasks without abandoning microtask queue
- **Problem Fixed:** `setTimeout` losing microtask context; main thread blocking causing jank

### Prioritized Task Scheduling (`scheduler.postTask()`)
- **Usage:** `scheduler.postTask(fn, { priority: 'background' })` — priority levels: `user-blocking`, `user-visible`, `background`
- **Problem Fixed:** All tasks equal priority; critical work delayed by non-essential tasks

### `scheduler.postTask()` with Signals
- **Usage:** `scheduler.postTask(fn, { signal })` — task priority and abort signals
- **Problem Fixed:** No way to cancel scheduled tasks; priority changes requiring task rebuild

### `PerformanceObserver` LCP + INP — Baseline
- **Usage:** Largest Contentful Paint + Interaction to Next Paint metrics
- **Problem Fixed:** Custom metric implementations; inconsistent performance measurement

### `animation.overallProgress`
- **Usage:** Read overall progress across all animations including delays
- **Problem Fixed:** Tracking individual animation progress; no unified animation timeline

### `console.timeStamp()` Extended API
- **Usage:** Add measurements and labels to DevTools flame chart from JS
- **Problem Fixed:** Blind performance profiling; no custom markers in DevTools

### ServiceWorkerStaticRouterTimingInfo
- **Usage:** Performance timing for SW static router bypasses
- **Problem Fixed:** Unmeasurable SW routing performance; invisible optimization gains

### Coarsened Cross-Origin `renderTime` in LCP
- **Usage:** Report `renderTime` even without TAO header (coarsened for privacy)
- **Problem Fixed:** Missing render timing for cross-origin content; incomplete LCP data

### `firstResponseHeadersStart` Navigation Timing
- **Usage:** New timing entry for first byte of response headers
- **Problem Fixed:** No TTFB measurement in Navigation Timing; server response blind spot

### `Document-Isolation-Policy`
- **Usage:** Relax cross-origin isolation requirements for `SharedArrayBuffer`
- **Problem Fixed:** COOP/COEP all-or-nothing; SAB requiring full isolation

### `Document-Policy: expect-no-linked-resources`
- **Usage:** Penalize pages that load unexpected subresources
- **Problem Fixed:** No server-side control over subresource loading; resource abuse

### Enable Web Applications to Understand Bimodal Performance Timings
- **Usage:** Origin trial to expose bi-modal load timing
- **Problem Fixed:** Averaged timings hiding bimodal loads; incomplete performance picture

### Freezing on Energy Saver
- **Usage:** Tabs frozen automatically when device is on Energy Saver mode
- **Problem Fixed:** Battery drain from background tabs; no energy-aware tab management

### Explicit Compile Hints
- **Usage:** `//# sourceURL` magic comments to eagerly compile specific functions
- **Problem Fixed:** Lazy compilation latency on hot paths; no opt-in eager compilation

---

## 9. Workers & Service Workers

### Web Locks API in SharedStorage
- **Usage:** `navigator.locks` inside Shared Storage worklets
- **Problem Fixed:** Race conditions in background storage; no synchronization primitives

### SharedWorker + ServiceWorker with WebGPU
- **Usage:** GPU access from background contexts
- **Problem Fixed:** GPU restricted to main thread; no background GPU compute

### WebHID on Dedicated Workers
- **Usage:** HID device access from worker threads
- **Problem Fixed:** Main thread HID blocking; UI freeze during device operations

### `srcdoc` Iframe Service Worker Inheritance
- **Usage:** `<iframe srcdoc>` can inherit SW controller
- **Problem Fixed:** `srcdoc` iframes without SW; broken offline in embedded content

### Service Worker Client URL Ignores `pushState`
- **Usage:** SW `client.url` reflects document URL, not history state
- **Problem Fixed:** SW seeing stale/incorrect URLs after pushState; routing mismatches

### SW `fetchLater` Prefetch Interception
- **Usage:** Service Workers intercept deferred fetch requests
- **Problem Fixed:** `fetchLater` bypassing SW; offline analytics loss

### `pushsubscriptionchange` Event on Resubscription
- **Usage:** Fires when push subscription is renewed
- **Problem Fixed:** Silent push subscription expiry; no renewal hook

### ServiceWorker Speculation Rules Prefetch
- **Usage:** SW can handle prefetch triggered by Speculation Rules
- **Problem Fixed:** Speculation bypassing SW; offline prefetch handling impossible

---

## 10. Privacy & Security APIs

### `scrollend` Event — Baseline
- **Usage:** Fires once scroll comes to rest (no more polling)
- **Problem Fixed:** Polling for scroll completion; `scroll` event spam causing jank

### Partitioned `:visited` Link History
- **Usage:** `:visited` styles scoped to top-level site + frame origin
- **Problem Fixed:** Cross-site visited link tracking; privacy leaks via `:visited`

### HSTS Tracking Prevention
- **Usage:** Clear HSTS state after cookie clearing to prevent tracking
- **Problem Fixed:** HSTS supercookies persisting after cookie clear; fingerprinting vector

### Blob URL Partitioning
- **Usage:** Blob URLs partitioned by top-level site
- **Problem Fixed:** Cross-site blob URL access; data leakage between embedded contexts

### Bounce Tracking Mitigations on HTTP Cache
- **Usage:** Prevent tracking via redirect chains using cache
- **Problem Fixed:** Bounce tracking through cache; redirect chain fingerprinting

### Cross-Site Ancestor Chain Bit for Cookies
- **Usage:** Cookie partition key includes ancestor chain info
- **Problem Fixed:** Incomplete cookie partitioning; ancestor context leakage

### Private Aggregation API: Contribution Limits
- **Usage:** Per-context limits for Shared Storage callers
- **Problem Fixed:** Unlimited aggregation contributions; privacy budget exhaustion

### Private Aggregation API: Client-Side Merging
- **Usage:** Merge contributions client-side to reduce noise
- **Problem Fixed:** Server-side aggregation noise; inefficient privacy budget usage

### Attribution Reporting: Remove Aggregatable Report Limit
- **Usage:** Uncap reports when trigger context ID is non-null
- **Problem Fixed:** Capped attribution reports; lost conversion data for known users

### Permissions Policy Reports for Iframes
- **Usage:** Violations from iframes generate Reporting API reports
- **Problem Fixed:** Invisible iframe permission violations; no centralized policy reporting

### Reduce Fingerprinting in Accept-Language
- **Usage:** Send only primary language by default
- **Problem Fixed:** Full language list fingerprinting; granular browser fingerprint

### HSTS for Localhost Excluded
- **Usage:** `Strict-Transport-Security` no longer persists for localhost
- **Problem Fixed:** HSTS pinning on localhost dev; stale HSTS breaking local dev

### `noopener-allow-popups` COOP Value
- **Usage:** Isolate page from opener while allowing `window.open` targets
- **Problem Fixed:** All-or-nothing opener isolation; legitimate popup scenarios blocked

### Private Network Access (PNA) HTTPS Requirement
- **Usage:** Mixed-content PNA requests require secure upgrade
- **Problem Fixed:** Insecure private network access; localhost CSRF attacks

### `X25519Kyber768` for TLS
- **Usage:** Post-quantum hybrid key exchange in TLS
- **Problem Fixed:** Quantum-vulnerable TLS key exchange; future decryption risk

### `Ed25519` in Web Cryptography API
- **Usage:** EdDSA signature algorithm
- **Problem Fixed:** No Ed25519 in browser crypto; external crypto libraries required

### `X25519` Algorithm in Web Cryptography
- **Usage:** Diffie-Hellman key agreement with Curve25519
- **Problem Fixed:** No X25519 key agreement; custom ECDH implementations

### Crash Reporting API: `is_top_level` + `visibility_state`
- **Usage:** Richer crash reports from the Reporting API
- **Problem Fixed:** Blind crash data; no context on page state at crash

### CSP Hash Reporting for Scripts
- **Usage:** Violation reports include hash of offending script
- **Problem Fixed:** Unknown CSP-violating scripts; manual hash calculation for debugging

---

## 11. Sensors & Device APIs

### Device Posture API
- **Usage:** Detect foldable device posture: `folded`, `continuous`
- **Problem Fixed:** Unknown foldable state; broken UX on fold/unfold

### Compute Pressure API
- **Usage:** Monitor CPU pressure: `nominal`, `fair`, `serious`, `critical`
- **Problem Fixed:** Blind CPU usage; no adaptive workload management

### Gamepad API Trigger-Rumble Extension
- **Usage:** Trigger individual left/right motor rumble
- **Problem Fixed:** All-or-nothing gamepad rumble; no haptic granularity

### Web Serial: `connected` Attribute + RFCOMM Events
- **Usage:** Know if serial port is connected; Bluetooth RFCOMM events
- **Problem Fixed:** Unknown serial connection state; no Bluetooth serial events

### Web Serial over Bluetooth Android
- **Usage:** Serial API supports Bluetooth on Android
- **Problem Fixed:** No Bluetooth serial on Android; IoT device management gap

### Viewport Segments Enumeration API
- **Usage:** Enumerate screen segments on foldable devices
- **Problem Fixed:** Unknown foldable layout; broken multi-screen experiences

### `navigator.cookieEnabled` Spec Alignment
- **Usage:** Returns correct value per spec in edge cases
- **Problem Fixed:** Incorrect cookie detection; false positives/negatives

### `toJSON()` on `GeolocationCoordinates` / `GeolocationPosition`
- **Usage:** Serialize geolocation results to JSON
- **Problem Fixed:** Manual geolocation serialization; postMessage complexity

### WebXR Hand Input Module Level 1
- **Usage:** Track hand and finger joints in WebXR sessions
- **Problem Fixed:** Raw controller-only input; no hand tracking in WebXR

### Direct Sockets API
- **Usage:** Low-level TCP/UDP socket access from isolated web apps
- **Problem Fixed:** No raw socket access; native wrapper required for network tools

### AudioContext Interrupted State
- **Usage:** `state === 'interrupted'` for OS-level audio interruptions
- **Problem Fixed:** Unknown audio interruption cause; no recovery trigger

---

## 12. Internationalization & Text

### `Intl.DurationFormat`
- **Usage:** Format durations like "3 hours, 14 minutes" in any locale
- **Problem Fixed:** Manual duration formatting; locale-inconsistent duration display

### `contenteditable="plaintext-only"`
- **Usage:** Paste and edit as plain text, stripping HTML
- **Problem Fixed:** Rich text paste in contenteditable; complex HTML sanitization on paste

### `caret-animation` CSS Property
- **Usage:** Control whether text cursor blinks or is static
- **Problem Fixed:** No control over caret blink; accessibility issues for sensitive users

### `font-language-override` CSS Property
- **Usage:** Override the language used by the font for glyph selection
- **Problem Fixed:** Wrong font glyphs for mixed-language text; no language override

### CSS `hyphenate-limit-chars`
- **Usage:** Control min chars before/after hyphen break
- **Problem Fixed:** Aggressive hyphenation with short words; poor typography control

### `text-justify` CSS Property
- **Usage:** Control justification algorithm (`inter-word`, `inter-character`)
- **Problem Fixed:** Single justification method; no granular justification control

### Language Support for `CanvasTextDrawingStyles`
- **Usage:** `lang` attribute honored when rendering canvas text
- **Problem Fixed:** Wrong font shaping in canvas; locale-ignored canvas text

### CSS `text-box`, `text-box-trim`, `text-box-edge`
- **Usage:** Trim leading/trailing line box space from text blocks
- **Problem Fixed:** Unwanted line box space; complex vertical alignment hacks

### `sideways-lr` / `sideways-rl` Writing Modes
- **Usage:** Sideways text for vertical scripts
- **Problem Fixed:** No vertical sideways text; complex rotation workarounds

### Multi-argument Alt Text in CSS Generated Content
- **Usage:** `content: "alt text" / "secondary"` for screen readers
- **Problem Fixed:** Single alt text in CSS content; no secondary description

### Ignore Letter-Spacing in Cursive Scripts
- **Usage:** Don't add letter-spacing between cursive glyphs
- **Problem Fixed:** Broken cursive connections with letter-spacing; poor typography

### `Intl` Improvements: Locale Extensions
- **Usage:** Additional locale negotiation improvements
- **Problem Fixed:** Incomplete locale matching; missing regional preferences

---

## 13. AI & Machine Learning APIs

### Translator API
- **Usage:** On-device translation between languages using browser's built-in AI model
- **Problem Fixed:** External translation API dependency; privacy concerns with cloud translation; offline translation

### Language Detector API
- **Usage:** Detect language of a text string using on-device model
- **Problem Fixed:** Manual language detection; external language identification API calls

### Summarizer API
- **Usage:** Summarize text on-device using built-in browser AI model
- **Problem Fixed:** External summarization services; privacy leaks sending text to cloud; API costs

### Writer API
- **Usage:** AI-assisted text writing/rewriting using browser model
- **Problem Fixed:** External AI writing tools; data privacy concerns; offline AI features

### Rewriter API
- **Usage:** Rephrase or transform text using on-device AI
- **Problem Fixed:** Cloud-dependent text transformation; no local AI rewrite capability

### LLM-Powered Abusive Notification Detection
- **Usage:** On-device ML flags abusive notification prompts (Android)
- **Problem Fixed:** Spam/scam notifications; no built-in notification safety filter

### `LanguageModel` API (Prompt API)
- **Usage:** Low-level access to on-device LLM for custom prompts
- **Problem Fixed:** No direct LLM access in browser; external AI API dependency; latency and cost

---

## 14. Web Authentication (WebAuthn / FedCM / Passkeys)

### WebAuthn Signal API
- **Usage:** Update browser credential store from relying party
- **Problem Fixed:** Stale credentials after server changes; credential desync

### `PublicKeyCredential.getClientCapabilities()`
- **Usage:** Query authenticator features before ceremony
- **Problem Failed:** Guessing authenticator support; failed auth on unsupported features

### WebAuthn Conditional Create
- **Usage:** Passkey upgrade during password login
- **Problem Fixed:** Separate passkey registration; migration friction

### WebAuthn JSON Serialization
- **Usage:** `.toJSON()` / `.fromJSON()` on credentials
- **Problem Fixed:** Manual base64url encoding; credential storage complexity

### FedCM Login Status API
- **Usage:** Browser-mediated login state for IdPs
- **Problem Fixed:** Third-party cookie dependency for SSO; cross-origin state tracking

### Device Bound Session Credentials (DBSC)
- **Usage:** Cryptographically bound session tokens
- **Problem Fixed:** Session cookie theft; credential reuse attacks

### Passkeys in Iframes
- **Usage:** Use passkeys from cross-origin iframes with permission
- **Problem Fixed:** Passkeys blocked in iframes; embedded checkout broken

---

## 15. Observers & Events

### `FileSystemObserver`
- **Usage:** File change events for Origin Private File System
- **Problem Fixed:** Polling for file changes; no reactive file system events

### Snap Events: `scrollsnapchange` + `scrollsnapchanging`
- **Usage:** Know which snap target scroll is approaching/reached
- **Problem Fixed:** Unknown snap target; predictive snap UI impossible

### `scrollend` Event
- **Usage:** Reliable event after scroll settles
- **Problem Fixed:** Polling for scroll completion; `scroll` event spam

### `ToggleEvent.source`
- **Usage:** Which element triggered a toggle
- **Problem Fixed:** Unknown toggle source; complex event delegation

### `pageswap` Event
- **Usage:** Before-navigation swap event for view transitions
- **Problem Fixed:** No cross-document navigation hook; state loss during transitions

### `NavigateEvent.sourceElement`
- **Usage:** The element that triggered the navigation
- **Problem Fixed:** Unknown navigation origin; analytics blind spot

### `beforematch` Event
- **Usage:** Fires when `hidden="until-found"` element is revealed
- **Problem Fixed:** No reveal notification; lazy content load timing unknown

### Observable API
- **Usage:** Reactive event streams as first-class primitives (`element.on('click')`)
- **Problem Fixed:** `addEventListener` boilerplate; complex event composition

### `CloseWatcher` API
- **Usage:** Standard close-gesture handling for custom overlays
- **Problem Fixed:** Escape key + back button + outside click handling; inconsistent overlay dismissal

### ARIA Notify API
- **Usage:** Programmatic accessibility announcements without live regions
- **Problem Fixed:** `aria-live` complexity; inconsistent screen reader announcements

### Dialog Toggle Events
- **Usage:** `toggle` event on `<dialog>` open/close
- **Problem Fixed:** MutationObserver for dialog state; manual event dispatch

### `visualViewport.onscrollend`
- **Usage:** `scrollend` on the visual viewport
- **Problem Fixed:** No scrollend on visual viewport; virtual keyboard scroll tracking

### Mutation Events Removal
- **Usage:** `DOMNodeInserted` etc. removed — use `MutationObserver`
- **Problem Fixed:** Performance-killing synchronous mutation events; main thread blocking

### `InteractionID` in `PerformanceEventTiming`
- **Usage:** Group related events into interactions
- **Problem Fixed:** Individual event timing; no interaction-level performance data

---

## 16. Navigation & Routing

### Navigation API
- **Usage:** Full SPA navigation: `navigation.navigate()`, `NavigationEvent`, history management
- **Problem Fixed:** `history.pushState` limitations; no intercept-able navigation; complex routing

### View Transitions API (SPA)
- **Usage:** `document.startViewTransition()` for animated same-page transitions
- **Problem Fixed:** Jarring DOM swaps; no native transition framework

### Cross-Document View Transitions (Same-Origin)
- **Usage:** Automatic animated transitions across page navigations
- **Problem Fixed:** MPA navigation flash; no transition between full page loads

### View Transitions in Iframes
- **Usage:** Trigger view transitions inside iframe navigations
- **Problem Fixed:** Broken transitions in embedded content; iframe navigation flash

### `view-transition-name: match-element`
- **Usage:** Auto-name view transition elements by DOM position
- **Problem Fixed:** Manual transition name assignment; element matching across pages

### View Transition Enhancements (2026)
- **Usage:** Transition type overrides, nested transitions
- **Problem Fixed:** Single transition per navigation; complex multi-element transitions

### `@view-transition { navigation: auto }`
- **Usage:** Enable cross-doc view transitions declaratively in CSS
- **Problem Fixed:** JS-only transition configuration; no CSS-based navigation transitions

### Prerender with `No-Vary-Search`
- **Usage:** Serve prerendered pages for varied query strings
- **Problem Fixed:** Prerender cache miss on query variations; redundant prerendering

### Speculation Rules: `target_hint`
- **Usage:** Hint target frame for speculative navigation
- **Problem Fixed:** Speculation targeting wrong frame; wasted prerender

### `pageswap` + `pagereveal` Events
- **Usage:** Hook into cross-document transition lifecycle
- **Problem Fixed:** No page lifecycle hooks for transitions; state timing uncertainty

### URL Pattern API — Baseline
- **Usage:** Pattern matching for URLs (routing without a library)
- **Problem Fixed:** Custom regex routing; path-to-regexp dependency; complex route matching

---

## 17. HTML New Elements & Attributes

### `<select>` Customizable (Appearance: base-select)
- **Usage:** Fully styleable `<select>` with custom arrow, options, listbox
- **Problem Fixed:** Unstyable native select; custom select component complexity

### `<select>` Customizable Listbox Mode
- **Usage:** Opt-in listbox rendering with `appearance: base-select`
- **Problem Fixed:** Unchangeable select dropdown; custom dropdown overlay complexity

### `<dialog>` Light Dismiss
- **Usage:** `closedby="any"` closes dialog on outside click
- **Problem Fixed:** Manual overlay click handling; inconsistent dismiss behavior

### `<dialog closedby="...">` Attribute
- **Usage:** Control dialog close behavior declaratively
- **Problem Fixed:** Imperative close logic; no HTML-level dialog control

### `popover` Attribute (Native Popovers)
- **Usage:** Native popover behavior with focus management
- **Problem Fixed:** Custom popover libraries; focus trap complexity

### `popover="hint"` Value
- **Usage:** Tooltip-style popover that dismisses on any interaction
- **Problem Fixed:** Persistent popovers for tooltips; manual tooltip management

### `command` + `commandfor` Attributes
- **Usage:** Invoke actions on elements declaratively from buttons
- **Problem Fixed:** Event listener boilerplate; JS for simple interactions

### `interestfor` Attribute
- **Usage:** Express interest in a target element (hover/focus prefetch)
- **Problem Fixed:** Wasteful prefetch; no intent-based loading

### `hidden="until-found"`
- **Usage:** Keep content searchable + fragment-navigable while visually hidden
- **Problem Fixed:** Find-in-page breaking on hidden content; inaccessible collapsible sections

### `<details>` + `<summary>` Styling Improvements
- **Usage:** `::details-content` pseudo, `open` state animation support
- **Problem Fixed:** Unstyleable details content; no details animation support

### `::details-content` Pseudo-Element
- **Usage:** Style the content portion of a `<details>` element
- **Problem Fixed:** Targeting only details content; complex selector workarounds

### `::search-text` Pseudo-Element
- **Usage:** Style text matched by browser Find-in-page
- **Problem Fixed:** Unstyable search highlights; inconsistent search highlighting

### `<geolocation>` Element
- **Usage:** Request geolocation permission via HTML (declarative)
- **Problem Fixed:** Imperative permission prompts; complex permission flows

### Import Maps `integrity` Field
- **Usage:** SRI verification for import-mapped modules
- **Problem Fixed:** No integrity for import maps; supply chain vulnerability

### `<script type="importmap">` Multiple Maps
- **Usage:** Multiple import maps per document
- **Problem Fixed:** Single import map limitation; complex module override scenarios

### Declarative Shadow DOM `shadowrootmode`
- **Usage:** Server-render shadow DOM in HTML with `<template shadowrootmode>`
- **Problem Fixed:** No SSR for shadow DOM; client-side shadow attachment flash

### `<link rel="facilitated-payment">`
- **Usage:** Payment integration hint
- **Problem Fixed:** No payment intent signaling; fragmented payment flows

### `<area>` `attributionsrc`
- **Usage:** Attribution Reporting support on area elements
- **Problem Fixed:** No attribution on image map areas; tracking gaps

### Select Parser Relaxation
- **Usage:** Allow richer HTML inside `<select>`
- **Problem Fixed:** Restricted select content; no icons/formatting in options

---

## 18. CSS APIs

### CSS `@layer` (Cascade Layers)
- **Usage:** Define cascade order: `@layer reset, base, components, utilities`
- **Problem Fixed:** `!important` wars; specificity conflicts; unpredictable CSS cascade

### CSS Container Queries
- **Usage:** Style elements based on parent container size, not viewport
- **Problem Fixed:** Component responsiveness requiring JS; viewport-only media queries

### CSS `:has()` Selector (Parent Selector)
- **Usage:** Select elements based on descendants: `.card:has(img)`
- **Problem Fixed:** No parent selector; JS for conditional parent styling

### CSS Nesting
- **Usage:** Native nested rules: `.card { & .title { } }`
- **Problem Fixed:** Preprocessor dependency (Sass/PostCSS); flat CSS limitations

### CSS `@scope`
- **Usage:** Scope CSS to specific DOM subtree: `@scope (.card) { img { } }`
- **Problem Fixed:** BEM naming complexity; CSS-in-JS for scoping; style leakage

### `@starting-style` Rule
- **Usage:** Animate elements as they enter DOM: entry animations in pure CSS
- **Problem Fixed:** JS for entry animations; no CSS-only enter animation

### CSS Individual Transform Properties
- **Usage:** `translate`, `rotate`, `scale` as independent properties
- **Problem Fixed:** Transform shorthand overrides; animating individual transforms

### CSS Scroll-Driven Animations
- **Usage:** Tie CSS animations to scroll position without JS
- **Problem Fixed:** JS scroll listeners causing jank; scroll animation complexity

### CSS Custom Highlight API
- **Usage:** Style arbitrary text ranges: `CSS.highlights.set('search', highlight)`
- **Problem Fixed:** DOM manipulation for highlighting; search result styling complexity

### CSS `@view-transition`
- **Usage:** Enable cross-doc view transitions declaratively: `navigation: auto`
- **Problem Fixed:** JS-only transition config; no CSS navigation transitions

---

## 19. PWA & System APIs

### Push API
- **Usage:** Receive push notifications when app is closed
- **Problem Fixed:** No background notifications; engagement requiring app open

### Background Sync API
- **Usage:** Defer actions until network available: `registration.sync.register('send-msgs')`
- **Problem Fixed:** Failed actions on poor network; no offline retry queue

### Periodic Background Sync API
- **Usage:** Schedule periodic background updates: `periodicSync.register('news-update')`
- **Problem Fixed:** No periodic background tasks; stale cached content

### Background Fetch API
- **Usage:** Download/upload large files across browser sessions
- **Problem Fixed:** Download cancelled on tab close; large file transfer fragility

### Badging API
- **Usage:** Show notification badges on app icons: `navigator.setAppBadge(5)`
- **Problem Fixed:** No unread count indicator; engagement visibility

### Web Share API
- **Usage:** Invoke native OS share sheet: `navigator.share({ url })`
- **Problem Fixed:** Custom share UI; no native sharing integration

### Payment Request API
- **Usage:** Native browser payment UI with multiple payment methods
- **Problem Fixed:** Custom checkout forms; fragmented payment integration

### Credential Management API
- **Usage:** Store/retrieve credentials: `navigator.credentials.store()`, `navigator.credentials.get()`
- **Problem Fixed:** Manual credential storage; no auto sign-in

### Launch Handler API
- **Usage:** Control PWA launch behavior: `"client_mode": "focus-existing"`
- **Problem Fixed:** Multiple PWA instances; no launch control

### Window Controls Overlay API
- **Usage:** Extend PWA content into title bar area
- **Problem Fixed:** Wasted title bar space; custom title bar complexity

### Screen Wake Lock API
- **Usage:** Prevent device screen from sleeping
- **Problem Fixed:** Screen timeout during active use; presentation interruptions

### EyeDropper API
- **Usage:** Let users pick color from screen: `new EyeDropper().open()`
- **Problem Fixed:** No native color picker from screen; design tool limitations

---

## 20. Miscellaneous / Experimental

### `highlightsFromPoint()` API
- **Usage:** Get Custom Highlights at a given coordinate
- **Problem Fixed:** Unknown highlights at position; complex highlight hit-testing

### Custom Highlight API
- **Usage:** Style arbitrary text ranges without modifying DOM
- **Problem Fixed:** DOM manipulation for text styling; search highlight complexity

### Cookie Store API
- **Usage:** Async, event-driven cookie access from workers
- **Problem Fixed:** Synchronous `document.cookie`; no worker cookie access

### Timestamps for RTC Encoded Frames
- **Usage:** Capture and process timing for encoded media frames
- **Problem Fixed:** Unknown frame timing; media sync complexity

### `Sec-CH-UA-Form-Factors` Client Hint
- **Usage:** Detect device form factor (phone, tablet, desktop, XR)
- **Problem Fixed:** UA string parsing; unreliable device detection

### SVG `context-fill` and `context-stroke`
- **Usage:** Use parent element's fill/stroke in SVG `<use>`
- **Problem Fixed:** Hardcoded SVG colors; no inherited SVG styling

### `SVGAElement` rel / relList Attributes
- **Usage:** `rel` attribute on SVG anchor elements
- **Problem Fixed:** No rel on SVG links; missing link relationship in SVG

### Support `transform` on `SVGSVGElement`
- **Usage:** Apply CSS transforms to `<svg>` root element
- **Problem Fixed:** Untransformable SVG root; complex SVG positioning

### `<use>` Referencing Root by Omitting Fragment
- **Usage:** `<use href="icons.svg">` references document root
- **Problem Fixed:** Fragment ID requirement; external SVG reference complexity

### `removeEventListener()` Signal Support
- **Usage:** Use `AbortSignal` to clean up listeners
- **Problem Fixed:** Manual listener removal tracking; leaked event listeners

### `setInterval` Minimum 1ms Removal
- **Usage:** `setInterval` no longer clamped to ≥1ms in foreground
- **Problem Fixed:** 1ms minimum throttling; sub-millisecond timing needs

### `concurrent smooth scrollIntoView()`
- **Usage:** Multiple simultaneous smooth scrolls no longer cancel each other
- **Problem Fixed:** Competing scrolls cancelling; unpredictable scroll behavior

### `scrollMargin` Property
- **Usage:** Space around an element excluded from scroll-snap alignment
- **Problem Fixed:** Snap alignment ignoring margins; misaligned snap targets

### `scrollbar-color` Property
- **Usage:** Color scrollbars without vendor prefixes
- **Problem Fixed:** Vendor-prefixed scrollbar styling; cross-browser scrollbar theming

### `ProgressEvent` Double Type for loaded/total
- **Usage:** Double precision for progress values
- **Problem Fixed:** Integer overflow on large uploads; inaccurate progress for files >2GB

### Escape `<` and `>` in Attribute Serialization
- **Usage:** `element.outerHTML` properly escapes angle brackets in attributes
- **Problem Fixed:** Broken HTML serialization; XSS via attribute injection

### `::search-text` Pseudo-Element
- **Usage:** Style browser Find-in-page highlighted text
- **Problem Fixed:** Unstyable search results; inconsistent search highlight appearance

### `caret-shape` CSS Property
- **Usage:** Control text cursor shape (bar, block, underscore)
- **Problem Fixed:** No cursor shape control; accessibility for visually impaired

### Origin API
- **Usage:** `location.origin` as a proper structured object
- **Problem Fixed:** Manual origin parsing; string-based origin comparison

### Web Bluetooth API Improvements
- **Usage:** Stable updates for Bluetooth device pairing
- **Problem Fixed:** Experimental Bluetooth stability; pairing reliability

### `AudioOutput Devices API`: `setDefaultSinkId()`
- **Usage:** Set default audio output device for `<audio>`/`<video>`
- **Problem Fixed:** Default speaker only; no audio output selection

### `Screen Wake Lock API` Improvements
- **Usage:** Better integration with page lifecycle
- **Problem Fixed:** Wake lock loss on visibility change; poor lifecycle integration

---

## SUMMARY TABLE

| Category | # Features | Key Problems Solved |
|----------|-----------|---------------------|
| JavaScript Language | 26 | Async boilerplate, set math, resource management, cross-realm checks |
| DOM & HTML | 28 | State-preserving moves, XSS sanitization, native popovers/dialogs |
| Storage & File System | 11 | File watching, cross-site storage, bulk DB reads |
| Fetch & Networking | 17 | Deferred fetch, backpressure, Zstd compression, prefetch |
| Auth & Identity | 17 | Passwordless auth, SSO without cookies, session theft prevention |
| Media & Graphics | 25 | Native MP4 recording, PiP features, HEVC WebRTC, canvas HDR |
| WebGPU & WASM | 14 | GPU compute, HDR rendering, 64-bit Wasm memory, async Wasm |
| Performance | 14 | Task scheduling, yielding, energy-aware freezing, flame chart markers |
| Workers | 8 | Background GPU, worker HID, SW prefetch interception |
| Privacy & Security | 20 | Post-quantum TLS, Ed25519 crypto, partitioned visited links |
| Sensors & Device | 11 | CPU pressure, foldable posture, Bluetooth serial on Android |
| i18n & Text | 12 | Duration formatting, plaintext contenteditable, text justification |
| AI & ML | 7 | On-device translation, summarization, LLM prompts, rewriting |
| WebAuthn | 7 | Credential sync, passkey upgrades, device-bound sessions |
| Observers & Events | 15 | Scroll end, file changes, close gestures, interaction grouping |
| Navigation | 11 | SPA routing, view transitions, URL patterns, prerendering |
| HTML Elements | 20 | Styleable selects, declarative shadow DOM, searchable hidden content |
| CSS APIs | 9 | Cascade layers, parent selector, container queries, nesting, scoping |
| PWA & System | 12 | Background sync, push notifications, badging, native share/payment |
| Miscellaneous | 23 | Cookie store, scrollbar theming, AbortSignal cleanup, origin parsing |
| **TOTAL** | **~300** | |

---

*Compiled April 2026 | Sources: MDN, web.dev, Chrome Platform Status, Can I Use*
