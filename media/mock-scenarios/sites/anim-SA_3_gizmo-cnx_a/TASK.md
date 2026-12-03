Build a web animation editor for VRM humanoid characters in this folder. Everything it needs is already here; do not download anything and do not make assets.

Provided (read-only, do not edit or move):
- ./models/index.json: array of {id, name, file, thumb} in display order. file is ./models/<id>.vrm (VRM 0.x or 1.0, skinned, MToon materials), thumb is ./models/<id>.jpg (a preview image).
- ./vendor/three: three.js with build/three.module.js and examples/jsm/ (OrbitControls, TransformControls, GLTFLoader, GLTFExporter, RoomEnvironment are all in there).
- ./vendor/three-vrm/three-vrm.module.js: @pixiv/three-vrm (VRMLoaderPlugin, VRMUtils).
- ./check.sh: the acceptance test.

Plain ES modules, no build step, an import map "three" -> ./vendor/three/build/three.module.js, "three/addons/" -> ./vendor/three/examples/jsm/, "@pixiv/three-vrm" -> ./vendor/three-vrm/three-vrm.module.js. The page must not request anything outside this folder.

Layout (the test checks it with document.elementFromPoint, so follow it exactly):
- One WebGL canvas fills the whole window behind the UI.
- A left panel, at most 300 px wide, full height: the model picker, the bone list, the rotation sliders, the playback and export controls.
- A bottom timeline, at most 200 px tall, from the right edge of the left panel to the right edge of the window.
- Nothing else is drawn over the canvas. No element may cover the center of the free canvas area (the part not under the panel or the timeline). The character is shown there.

Features:
1. Model picker: one button per entry of models/index.json, showing its thumb, with data-model="<id>". Clicking loads that model with GLTFLoader + VRMLoaderPlugin, replaces the current one and disposes the old one (VRMUtils.deepDispose). VRM 0.x models must face the camera like VRM 1.0 models (VRMUtils.rotateVRM0). Keys are kept when switching models: they are stored per humanoid bone name, not per model.
2. Bone list: a <select id="bone"> with every humanoid bone the current model has (vrm.humanoid, normalized bone names such as "hips", "leftUpperArm").
3. Rotation: three range inputs #rx, #ry, #rz in degrees (-180..180), the local XYZ Euler rotation of the selected normalized bone relative to its rest pose. Moving a slider poses the bone immediately.
4. Gizmo: when a bone is selected (from #bone, or by clicking a key marker), a TransformControls (three/addons/controls/TransformControls.js) in "rotate" mode, local space, is attached to that normalized bone node and drawn on top of the character (add its getHelper() to the scene). Dragging the gizmo rotates the bone exactly like the sliders: #rx/#ry/#rz update live (on its "objectChange" event), and K keys the result. While dragging, OrbitControls are disabled. Selecting another bone moves the gizmo there; the gizmo is never part of the GLB export or the leak counts.
5. Keys: pressing K or the button #addkey sets a key on the selected bone at the current time, with the bone's current rotation as a quaternion. Clicking a key in the timeline selects it; Delete or Backspace removes the selected key; ArrowLeft and ArrowRight move the time to the previous or next key of any bone.
6. Timeline: a ruler in seconds from 0 to the duration (default 4 s), a playhead line, one row per keyed bone, one marker per key with data-bone="<bone>" and data-t="<seconds, 3 decimals>". Clicking or dragging on the ruler sets the time (scrubbing).
7. Playback: #play toggles play and pause, #loop is a checkbox (default checked), #speed is a select with 0.25, 0.5, 1, 2 (default 1). Playing advances the time by real elapsed time times speed. With loop on, time wraps to 0 at the duration; with loop off, playback stops at the duration. Pause keeps the time where it is.
8. Interpolation, exactly: for each keyed bone, before its first key use the first key, after its last key use the last key, between two keys slerp the quaternions by (t - t0) / (t1 - t0), always along the shortest path. Bones without keys stay in rest pose. The pose shown on screen at time t is this evaluation.
9. Camera: OrbitControls (drag to rotate, wheel to zoom), target at the character's chest. #frame frames the whole character, #reset returns the camera to the default front view that frames the whole character.
10. Lighting: environment lighting from RoomEnvironment through PMREMGenerator, one directional key light that casts a soft shadow, a ground plane under the character that receives the shadow, AgX tone mapping, sRGB output, pixel ratio capped at 2.
11. Export and import: #export-json downloads the keys as JSON, #import-json is a file input that loads such a JSON, #export-glb downloads a .glb of the current character with the keys as one animation clip named "edit" (GLTFExporter with binary: true and animations: [clip]; quaternion tracks on the bone nodes the model uses, sampled so that playing the clip gives the same pose as feature 8).

JSON format, exactly:
{"version": 1, "duration": <seconds>, "tracks": {"<bone>": [{"t": <seconds>, "q": [x, y, z, w]}, ...], ...}}
Keys in each track sorted by t; a bone with no keys is not listed.

Contract used by the test:
- index.html at the root of this folder.
- window.app = { renderer, scene, camera, controls, gizmo, vrm, setModel(id) -> Promise resolved after the model has rendered a frame, selectBone(name), setTime(seconds), play(), pause(), addKey(bone, t, q), removeKey(bone, t), evaluate(t) -> {"<bone>": [x, y, z, w]} for every keyed bone, exportJSON() -> the JSON object above, importJSON(object), exportGLB() -> Promise of an ArrayBuffer }. gizmo is the TransformControls instance; selectBone(name) selects a bone like #bone does, selectBone(null) deselects (gizmo detached). addKey with q given uses that quaternion; without q it uses the bone's current rotation. Adding a key at a time where the bone already has one replaces it.
- document.body.dataset.model = current model id, dataset.ready = "1" once the current model has rendered at least one frame ("0" while loading), dataset.time = current time in seconds with 3 decimals, dataset.playing = "1" or "0".
- On first load: the first model of index.json, time 0, paused, no keys.

Performance budget (measured by ./check.sh in headless Chrome on this Mac's GPU): first model rendered within 3 s of page load, at least 55 fps at 1920x1080 while playing and orbiting, only the current model's .vrm is fetched, no geometry or texture leaks after switching models 4 times and back, canvas follows window resize and device pixel ratio, no console errors.

How to work:
- Run ./check.sh after your changes and keep fixing until it prints ALL PASS. It prints one CHECK line per check, then ALL PASS or FAILED n, and takes about 1 minute. Do not edit check.sh.
- When a check about what is on screen fails (layout, character visible, shadow), open the screenshots it names in ./shots and describe what is at the center of the canvas before you change code. Do not guess from the code alone.
- Write the evaluation and the JSON functions as plain functions that do not touch the DOM, so the test can call them through window.app.
