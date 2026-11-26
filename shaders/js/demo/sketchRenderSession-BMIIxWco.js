import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { S as Float, a as groupHasUniform, g as scanUniformDeclarations, h as removeUniformDeclarations, o as uniformKeys, s as Webcam, v as normalizeSketchPlayback, x as Bool, y as sketchPlaybackFade } from "./masterVolume-DXg2LTlL.js";
import { A as getTexturePreviewOverride, B as textureColorSpace, F as rememberRecentTextureUrl, M as getTextureUrlRefresh, N as previewUrl, R as setTextureUrlFailure, S as NO_WEBCAM_URL, _ as resumeAudioSources, a as CombinedAudioTexture, i as AudioTransport, o as MIXED_AUDIO_UNIFORMS, r as AudioTextureSource, u as audioSettings, w as WEBCAM_TEXTURE_KEY, z as splatSpriteUrl } from "./audioSourceUrl-FhsBMQZU.js";
import { t as __vitePreload } from "./preload-helper-ARKYL6bp.js";
//#region src/shaderlibrary/timeControls.ts
function setupKioskIdle() {
	let idleTimer = 0;
	const hide = () => document.body.classList.add("kiosk-idle");
	const show = () => {
		document.body.classList.remove("kiosk-idle");
		window.clearTimeout(idleTimer);
		idleTimer = window.setTimeout(hide, 2e3);
	};
	window.addEventListener("pointermove", show);
	window.addEventListener("pointerdown", show);
	window.addEventListener("pointerleave", hide);
	window.addEventListener("keydown", show);
	document.addEventListener("fullscreenchange", show);
	show();
}
function setupTimeControls(controls) {
	return configureTimeControls(controls, resumeAudioSources);
}
function configureTimeControls(controls, resumeAudio, root = document) {
	const panel = root.querySelector("#timecontrols-panel");
	if (!panel) return () => {};
	const button = (id) => panel.querySelector(`#timecontrols-${id}`);
	const restart = button("restart");
	const play = button("play");
	const fullscreen = button("fullscreen");
	const seek = panel.querySelector("#timecontrols-seek");
	const output = panel.querySelector("#timecontrols-time");
	let lastPointerMovement = performance.now();
	let wasFullscreen = false;
	const showControls = () => {
		lastPointerMovement = performance.now();
		panel.classList.remove("timecontrols-idle");
	};
	window.addEventListener("pointermove", showControls);
	window.addEventListener("pagehide", () => window.removeEventListener("pointermove", showControls), { once: true });
	let dragging = false;
	let audioKey = null;
	let waitingForStart = false;
	let waitingForInteraction = false;
	const start = document.createElement("button");
	start.type = "button";
	start.className = "playback-start";
	const startIcon = document.createElement("span");
	startIcon.className = "playback-start-icon";
	startIcon.setAttribute("aria-hidden", "true");
	const startText = document.createElement("span");
	startText.textContent = "Click to start sketch";
	start.append(startIcon, startText);
	start.setAttribute("aria-label", "Start playback");
	start.hidden = true;
	const enableAudio = document.createElement("button");
	enableAudio.type = "button";
	enableAudio.className = "playback-start playback-enable-audio";
	enableAudio.textContent = "Click needed to enable audio";
	enableAudio.hidden = true;
	if (controls.audioKey) root.querySelector("#canvas")?.parentElement?.append(start, enableAudio);
	enableAudio.addEventListener("click", () => {
		resumeAudio();
	});
	start.addEventListener("click", async () => {
		await resumeAudio();
		if (!controls.playing()) controls.togglePlaying();
	});
	restart.addEventListener("click", () => controls.seek(0));
	play.addEventListener("click", controls.togglePlaying);
	fullscreen.addEventListener("click", controls.toggleFullscreen);
	const pauseForSeek = () => {
		if (controls.playing()) controls.togglePlaying();
	};
	seek.addEventListener("pointerdown", () => {
		dragging = true;
		pauseForSeek();
	});
	const finishSeek = () => {
		if (!dragging) return;
		dragging = false;
	};
	window.addEventListener("pointerup", finishSeek);
	window.addEventListener("pointercancel", finishSeek);
	seek.addEventListener("input", () => {
		const time = seek.valueAsNumber;
		pauseForSeek();
		controls.seek(time);
	});
	window.addEventListener("keydown", (event) => {
		if (document.body.classList.contains("demo-editor") && !document.body.classList.contains("demo-viewer") && !document.body.classList.contains("kiosk") && document.querySelector(".demo-timeline-body")?.getClientRects().length) return;
		if (event.code !== "Space" || event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || root === document && !panel.getClientRects().length && !document.getElementById("demo-panel")) return;
		const target = event.target;
		if (target instanceof Element) {
			if (target.closest("dialog, .master-volume")) return;
			if (target !== seek && target.closest("input, textarea, select, [contenteditable], [role=textbox], .monaco-editor")) return;
			if (target.closest("button, a, [role=button], dialog") && !panel.contains(target) && !target.closest("#demo-panel")) return;
		}
		event.preventDefault();
		event.stopPropagation();
		if (!event.repeat) controls.togglePlaying();
	}, { capture: true });
	const label = (element, text) => {
		if (element.title === text) return;
		element.title = text;
		element.setAttribute("aria-label", text);
	};
	const format = (time) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;
	return () => {
		const fullscreenActive = controls.fullscreen();
		if (fullscreenActive !== wasFullscreen) showControls();
		wasFullscreen = fullscreenActive;
		panel.classList.toggle("timecontrols-idle", fullscreenActive && document.body.classList.contains("demo-editor") && performance.now() - lastPointerMovement >= 2e3);
		startText.textContent = document.body.classList.contains("demo-editor") ? "Click to start demo" : "Click to start sketch";
		const nextAudioKey = controls.audioKey?.() ?? null;
		const audioChanged = nextAudioKey !== audioKey;
		audioKey = nextAudioKey;
		if (!nextAudioKey) waitingForStart = false;
		if (nextAudioKey && audioChanged && !controls.autoplayAudio) {
			waitingForStart = true;
			if (controls.playing()) controls.togglePlaying();
			controls.seek(0);
		}
		if (controls.playing()) waitingForStart = false;
		const status = controls.status?.() ?? "";
		const buffering = /^(Loading|Buffering)/.test(status);
		const needsInteraction = status === "Tap to enable audio";
		if (audioChanged) waitingForInteraction = false;
		if (needsInteraction && !controls.playing()) waitingForInteraction = true;
		if (controls.playing()) waitingForInteraction = false;
		const demoEditor = document.body.classList.contains("demo-editor") && !document.body.classList.contains("demo-viewer") && !document.body.classList.contains("kiosk");
		enableAudio.hidden = !demoEditor || !needsInteraction;
		start.hidden = demoEditor || !(needsInteraction || waitingForInteraction || nextAudioKey && waitingForStart);
		const duration = controls.duration();
		const time = Math.max(0, controls.time());
		seek.max = String(duration);
		if (!dragging) seek.value = String(Math.min(time, duration));
		const timeText = `${format(time)} / ${format(duration)}`;
		if (output.textContent !== timeText) output.textContent = timeText;
		output.title = status;
		output.setAttribute("aria-busy", String(buffering));
		seek.setAttribute("aria-valuetext", timeText);
		const playing = controls.playing();
		const playLabel = playing ? "Pause playback" : "Play playback";
		if (play.title !== playLabel) {
			label(play, playLabel);
			const icon = play.querySelector("span");
			if (playing) {
				delete icon.dataset.icon;
				icon.textContent = "❚❚";
			} else {
				icon.dataset.icon = "symbol play";
				icon.textContent = "";
			}
		}
		label(fullscreen, controls.fullscreen() ? "Exit fullscreen" : "Fullscreen");
		fullscreen.disabled = !controls.canFullscreen();
	};
}
//#endregion
//#region src/shaderlibrary/Interaction.ts
var KEY_CODES = [
	...Array.from({ length: 26 }, (_, i) => `Key${String.fromCharCode(65 + i)}`),
	...Array.from({ length: 10 }, (_, i) => `Digit${i}`),
	"Space",
	"Enter",
	"Escape",
	"Tab",
	"Backspace",
	"Delete",
	"Insert",
	"Home",
	"End",
	"PageUp",
	"PageDown",
	"ArrowLeft",
	"ArrowRight",
	"ArrowUp",
	"ArrowDown",
	"ShiftLeft",
	"ShiftRight",
	"ControlLeft",
	"ControlRight",
	"AltLeft",
	"AltRight",
	"MetaLeft",
	"MetaRight",
	"Backquote",
	"Minus",
	"Equal",
	"BracketLeft",
	"BracketRight",
	"Backslash",
	"Semicolon",
	"Quote",
	"Comma",
	"Period",
	"Slash",
	"CapsLock",
	"NumLock",
	"ScrollLock",
	"PrintScreen",
	"Pause",
	"ContextMenu",
	"IntlBackslash",
	"IntlRo",
	"IntlYen",
	...Array.from({ length: 24 }, (_, i) => `F${i + 1}`),
	...Array.from({ length: 10 }, (_, i) => `Numpad${i}`),
	"NumpadAdd",
	"NumpadSubtract",
	"NumpadMultiply",
	"NumpadDivide",
	"NumpadDecimal",
	"NumpadEnter",
	"NumpadEqual",
	"NumpadComma"
];
function keyConstant(code) {
	if (code.startsWith("Key")) return "KEY_" + code.slice(3);
	if (code.startsWith("Digit")) return "KEY_" + code.slice(5);
	return "KEY_" + code.replace(/([a-z])([A-Z0-9])/g, "$1_$2").toUpperCase();
}
function createInteraction(canvas, codes) {
	const empty = () => ({
		pressed: 0,
		timeSincePressed: -1,
		timeSinceReleased: -1,
		pressedThisFrame: 0,
		releasedThisFrame: 0,
		cancelled: 0,
		pressPosition: [0, 0],
		releasePosition: [0, 0],
		since: -1,
		releasedAt: -1
	});
	const keyboard = [...codes.map(empty), empty()];
	const mouse = Array.from({ length: 6 }, empty);
	const indexes = new Map(codes.map((code, i) => [code, i]));
	const controller = new AbortController();
	const options = {
		capture: true,
		signal: controller.signal
	};
	canvas.addEventListener("contextmenu", (event) => event.preventDefault(), options);
	let pointerId = null;
	let position = [.5, .5];
	const frame = [];
	for (const [name, states] of [["u_keyboard", keyboard], ["u_mouseButtons", mouse]]) states.forEach((_, i) => {
		for (const field of [
			"pressed",
			"timeSincePressed",
			"timeSinceReleased",
			"pressedThisFrame",
			"releasedThisFrame"
		]) frame.push([`${name}[${i}].${field}`, [field.startsWith("timeSince") ? -1 : 0]]);
		if (name === "u_mouseButtons") frame.push([`${name}[${i}].pressPosition`, [0, 0]], [`${name}[${i}].releasePosition`, [0, 0]], [`${name}[${i}].cancelled`, [0]]);
	});
	let revision = 0;
	const changeState = (state, pressed, cancelled = false) => {
		if (Boolean(state.pressed) === pressed) return;
		const now = performance.now();
		state.pressed = Number(pressed);
		if (pressed) {
			state.since = now;
			state.timeSincePressed = 0;
			state.pressedThisFrame = 1;
			state.pressPosition = position.slice();
		} else if (cancelled) state.cancelled = 1;
		else {
			state.releasedAt = now;
			state.timeSinceReleased = 0;
			state.releasedThisFrame = 1;
			state.releasePosition = position.slice();
		}
	};
	const change = (state, pressed, cancelled = false) => {
		const group = keyboard.includes(state) ? keyboard : mouse;
		const any = group[group.length - 1];
		if (state === any || Boolean(state.pressed) === pressed) return;
		changeState(state, pressed, cancelled);
		changeState(any, group.some((entry) => entry !== any && Boolean(entry.pressed)), cancelled);
		if (pressed) {
			any.since = state.since;
			any.timeSincePressed = 0;
			any.pressedThisFrame = 1;
			any.pressPosition = position.slice();
		} else if (cancelled) any.cancelled = 1;
		else {
			any.releasedAt = state.releasedAt;
			any.timeSinceReleased = 0;
			any.releasedThisFrame = 1;
			any.releasePosition = position.slice();
		}
	};
	const cancel = () => {
		for (const state of [...keyboard, ...mouse]) {
			state.pressedThisFrame = 0;
			state.releasedThisFrame = 0;
			change(state, false, true);
		}
		pointerId = null;
	};
	const key = (event, pressed) => {
		const index = indexes.get(event.code);
		if (index === void 0) return;
		if (pressed && event.repeat) return;
		change(keyboard[index], pressed);
		if (!pressed && (event.code === "MetaLeft" || event.code === "MetaRight")) for (const state of keyboard) change(state, false, true);
	};
	window.addEventListener("keydown", (event) => key(event, true), options);
	window.addEventListener("keyup", (event) => key(event, false), options);
	window.addEventListener("blur", cancel, options);
	document.addEventListener("visibilitychange", () => {
		if (document.hidden) cancel();
	}, options);
	const updatePosition = (event) => {
		const rect = canvas.getBoundingClientRect();
		const aspect = canvas.width / Math.max(1, canvas.height);
		const wide = rect.width / Math.max(1, rect.height) > aspect;
		const width = Math.max(1, wide ? rect.height * aspect : rect.width);
		const height = Math.max(1, wide ? rect.height : rect.width / aspect);
		const left = rect.left + (rect.width - width) * .5;
		const top = rect.top + (rect.height - height) * .5;
		position = [(event.clientX - left) / width, 1 - (event.clientY - top) / height];
	};
	const buttons = (event) => {
		const mask = event.buttons;
		[
			1,
			4,
			2,
			8,
			16
		].forEach((bit, i) => change(mouse[i], Boolean(mask & bit)));
	};
	canvas.addEventListener("pointerdown", (event) => {
		if (pointerId !== null && pointerId !== event.pointerId) return;
		if (event.pointerType !== "mouse" && !event.isPrimary) return;
		pointerId = event.pointerId;
		updatePosition(event);
		buttons(event);
		canvas.setPointerCapture(event.pointerId);
	}, options);
	window.addEventListener("pointermove", (event) => {
		if (pointerId === null && event.target === canvas && event.pointerType === "mouse" && !event.buttons) {
			updatePosition(event);
			return;
		}
		if (pointerId !== event.pointerId) return;
		updatePosition(event);
		buttons(event);
	}, options);
	window.addEventListener("pointerup", (event) => {
		if (pointerId !== event.pointerId) return;
		updatePosition(event);
		buttons(event);
		if (!event.buttons) pointerId = null;
	}, options);
	const cancelPointer = (event) => {
		if (pointerId !== event.pointerId) return;
		for (const state of mouse) change(state, false, true);
		pointerId = null;
	};
	canvas.addEventListener("pointercancel", cancelPointer, options);
	canvas.addEventListener("lostpointercapture", cancelPointer, options);
	return {
		keyboard,
		mouse,
		get position() {
			return position;
		},
		get frame() {
			return frame;
		},
		get revision() {
			return revision;
		},
		beginFrame() {
			const now = performance.now();
			let cursor = 0;
			let changed = false;
			const write = (values) => {
				const target = frame[cursor++][1];
				if (typeof values === "number") {
					if (target[0] !== values) changed = true;
					target[0] = values;
				} else values.forEach((value, i) => {
					if (target[i] !== value) changed = true;
					target[i] = value;
				});
			};
			for (const [name, states] of [["u_keyboard", keyboard], ["u_mouseButtons", mouse]]) for (const state of states) {
				if (state.since >= 0) state.timeSincePressed = Math.max(0, (now - state.since) / 1e3);
				if (state.releasedAt >= 0) state.timeSinceReleased = Math.max(0, (now - state.releasedAt) / 1e3);
				for (const field of [
					"pressed",
					"timeSincePressed",
					"timeSinceReleased",
					"pressedThisFrame",
					"releasedThisFrame"
				]) write(state[field]);
				if (name === "u_mouseButtons") {
					write(state.pressPosition);
					write(state.releasePosition);
					write(state.cancelled);
				}
				state.pressedThisFrame = state.releasedThisFrame = state.cancelled = 0;
			}
			if (changed) revision++;
		},
		reset() {
			cancel();
			for (const state of [...keyboard, ...mouse]) Object.assign(state, empty());
			for (const [name, values] of frame) values.fill(name.endsWith(".timeSincePressed") || name.endsWith(".timeSinceReleased") ? -1 : 0);
			revision++;
		},
		destroy() {
			cancel();
			controller.abort();
		}
	};
}
//#endregion
//#region src/shaderlibrary/includes/common.frag?raw
var common_default = "#version 300 es\nprecision highp float;\n\nstruct KeyboardAction {\n    float pressed;\n    float timeSincePressed;\n    float timeSinceReleased;\n    float pressedThisFrame;\n    float releasedThisFrame;\n};\nstruct MouseAction {\n    float pressed;\n    float timeSincePressed;\n    float timeSinceReleased;\n    float pressedThisFrame;\n    float releasedThisFrame;\n    vec2 pressPosition;\n    vec2 releasePosition;\n    float cancelled;\n};\n// Per-key state and timing; index with KEY_* constants or KEY_ANY.\nuniform KeyboardAction u_keyboard[122];\n// Per-button state, timing, and positions; index with MOUSE_* constants or MOUSE_ANY.\nuniform MouseAction u_mouseButtons[6];\nconst int KEY_COUNT = 121;\nconst int KEY_ANY = KEY_COUNT;\nconst int MOUSE_COUNT = 5;\nconst int MOUSE_ANY = MOUSE_COUNT;\nconst int KEY_A = 0;\nconst int KEY_B = 1;\nconst int KEY_C = 2;\nconst int KEY_D = 3;\nconst int KEY_E = 4;\nconst int KEY_F = 5;\nconst int KEY_G = 6;\nconst int KEY_H = 7;\nconst int KEY_I = 8;\nconst int KEY_J = 9;\nconst int KEY_K = 10;\nconst int KEY_L = 11;\nconst int KEY_M = 12;\nconst int KEY_N = 13;\nconst int KEY_O = 14;\nconst int KEY_P = 15;\nconst int KEY_Q = 16;\nconst int KEY_R = 17;\nconst int KEY_S = 18;\nconst int KEY_T = 19;\nconst int KEY_U = 20;\nconst int KEY_V = 21;\nconst int KEY_W = 22;\nconst int KEY_X = 23;\nconst int KEY_Y = 24;\nconst int KEY_Z = 25;\nconst int KEY_0 = 26;\nconst int KEY_1 = 27;\nconst int KEY_2 = 28;\nconst int KEY_3 = 29;\nconst int KEY_4 = 30;\nconst int KEY_5 = 31;\nconst int KEY_6 = 32;\nconst int KEY_7 = 33;\nconst int KEY_8 = 34;\nconst int KEY_9 = 35;\nconst int KEY_SPACE = 36;\nconst int KEY_ENTER = 37;\nconst int KEY_ESCAPE = 38;\nconst int KEY_TAB = 39;\nconst int KEY_BACKSPACE = 40;\nconst int KEY_DELETE = 41;\nconst int KEY_INSERT = 42;\nconst int KEY_HOME = 43;\nconst int KEY_END = 44;\nconst int KEY_PAGE_UP = 45;\nconst int KEY_PAGE_DOWN = 46;\nconst int KEY_ARROW_LEFT = 47;\nconst int KEY_ARROW_RIGHT = 48;\nconst int KEY_ARROW_UP = 49;\nconst int KEY_ARROW_DOWN = 50;\nconst int KEY_SHIFT_LEFT = 51;\nconst int KEY_SHIFT_RIGHT = 52;\nconst int KEY_CONTROL_LEFT = 53;\nconst int KEY_CONTROL_RIGHT = 54;\nconst int KEY_ALT_LEFT = 55;\nconst int KEY_ALT_RIGHT = 56;\nconst int KEY_META_LEFT = 57;\nconst int KEY_META_RIGHT = 58;\nconst int KEY_BACKQUOTE = 59;\nconst int KEY_MINUS = 60;\nconst int KEY_EQUAL = 61;\nconst int KEY_BRACKET_LEFT = 62;\nconst int KEY_BRACKET_RIGHT = 63;\nconst int KEY_BACKSLASH = 64;\nconst int KEY_SEMICOLON = 65;\nconst int KEY_QUOTE = 66;\nconst int KEY_COMMA = 67;\nconst int KEY_PERIOD = 68;\nconst int KEY_SLASH = 69;\nconst int KEY_CAPS_LOCK = 70;\nconst int KEY_NUM_LOCK = 71;\nconst int KEY_SCROLL_LOCK = 72;\nconst int KEY_PRINT_SCREEN = 73;\nconst int KEY_PAUSE = 74;\nconst int KEY_CONTEXT_MENU = 75;\nconst int KEY_INTL_BACKSLASH = 76;\nconst int KEY_INTL_RO = 77;\nconst int KEY_INTL_YEN = 78;\nconst int KEY_F1 = 79;\nconst int KEY_F2 = 80;\nconst int KEY_F3 = 81;\nconst int KEY_F4 = 82;\nconst int KEY_F5 = 83;\nconst int KEY_F6 = 84;\nconst int KEY_F7 = 85;\nconst int KEY_F8 = 86;\nconst int KEY_F9 = 87;\nconst int KEY_F10 = 88;\nconst int KEY_F11 = 89;\nconst int KEY_F12 = 90;\nconst int KEY_F13 = 91;\nconst int KEY_F14 = 92;\nconst int KEY_F15 = 93;\nconst int KEY_F16 = 94;\nconst int KEY_F17 = 95;\nconst int KEY_F18 = 96;\nconst int KEY_F19 = 97;\nconst int KEY_F20 = 98;\nconst int KEY_F21 = 99;\nconst int KEY_F22 = 100;\nconst int KEY_F23 = 101;\nconst int KEY_F24 = 102;\nconst int KEY_NUMPAD_0 = 103;\nconst int KEY_NUMPAD_1 = 104;\nconst int KEY_NUMPAD_2 = 105;\nconst int KEY_NUMPAD_3 = 106;\nconst int KEY_NUMPAD_4 = 107;\nconst int KEY_NUMPAD_5 = 108;\nconst int KEY_NUMPAD_6 = 109;\nconst int KEY_NUMPAD_7 = 110;\nconst int KEY_NUMPAD_8 = 111;\nconst int KEY_NUMPAD_9 = 112;\nconst int KEY_NUMPAD_ADD = 113;\nconst int KEY_NUMPAD_SUBTRACT = 114;\nconst int KEY_NUMPAD_MULTIPLY = 115;\nconst int KEY_NUMPAD_DIVIDE = 116;\nconst int KEY_NUMPAD_DECIMAL = 117;\nconst int KEY_NUMPAD_ENTER = 118;\nconst int KEY_NUMPAD_EQUAL = 119;\nconst int KEY_NUMPAD_COMMA = 120;\nconst int MOUSE_LEFT = 0;\nconst int MOUSE_MIDDLE = 1;\nconst int MOUSE_RIGHT = 2;\nconst int MOUSE_BACK = 3;\nconst int MOUSE_FORWARD = 4;\n\n// Shader time in seconds.\nuniform float u_time;\nuniform float u_duration;\n// Current pass width and height in pixels.\nuniform vec2 u_resolution;\n// Pointer position normalized from 0 to 1, measured from the bottom-left.\nuniform vec2 u_mouse;\n// 1 while a pointer button is held; otherwise 0.\nuniform float u_mouseButton;\n// Cumulative pointer drag in aspect-correct sketch coordinates.\nuniform vec2 u_drag;\n// Cumulative horizontal and vertical scroll.\nuniform vec2 u_scroll;\n// Zoom toward the pointer: offset in xy and sampling scale in z.\nuniform vec3 u_zoom_towards_mouse;\n// Current pass width divided by its height.\nuniform float u_aspect;\n// Current pass resolution scale; 1 is full size.\nuniform float u_pixelScale;\n// Built-in sky cubemap; sample with a 3D direction.\nuniform samplerCube u_sky1;\n// Reserved timeline position in seconds; not currently supplied by the app.\nuniform float u_timeline_time; // no-edit\n// Reserved timeline duration in seconds; not currently supplied by the app.\nuniform float u_timeline_duration; // no-edit\n\nin vec2 vUV;\n\n// Color texture rendered by the first pass, available in the second pass.\nuniform sampler2D u_pass_1;\n// Data texture written to fragData by the first pass, available in the second pass.\nuniform sampler2D u_pass_1_data;\n// Previous rendered frame, available when frame feedback is enabled.\nuniform sampler2D u_previous_frame;\n\n#ifdef USE_SECOND_PASS\nlayout(location = 0) out vec4 fragColor;\nlayout(location = 1) out vec4 fragData;\n#else\nout vec4 fragColor;\n#endif\n\n#define PI         3.141592653589793\n#define TAU        6.28318530718\n\n#define SURF_DIST  0.001\n#define EPSILON    0.0001\n\n\nfloat saturate(float v) {\n    return clamp(v, 0.0, 1.0);\n}\n\nfloat unpackRGBAToDepth(vec4 value) {\n    const vec4 bitShift = vec4(\n            1.0 / (256.0 * 256.0 * 256.0),\n            1.0 / (256.0 * 256.0),\n            1.0 / 256.0,\n            1.0\n        );\n    return dot(value, bitShift);\n}\n\nvec3 blend_normal(vec3 base, vec3 over, float alpha) {\n    return mix(base, over, clamp(alpha, 0.0, 1.0));\n}\n\nvec3 blend_add(vec3 base, vec3 over, float alpha) {\n    return base + over * clamp(alpha, 0.0, 1.0);\n}\n\nvec3 blend_screen(vec3 base, vec3 over, float alpha) {\n    vec3 o = over * clamp(alpha, 0.0, 1.0);\n    return 1.0 - (1.0 - base) * (1.0 - o);\n}\n\nvec3 blend_softlight(vec3 base, vec3 over, float alpha) {\n    // Lightweight soft-light approximation for artistic mixing.\n    vec3 o = mix(vec3(0.5), over, clamp(alpha, 0.0, 1.0));\n    return mix(\n        sqrt(max(base, 0.0)) * (2.0 * o - 1.0) + 2.0 * base * (1.0 - o),\n        base - (1.0 - 2.0 * o) * base * (1.0 - base),\n        step(0.5, o)\n    );\n}\n\nvec3 blend(float mode, vec3 col_1, vec3 col_2, float strength) {\n    float m = floor(mode + 0.5);\n\n    if (m < 0.5) {\n        // 0 = normal over\n        return blend_normal(col_1, col_2, strength);\n    } else if (m < 1.5) {\n        // 1 = additive\n        return blend_add(col_1, col_2, strength);\n    } else if (m < 2.5) {\n        // 2 = screen\n        return blend_screen(col_1, col_2, strength);\n    } else {\n        // 3 = soft light\n        return blend_softlight(col_1, col_2, strength);\n    }\n}\n\n\nvoid mix_passes(vec3 col_1, float depth_1, vec4 col_2, float depth_2, out vec3 col, out float depth, float blendMode)\n{\n    // Small epsilon keeps 8-bit depth quantisation and filtering from\n    // producing flickery edge swaps where the two depths are effectively equal.\n    bool pass2_in_front = depth_2 > 0.005 && depth_2 + 0.002 < depth_1;\n\n    if (blendMode < -0.5) {\n        // No blending — original depth-test behavior\n        col = pass2_in_front ? col_2.rgb : col_1;\n    } else if (pass2_in_front) {\n        // Blend geo over raymarch only when geo is actually in front.\n        // geoCol is rendered with NormalBlending over (0,0,0,0), so its RGB\n        // is pre-multiplied by its alpha. Un-premultiply for correct blending.\n        float a = clamp(col_2.a, 0.0, 1.0);\n        vec3 unPre = a > 0.001 ? col_2.rgb / a : vec3(0.0);\n        col = blend(blendMode, col_1, unPre, a);\n    } else {\n        // Geo is behind — keep raymarch color unmodified.\n        col = col_1;\n    }\n\n    depth = pass2_in_front ? depth_2 : depth_1;\n}\n\n// Shadertoy\n//\n#ifndef iResolution\n// Shadertoy's is a vec3 whose .z is the pixel aspect, which is always 1 here.\n#define iResolution vec3(u_resolution, 1.0)\n#endif\n\n#ifndef iTime\n#define iTime u_time\n#endif\n\n#ifndef iTimeDelta\n// No per-frame delta uniform exists; shaders that use this are almost always\n// just scaling something small by it, and a fixed step is closer than zero.\n#define iTimeDelta (1.0 / 60.0)\n#endif\n\n#ifndef iFrame\n#define iFrame int(u_time * 60.0)\n#endif\n\n#ifndef iFrameRate\n#define iFrameRate 60.0\n#endif\n\n#ifndef iMouse\n// u_mouse is 0..1 from the bottom-left; Shadertoy's is in pixels. The zw half\n// is the click position, which Shadertoy leaves negative while the button is\n// up — a convention shaders test with `iMouse.z > 0.0`.\n#define iMouse vec4(u_mouse * u_resolution, \\\n                    (u_mouseButton > 0.5 ? 1.0 : -1.0) * u_mouse * u_resolution)\n#endif\n\n#ifndef iDate\n// Year, month (0-based), day, seconds-since-midnight. Static: nothing here\n// tracks wall-clock time, and shaders use it as a seed far more often than as\n// a clock.\n#define iDate vec4(2026.0, 0.0, 1.0, u_time)\n#endif\n\n#ifndef iSampleRate\n#define iSampleRate 44100.0\n#endif\n\nuniform sampler2D u_audio_all;\nuniform sampler2D u_audio_ch1;\nuniform sampler2D u_audio_ch2;\nuniform sampler2D u_audio_ch3;\n\nstruct AudioHelper {\n    float volume;\n    float volumeSmooth;\n    float peak;\n    float bass;\n    float mids;\n    float treble;\n    float brightness;\n    float isActive;\n    float bpm;\n    float beat;\n    float beatPhase;\n    float beatPulse;\n    float duration;\n    float currentTime;\n    float volumeRaw;\n};\n\nAudioHelper read_audio_data(sampler2D audio_sampler) {\n    vec3 levels = texelFetch(audio_sampler, ivec2(0, 0), 0).gba;\n    vec3 bands = texelFetch(audio_sampler, ivec2(1, 0), 0).gba;\n    vec3 state = texelFetch(audio_sampler, ivec2(2, 0), 0).gba;\n    vec3 timing = texelFetch(audio_sampler, ivec2(3, 0), 0).gba;\n    vec3 playback = texelFetch(audio_sampler, ivec2(4, 0), 0).gba;\n    return AudioHelper(levels.x, levels.y, levels.z, bands.x, bands.y, bands.z,\n        state.x, state.y, state.z, timing.x, timing.y, timing.z, playback.x, playback.y, playback.z);\n}\n\nfloat audio_spectrum(sampler2D audio_sampler, float position) {\n    float index = clamp(position, 0.0, 1.0) * 511.0;\n    int left = int(floor(index));\n    float a = texelFetch(audio_sampler, ivec2(left, 0), 0).r;\n    float b = texelFetch(audio_sampler, ivec2(min(left + 1, 511), 0), 0).r;\n    return mix(a, b, fract(index));\n}\n\nfloat audio_waveform(sampler2D audio_sampler, float position) {\n    float index = clamp(position, 0.0, 1.0) * 511.0;\n    int left = int(floor(index));\n    float a = texelFetch(audio_sampler, ivec2(left, 1), 0).r;\n    float b = texelFetch(audio_sampler, ivec2(min(left + 1, 511), 1), 0).r;\n    return mix(a, b, fract(index)) * 2.0 - 1.0;\n}\n";
//#endregion
//#region src/shaderlibrary/includes/fragcoord.frag?raw
var fragcoord_default = "\n\n\n//////////////////////////////////////////////////////////////////////\n\n// Tonemapping | Krzysztof Narkowicz (ACES), Erik Reinhard et al.\n//[SNIPPET] https://fragcoord.xyz/snippet/d84cbe31-a800-4180-a000-3537163140ffa000\nvec3 tonemap_reinhard_ext(vec3 x, float white)\n{\n    vec3 num = x * (1.0 + x / (white * white));\n    return num / (1.0 + x);\n}\n\n// Tonemapping | Krzysztof Narkowicz (ACES), Erik Reinhard et al.\n//[SNIPPET] https://fragcoord.xyz/snippet/d84cbe31-a800-4180-a000-3537163140ffa000\nvec3 tonemap_reinhard(vec3 x)\n{\n    return x / (1.0 + x);\n}\n\n// Remap | FragCoord\n//[SNIPPET] https://fragcoord.xyz/snippet/9bbd2b85-f400-46c0-b000-1d52df8571d9d000\nfloat remap(float value, float in_min, float in_max, float out_min, float out_max)\n{\n    return out_min + (out_max - out_min) * (value - in_min) / (in_max - in_min);\n}\nfloat remap_out(float value, vec2 out_range)\n{\n    return remap(value, 0.0, 1.0, out_range.x, out_range.y);\n}\n\n\n// Hue Rotation | W3C CSS Filters (hue-rotate matrix)\n//[SNIPPET] https://fragcoord.xyz/snippet/bf99abe5-1800-4280-a000-e02bb3e53df7a000\nvec3 hue_rotate(vec3 col, float angle)\n{\n    float s = sin(angle);\n    float c = cos(angle);\n    mat3 m = mat3(\n            0.299 + 0.701 * c + 0.168 * s, 0.587 - 0.587 * c + 0.330 * s, 0.114 - 0.114 * c - 0.497 * s,\n            0.299 - 0.299 * c - 0.328 * s, 0.587 + 0.413 * c + 0.035 * s, 0.114 - 0.114 * c + 0.292 * s,\n            0.299 - 0.300 * c + 1.250 * s, 0.587 - 0.588 * c - 1.050 * s, 0.114 + 0.886 * c - 0.203 * s\n        );\n    return m * col;\n}\n\n\n\n// Anti-Aliasing — SDF | Xor (mini.gmshaders.com/p/antialiasing)\n//[SNIPPET] https://fragcoord.xyz/snippet/e2eb10bf-d800-4680-a000-9892c8bf6f5ca000\n// For SDFs with known pixel scale (texel size).\n\nfloat antialias_sdf(float dist, float texel)\n{\n    return clamp(dist / texel + 0.5, 0.0, 1.0);\n}\n\n// Anti-Aliasing — Derivative (fwidth) | Xor (mini.gmshaders.com/p/antialiasing)\nfloat antialias(float d)\n{\n    float w = fwidth(d) * u_pixelScale;\n    float scale = w > 0.0 ? 1.0 / w : 1e7;\n    return clamp(0.5 + 0.5 * scale * d, 0.0, 1.0);\n}\n\n// Anti-Aliasing — Derivative (L2) | Xor (mini.gmshaders.com/p/antialiasing)\nfloat antialias_l2(float d)\n{\n    vec2 dxy = vec2(dFdx(d), dFdy(d)) * u_pixelScale;\n    float w = length(dxy);\n    float scale = w > 0.0 ? 1.0 / w : 1e7;\n    return clamp(0.5 + 0.7 * scale * d, 0.0, 1.0);\n}\n\n// Anti-Aliasing — Derivative (L2 manual) | Xor (mini.gmshaders.com/p/antialiasing)\nfloat antialias_l2_dxy(float d, vec2 dxy)\n{\n    float w = length(dxy);\n    float scale = w > 0.0 ? 1.0 / w : 1e7;\n    return clamp(0.5 + 0.7 * scale * d, 0.0, 1.0);\n}\n\n// Easing — Quadratic | Robert Penner (easings.net)\n//[SNIPPET] https://fragcoord.xyz/snippet/20581dcd-8000-4800-8000-d0559dcdb98a0000\nfloat ease_in_quad(float t) {\n    return t * t;\n}\nfloat ease_out_quad(float t) {\n    return t * (2.0 - t);\n}\nfloat ease_in_out_quad(float t) {\n    return t < 0.5 ? 2.0 * t * t : -1.0 + (4.0 - 2.0 * t) * t;\n}\n\n// Easing — Cubic | Robert Penner (easings.net)\nfloat ease_in_cubic(float t) {\n    return t * t * t;\n}\nfloat ease_out_cubic(float t) {\n    float u = 1.0 - t;\n    return 1.0 - u * u * u;\n}\nfloat ease_in_out_cubic(float t) {\n    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5;\n}\n\n// Easing — Quartic | Robert Penner (easings.net)\nfloat ease_in_quart(float t) {\n    return t * t * t * t;\n}\nfloat ease_out_quart(float t) {\n    float u = 1.0 - t;\n    return 1.0 - u * u * u * u;\n}\nfloat ease_in_out_quart(float t) {\n    return t < 0.5 ? 8.0 * t * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 4.0) * 0.5;\n}\n\n// Easing — Quintic | Robert Penner (easings.net)\nfloat ease_in_quint(float t) {\n    return t * t * t * t * t;\n}\nfloat ease_out_quint(float t) {\n    float u = 1.0 - t;\n    return 1.0 - u * u * u * u * u;\n}\nfloat ease_in_out_quint(float t) {\n    return t < 0.5 ? 16.0 * t * t * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 5.0) * 0.5;\n}\n\n// Easing — Exponential | Robert Penner (easings.net)\nfloat ease_in_expo(float t) {\n    return t <= 0.0 ? 0.0 : pow(2.0, 10.0 * t - 10.0);\n}\nfloat ease_out_expo(float t) {\n    return t >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t);\n}\nfloat ease_in_out_expo(float t)\n{\n    if (t <= 0.0) return 0.0;\n    if (t >= 1.0) return 1.0;\n    return t < 0.5 ? pow(2.0, 20.0 * t - 10.0) * 0.5 : 1.0 - pow(2.0, -20.0 * t + 10.0) * 0.5;\n}\n\n// Easing — Sine | Robert Penner (easings.net)\nfloat ease_in_sine(float t) {\n    return 1.0 - cos(1.57079632679 * t);\n}\nfloat ease_out_sine(float t) {\n    return sin(1.57079632679 * t);\n}\nfloat ease_in_out_sine(float t) {\n    return -0.5 * (cos(3.14159265359 * t) - 1.0);\n}\n\n// Easing — Circular | Robert Penner (easings.net)\nfloat ease_in_circ(float t) {\n    return 1.0 - sqrt(1.0 - t * t);\n}\nfloat ease_out_circ(float t) {\n    return sqrt(1.0 - (t - 1.0) * (t - 1.0));\n}\nfloat ease_in_out_circ(float t)\n{\n    return t < 0.5\n    ? 0.5 * (1.0 - sqrt(1.0 - 4.0 * t * t)) : 0.5 * (sqrt(1.0 - (2.0 * t - 2.0) * (2.0 * t - 2.0)) + 1.0);\n}\n\n// Easing — Back | Robert Penner (easings.net)\n#define BACK_C1 1.70158\n#define BACK_C3 (BACK_C1 + 1.0)\n\nfloat ease_in_back(float t) {\n    return BACK_C3 * t * t * t - BACK_C1 * t * t;\n}\nfloat ease_out_back(float t) {\n    float u = 1.0 - t;\n    return 1.0 + BACK_C3 * u * u * u + BACK_C1 * u * u;\n}\nfloat ease_in_out_back(float t)\n{\n    const float c2 = BACK_C1 * 1.525;\n    return t < 0.5\n    ? (pow(2.0 * t, 2.0) * ((c2 + 1.0) * 2.0 * t - c2)) * 0.5 : 0.5 * (pow(2.0 * t - 2.0, 2.0) * ((c2 + 1.0) * (2.0 * t - 2.0) + c2) + 2.0);\n}\n\n\n\n// Dot Noise: a fast alternative to 3D value / Perlin / simplex\n// noise.  Uses a gyroid formula with golden‑ratio rotation so\n// the pattern never repeats.  Returns a value in [‑3, +3].\n\nfloat dot_noise(vec3 p)\n{\n    const float PHI = 1.618033988;\n\n    // Golden‑angle rotation on the vec3(1, φ, φ²) axis\n    const mat3 GOLD = mat3(\n        -0.571464913, +0.814921382, +0.096597072,\n        -0.278044873, -0.303026659, +0.911518454,\n        +0.772087367, +0.494042493, +0.399753815);\n\n    return dot(cos(GOLD * p), sin(PHI * p * GOLD));\n}\n\n// Fractal layering for richer detail (returns ~[‑1, +1])\nfloat dot_noise_fbm(vec3 p)\n{\n    const float PHI = 1.618033988;\n    const mat3 GOLD = mat3(\n        -0.571464913, +0.814921382, +0.096597072,\n        -0.278044873, -0.303026659, +0.911518454,\n        +0.772087367, +0.494042493, +0.399753815);\n\n    float value = 0.0;\n    float amplitude = 0.5;\n    for (int i = 0; i < 5; i++)\n    {\n        value += amplitude * dot(cos(GOLD * p), sin(PHI * p * GOLD)) / 3.0;\n        p = GOLD * p * 2.0;\n        amplitude *= 0.5;\n    }\n    return value;\n}\n\n// Ray Setup | FragCoord\n//[SNIPPET] https://fragcoord.xyz/snippet/07002be9-7d00-41b0-8000-2fee56e94a186b00\n// ro: ray origin, rd: ray direction (normalized).\n// uv: fragCoord.xy / u_resolution.xy in [0,1].\n\nvec3 ray_dir(vec2 uv, vec3 ro, vec3 target, float fov)\n{\n    vec3 fwd = normalize(target - ro);\n    vec3 worldUp = vec3(0.0, 1.0, 0.0);\n    vec3 right = normalize(cross(fwd, worldUp));\n    vec3 up = cross(right, fwd);\n    vec2 ndc = uv * 2.0 - 1.0;\n    float aspect = u_resolution.x / u_resolution.y;\n    return normalize(fwd + (right * ndc.x * aspect + up * ndc.y) * tan(fov * 0.5));\n}\n\n// Ray Marching — Lighting | FragCoord\nvec3 blinn_phong(vec3 p, vec3 normal, vec3 rd, vec3 light_dir, vec3 col)\n{\n    float diff = max(dot(normal, light_dir), 0.0);\n    vec3 half_dir = normalize(light_dir - rd);\n    float spec = pow(max(dot(normal, half_dir), 0.0), 32.0);\n    vec3 ambient = 0.05 * col;\n    return ambient + col * diff + vec3(1.0) * spec * 0.5;\n}\n\n\n// Ray Marching — Camera | FragCoord\nmat3 look_at(vec3 eye, vec3 target, float roll)\n{\n    vec3 cw = normalize(target - eye);\n    vec3 cp = vec3(sin(roll), cos(roll), 0.0);\n    vec3 cu = normalize(cross(cw, cp));\n    vec3 cv = cross(cu, cw);\n    return mat3(cu, cv, cw);\n}\n";
//#endregion
//#region src/shaderlibrary/includes/noise.frag?raw
var noise_default = "\n/// Noise\n//https://github.com/stegu/webgl-noise\nvec2 mod289(vec2 x) {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\nvec3 mod289(vec3 x) {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\nvec4 mod289(vec4 x) {\n  return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\nvec3 permute(vec3 x) {\n  return mod289(((x*34.0)+10.0)*x);\n}\nvec4 permute(vec4 x) {\n     return mod289(((x*34.0)+10.0)*x);\n}\nvec4 taylorInvSqrt(vec4 r)\n\n{\n  return 1.79284291400159 - 0.85373472095314 * r;\n}\nvec2 fade(vec2 t) {\n  return t*t*t*(t*(t*6.0-15.0)+10.0);\n}\n// Classic Perlin noise\nfloat cnoise(vec2 P)\n{\n  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);\n  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);\n  Pi = mod289(Pi); // To avoid truncation effects in permutation\n  vec4 ix = Pi.xzxz;\n  vec4 iy = Pi.yyww;\n  vec4 fx = Pf.xzxz;\n  vec4 fy = Pf.yyww;\n\n  vec4 i = permute(permute(ix) + iy);\n\n  vec4 gx = fract(i * (1.0 / 41.0)) * 2.0 - 1.0 ;\n  vec4 gy = abs(gx) - 0.5 ;\n  vec4 tx = floor(gx + 0.5);\n  gx = gx - tx;\n\n  vec2 g00 = vec2(gx.x,gy.x);\n  vec2 g10 = vec2(gx.y,gy.y);\n  vec2 g01 = vec2(gx.z,gy.z);\n  vec2 g11 = vec2(gx.w,gy.w);\n\n  vec4 norm = taylorInvSqrt(vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11)));\n\n  float n00 = norm.x * dot(g00, vec2(fx.x, fy.x));\n  float n01 = norm.y * dot(g01, vec2(fx.z, fy.z));\n  float n10 = norm.z * dot(g10, vec2(fx.y, fy.y));\n  float n11 = norm.w * dot(g11, vec2(fx.w, fy.w));\n\n  vec2 fade_xy = fade(Pf.xy);\n  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);\n  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);\n  return 2.3 * n_xy;\n}\n// Classic Perlin noise, periodic variant\nfloat pnoise(vec2 P, vec2 rep)\n{\n  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);\n  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);\n  Pi = mod(Pi, rep.xyxy); // To create noise with explicit period\n  Pi = mod289(Pi);        // To avoid truncation effects in permutation\n  vec4 ix = Pi.xzxz;\n  vec4 iy = Pi.yyww;\n  vec4 fx = Pf.xzxz;\n  vec4 fy = Pf.yyww;\n\n  vec4 i = permute(permute(ix) + iy);\n\n  vec4 gx = fract(i * (1.0 / 41.0)) * 2.0 - 1.0 ;\n  vec4 gy = abs(gx) - 0.5 ;\n  vec4 tx = floor(gx + 0.5);\n  gx = gx - tx;\n\n  vec2 g00 = vec2(gx.x,gy.x);\n  vec2 g10 = vec2(gx.y,gy.y);\n  vec2 g01 = vec2(gx.z,gy.z);\n  vec2 g11 = vec2(gx.w,gy.w);\n\n  vec4 norm = taylorInvSqrt(vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11)));\n\n  float n00 = norm.x * dot(g00, vec2(fx.x, fy.x));\n  float n01 = norm.y * dot(g01, vec2(fx.z, fy.z));\n  float n10 = norm.z * dot(g10, vec2(fx.y, fy.y));\n  float n11 = norm.w * dot(g11, vec2(fx.w, fy.w));\n\n  vec2 fade_xy = fade(Pf.xy);\n  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);\n  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);\n  return 2.3 * n_xy;\n}\nfloat snoise(vec2 v)\n  {\n  const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0\n                      0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)\n                     -0.577350269189626,  // -1.0 + 2.0 * C.x\n                      0.024390243902439); // 1.0 / 41.0\n// First corner\n  vec2 i  = floor(v + dot(v, C.yy) );\n  vec2 x0 = v -   i + dot(i, C.xx);\n\n// Other corners\n  vec2 i1;\n  //i1.x = step( x0.y, x0.x ); // x0.x > x0.y ? 1.0 : 0.0\n  //i1.y = 1.0 - i1.x;\n  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\n  // x0 = x0 - 0.0 + 0.0 * C.xx ;\n  // x1 = x0 - i1 + 1.0 * C.xx ;\n  // x2 = x0 - 1.0 + 2.0 * C.xx ;\n  vec4 x12 = x0.xyxy + C.xxzz;\n  x12.xy -= i1;\n\n// Permutations\n  i = mod289(i); // Avoid truncation effects in permutation\n  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))\n		+ i.x + vec3(0.0, i1.x, 1.0 ));\n\n  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\n  m = m*m ;\n  m = m*m ;\n\n// Gradients: 41 points uniformly over a line, mapped onto a diamond.\n// The ring size 17*17 = 289 is close to a multiple of 41 (41*7 = 287)\n\n  vec3 x = 2.0 * fract(p * C.www) - 1.0;\n  vec3 h = abs(x) - 0.5;\n  vec3 ox = floor(x + 0.5);\n  vec3 a0 = x - ox;\n\n// Normalise gradients implicitly by scaling m\n// Approximation of: m *= inversesqrt( a0*a0 + h*h );\n  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );\n\n// Compute final noise value at P\n  vec3 g;\n  g.x  = a0.x  * x0.x  + h.x  * x0.y;\n  g.yz = a0.yz * x12.xz + h.yz * x12.yw;\n  return 130.0 * dot(m, g);\n}\nfloat snoise(vec3 v)\n{\n  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;\n  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);\n\n// First corner\n  vec3 i  = floor(v + dot(v, C.yyy) );\n  vec3 x0 =   v - i + dot(i, C.xxx) ;\n\n// Other corners\n  vec3 g = step(x0.yzx, x0.xyz);\n  vec3 l = 1.0 - g;\n  vec3 i1 = min( g.xyz, l.zxy );\n  vec3 i2 = max( g.xyz, l.zxy );\n\n  //   x0 = x0 - 0.0 + 0.0 * C.xxx;\n  //   x1 = x0 - i1  + 1.0 * C.xxx;\n  //   x2 = x0 - i2  + 2.0 * C.xxx;\n  //   x3 = x0 - 1.0 + 3.0 * C.xxx;\n  vec3 x1 = x0 - i1 + C.xxx;\n  vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y\n  vec3 x3 = x0 - D.yyy;      // -1.0+3.0*C.x = -0.5 = -D.y\n\n// Permutations\n  i = mod289(i);\n  vec4 p = permute( permute( permute(\n             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))\n           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))\n           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));\n\n// Gradients: 7x7 points over a square, mapped onto an octahedron.\n// The ring size 17*17 = 289 is close to a multiple of 49 (49*6 = 294)\n  float n_ = 0.142857142857; // 1.0/7.0\n  vec3  ns = n_ * D.wyz - D.xzx;\n\n  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)\n\n  vec4 x_ = floor(j * ns.z);\n  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)\n\n  vec4 x = x_ *ns.x + ns.yyyy;\n  vec4 y = y_ *ns.x + ns.yyyy;\n  vec4 h = 1.0 - abs(x) - abs(y);\n\n  vec4 b0 = vec4( x.xy, y.xy );\n  vec4 b1 = vec4( x.zw, y.zw );\n\n  //vec4 s0 = vec4(lessThan(b0,0.0))*2.0 - 1.0;\n  //vec4 s1 = vec4(lessThan(b1,0.0))*2.0 - 1.0;\n  vec4 s0 = floor(b0)*2.0 + 1.0;\n  vec4 s1 = floor(b1)*2.0 + 1.0;\n  vec4 sh = -step(h, vec4(0.0));\n\n  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;\n  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;\n\n  vec3 p0 = vec3(a0.xy,h.x);\n  vec3 p1 = vec3(a0.zw,h.y);\n  vec3 p2 = vec3(a1.xy,h.z);\n  vec3 p3 = vec3(a1.zw,h.w);\n\n//Normalise gradients\n  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));\n  p0 *= norm.x;\n  p1 *= norm.y;\n  p2 *= norm.z;\n  p3 *= norm.w;\n\n// Mix final noise value\n  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);\n  vec4 m2 = m * m;\n  vec4 m4 = m2 * m2;\n  vec4 pdotx = vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3));\n\n// // Determine noise gradient\n//   vec4 temp = m2 * m * pdotx;\n//   gradient = -8.0 * (temp.x * x0 + temp.y * x1 + temp.z * x2 + temp.w * x3);\n//   gradient += m4.x * p0 + m4.y * p1 + m4.z * p2 + m4.w * p3;\n//   gradient *= 105.0;\n\n  return 105.0 * dot(m4, pdotx);\n}\nfloat fbm(vec2 p){\n  float n = 0.0;\n  float a = 0.5;\n  float f = 1.0;\n  for (int i = 0; i < 5; i++)\n  {\n      n += a * snoise(p * f);\n      f *= 2.0;\n      a *= 0.5;\n  }\n  return n;\n}\nfloat fbm(vec3 p){\n  float n = 0.0;\n  float a = 0.5;\n  float f = 1.0;\n  for (int i = 0; i < 5; i++)\n  {\n      n += a * snoise(p * f);\n      f *= 2.0;\n      a *= 0.5;\n  }\n  return n;\n}\n///\n";
//#endregion
//#region src/shaderlibrary/includes/sdf3D.frag?raw
var sdf3D_default = "// Signed distance functions\n\n\n/// 3D SDF functions\n// https://iquilezles.org/articles/distfunctions/\nfloat sdPlane( vec3 p, vec3 n, float h )\n{\n  // n must be normalized\n  return dot(p,n) + h;\n}\nfloat sdBox( vec3 p, vec3 b )\n{\n    vec3 d = abs(p) - b;\n    return min(max(d.x,max(d.y,d.z)),0.0) + length(max(d,0.0));\n}\nfloat sdTorus( vec3 p, vec2 t )\n{\n  vec2 q = vec2(length(p.xz)-t.x,p.y);\n  return length(q)-t.y;\n}\nfloat sdSphere( vec3 p, float r )\n{\n  return length(p) - r;\n}\nfloat sdCappedCylinder( vec3 p, float r, float h )\n{\n  vec2 d = abs(vec2(length(p.xz),p.y)) - vec2(r,h);\n  return min(max(d.x,d.y),0.0) + length(max(d,0.0));\n}\nfloat sdCone( vec3 p, vec2 c, float h )\n{\n  vec2 q = h*vec2(c.x/c.y,-1.0);\n  vec2 w = vec2( length(p.xz), p.y );\n  vec2 a = w - q*clamp( dot(w,q)/dot(q,q), 0.0, 1.0 );\n  vec2 b = w - q*vec2( clamp( w.x/q.x, 0.0, 1.0 ), 1.0 );\n  float k = sign( q.y );\n  float d = min(dot( a, a ),dot(b, b));\n  float s = max( k*(w.x*q.y-w.y*q.x),k*(w.y-q.y)  );\n  return sqrt(d)*sign(s);\n}\nfloat sdVerticalCapsule( vec3 p, float h, float r )\n{\n  p.y -= clamp( p.y, 0.0, h );\n  return length( p ) - r;\n}\n\nfloat sdRoundBox( vec3 p, vec3 b, float r )\n{\n  vec3 q = abs(p) - b + r;\n  return length(max(q,0.0)) + min(max(q.x,max(q.y,q.z)),0.0) - r;\n}\n\nfloat sdLink( vec3 p, float le, float r1, float r2 )\n{\n  vec3 q = vec3( p.x, max(abs(p.y)-le,0.0), p.z );\n  return length(vec2(length(q.xy)-r1,q.z)) - r2;\n}\n\nfloat sdCylinder( vec3 p, vec3 c )\n{\n  return length(p.xz-c.xy)-c.z;\n}\n\nfloat sdCone( vec3 p, vec2 c )\n{\n    vec2 q = vec2( length(p.xz), -p.y );\n    float d = length(q-c*max(dot(q,c), 0.0));\n    return d * ((q.x*c.y-q.y*c.x<0.0)?-1.0:1.0);\n}\n\nfloat sdCapsule( vec3 p, vec3 a, vec3 b, float r )\n{\n  vec3 pa = p - a, ba = b - a;\n  float h = clamp( dot(pa,ba)/dot(ba,ba), 0.0, 1.0 );\n  return length( pa - ba*h ) - r;\n}\n\nfloat sdPyramid( vec3 p, float h )\n{\n  float m2 = h*h + 0.25;\n  p.xz = abs(p.xz);\n  p.xz = (p.z>p.x) ? p.zx : p.xz;\n  p.xz -= 0.5;\n  vec3 q = vec3( p.z, h*p.y - 0.5*p.x, h*p.x + 0.5*p.y);\n  float s = max(-q.x,0.0);\n  float t = clamp( (q.y-0.5*p.z)/(m2+0.25), 0.0, 1.0 );\n  float a = m2*(q.x+s)*(q.x+s) + q.y*q.y;\n  float b = m2*(q.x+0.5*t)*(q.x+0.5*t) + (q.y-m2*t)*(q.y-m2*t);\n  float d2 = min(q.y,-q.x*m2-q.y*0.5) > 0.0 ? 0.0 : min(a,b);\n  return sqrt( (d2+q.z*q.z)/m2 ) * sign(max(q.z,-p.y));\n}\n\nfloat opUnion( float a, float b )\n{\n  return min(a,b);\n}\nfloat opSubtraction( float a, float b )\n{\n  return max(-a,b);\n}\nfloat opIntersection( float a, float b )\n{\n  return max(a,b);\n}\nfloat opXor( float a, float b )\n{\n  return max(min(a,b),-max(a,b));\n}\nfloat opSmoothUnion( float a, float b, float k )\n{\n    k *= 4.0;\n    float h = max(k-abs(a-b),0.0);\n    return min(a, b) - h*h*0.25/k;\n}\nfloat opSmoothSubtraction( float a, float b, float k )\n{\n  return -opSmoothUnion(a,-b,k);\n}\nfloat opSmoothIntersection( float a, float b, float k )\n{\n  return -opSmoothUnion(-a,-b,k);\n}\nvec3 opRepetition( in vec3 p, in vec3 s, out vec2 cellxz )\n{\n  vec3 cell = s * round(p/s);\n  cellxz = cell.xz;\n  return p - cell;\n}\nvec3 opLimitedRepetition( in vec3 p, in float s, in vec3 l, out vec2 cellxz )\n{\n    vec3 cell = s * clamp(round(p/s), -l, l);\n    cellxz = cell.xz;\n    return p - cell;\n}\nfloat opOnion( in float sdf, in float thickness )\n{\n  return abs(sdf)-thickness;\n}\nfloat opDisplace( float d, float displacement )\n{\n  return d+displacement;\n}\nvec3 opTwist( vec3 p, float amount )\n{\n  float angle = amount*p.y;\n  float c = cos(angle), s = sin(angle);\n  vec2 q = mat2(c,-s,s,c)*p.xz;\n  return vec3(q.x,p.y,q.y);\n}\nvec3 opCheapBend( vec3 p, float amount )\n{\n  float angle = amount*p.x;\n  float c = cos(angle), s = sin(angle);\n  return vec3(mat2(c,-s,s,c)*p.xy,p.z);\n}\n/////\n";
//#endregion
//#region src/shaderlibrary/includes/utils.frag?raw
var utils_default = "\n// Assorted utility functions\n\nvec2 equirect_uv(vec3 dir){\n  float u = atan(dir.z, dir.x) / TAU + 0.5;\n  float v = .5 - asin(clamp(dir.y, -1., 1.)) / PI;\n  return vec2(u, 1. - v);\n}\n\nmat2 rotate2d(float turns)\n{\n  float angle = turns * TAU;\n  float c = cos(angle);\n  float s = sin(angle);\n\n  return mat2(c, s, -s, c);\n}\nvec3 rotate(vec3 p, vec3 r)\n{\n    p.xy = rotate2d(r.z) * p.xy;\n    p.zx = rotate2d(r.y) * p.zx;\n    p.yz = rotate2d(r.x) * p.yz;\n    return p;\n}\nvec3 translate(vec3 p, vec3 position) { return p - position; }\nvec3 translate_and_rotate(vec3 p, vec3 position, vec3 rotation) { return rotate(translate(p, position), rotation); }\n\n\n///////\n///\n///  Cameras\n///\nvoid camera_rays(\n  vec3 eyePosition,\n  float fov,\n  vec3 rotation,\n  out vec3 ro, out vec3 rd\n  )\n{\n  vec2 p = gl_FragCoord.xy / u_resolution * 2.0 - 1.0;\n  p.x *= u_resolution.x / u_resolution.y;\n  float zoom = 1.0 / tan(radians(fov) * 0.5);\n  ro = eyePosition;\n  rd = normalize(vec3(p, -zoom));\n  rd.xy = rotate2d(rotation.z * .5) * rd.xy;\n  rd.yz = rotate2d(rotation.y * .5) * rd.yz;\n  rd.xz = rotate2d(rotation.x * .5) * rd.xz;\n}\nvoid camera_rays_lookat(\n  vec3 eyePosition,\n  float fov,\n  vec3 lookAt,\n  float roll,\n  out vec3 ro, out vec3 rd\n  )\n{\n  vec2 p = gl_FragCoord.xy / u_resolution * 2.0 - 1.0;\n  p.x *= u_resolution.x / u_resolution.y;\n  float zoom = 1.0 / tan(radians(fov) * 0.5);\n  vec3 fwd = normalize(lookAt - eyePosition);\n  vec3 right = normalize(cross(fwd, abs(fwd.y) > 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0)));\n  vec3 up = cross(right, fwd);\n  p = rotate2d(roll * .5) * p;\n  ro = eyePosition;\n  rd = normalize(fwd * zoom + right * p.x + up * p.y);\n}\nvoid camera_rays_orbit(\n    vec3 target,\n    float radius,\n    float yaw,\n    float pitch,\n    float roll,\n    float fov,\n    out vec3 ro,\n    out vec3 rd\n)\n{\n    float azimuth = yaw * TAU;\n    float elevation = clamp(pitch, -0.24, 0.24) * TAU;\n    float horizontal = cos(elevation);\n\n    vec3 offset = radius * vec3(\n        sin(azimuth) * horizontal,\n        sin(elevation),\n        cos(azimuth) * horizontal\n    );\n\n    camera_rays_lookat(target + offset, fov, target, roll, ro, rd);\n}\n";
//#endregion
//#region src/shaderlibrary/ShaderPass.ts
/**
* RenderTexture â€” the single primitive every pass is built from: one GPU
* texture plus the framebuffer that renders into it. The `kind` decides the
* filtering/mipmap policy; the size is whatever you ask for, so any pass can be
* downsampled simply by allocating it smaller. This is true regardless of what
* the pass represents (main colour, second-pass output, geo, â€¦).
*/
var RenderTexture = class RenderTexture {
	gl;
	kind;
	texture = null;
	fbo = null;
	width = 0;
	height = 0;
	/** Human-readable name for this pass (e.g. "Main (Color)"). Set by the owner;
	*  surfaced in the dev panel's debug-view selector and pass config folders. */
	label = "";
	/** Sampler uniform this pass is bound to in the shader (e.g. "u_pass_1"). */
	uniformName = "";
	/**
	* Whether this pass keeps a mip chain (so it can be blurred via textureLod).
	* Off by default â€” toggle it and the next ensureSize() reallocates. Changing
	* it forces a reallocation because the storage level count and min filter
	* both depend on it.
	*/
	mipmaps = false;
	/** The mipmaps value the current texture was actually allocated with. */
	_allocMipmaps = false;
	/**
	* Allocate as RGBA16F rather than RGBA8, so the pass can carry values outside
	* [0,1] and fine gradations inside it. Off by default â€” 8-bit is half the
	* bandwidth and enough for anything that is already display-referred.
	*
	* Turn it on when a pass is an *intermediate* rather than a picture: linear
	* HDR colour a later pass tonemaps, or a channel packing something that isn't
	* colour at all (depth, velocity, a coverage radius). Those are exactly the
	* cases 8-bit destroys â€” a depth encoded as 0.003 lands below one 8-bit step
	* and quantises to nothing.
	*
	* Requires EXT_color_buffer_float to be renderable; without it this silently
	* falls back to RGBA8 (see `hdrSupported`).
	*/
	hdr = false;
	/** The hdr value the current texture was actually allocated with. */
	_allocHdr = false;
	/** Whether RGBA16F render targets are available on this context. Queried
	*  once per context â€” the extension only has to be *enabled*, not held. */
	static _hdrSupported = /* @__PURE__ */ new WeakMap();
	static hdrSupported(gl) {
		let ok = RenderTexture._hdrSupported.get(gl);
		if (ok === void 0) {
			ok = gl.getExtension("EXT_color_buffer_float") !== null;
			RenderTexture._hdrSupported.set(gl, ok);
			if (!ok) console.warn("[RenderTexture] EXT_color_buffer_float unavailable â€” HDR passes fall back to RGBA8.");
		}
		return ok;
	}
	constructor(gl, kind) {
		this.gl = gl;
		this.kind = kind;
	}
	/** (Re)allocate at the given size, but only when size, mipmaps or hdr changed. */
	ensureSize(w, h) {
		const hdr = this.hdr && RenderTexture.hdrSupported(this.gl);
		if (this.texture && this.width === w && this.height === h && this._allocMipmaps === this.mipmaps && this._allocHdr === hdr) return;
		const gl = this.gl;
		this.dispose();
		this.width = w;
		this.height = h;
		this._allocMipmaps = this.mipmaps;
		this._allocHdr = hdr;
		const filter = this.kind === "color" ? gl.LINEAR : gl.NEAREST;
		const mipFilter = this.kind === "color" ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST_MIPMAP_NEAREST;
		const minFilter = this.mipmaps ? mipFilter : filter;
		const levels = this.mipmaps ? 1 + Math.floor(Math.log2(Math.max(w, h))) : 1;
		const t = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, t);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, minFilter);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texStorage2D(gl.TEXTURE_2D, levels, hdr ? gl.RGBA16F : gl.RGBA8, w, h);
		this.texture = t;
		const fbo = gl.createFramebuffer();
		gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
		if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) console.error(`[RenderTexture] ${this.kind} FBO not complete`);
		this.fbo = fbo;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
	/** Regenerate the mip chain (no-op when mipmaps are off). Safe after a draw. */
	generateMipmaps() {
		if (!this.texture || !this.mipmaps) return;
		const gl = this.gl;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.bindTexture(gl.TEXTURE_2D, this.texture);
		gl.generateMipmap(gl.TEXTURE_2D);
		gl.bindTexture(gl.TEXTURE_2D, null);
	}
	dispose() {
		const gl = this.gl;
		if (this.fbo) {
			gl.deleteFramebuffer(this.fbo);
			this.fbo = null;
		}
		if (this.texture) {
			gl.deleteTexture(this.texture);
			this.texture = null;
		}
		this.width = 0;
		this.height = 0;
	}
};
/**
* ShaderPass â€” the standard two-pass pipeline expressed as a few RenderTextures:
*
*   colour  (u_pass_1)       â€” RGBA colour written by the first pass.
*   data    (u_pass_1_data)  â€” linear depth/data written by the first pass.
*   screen                   â€” the second pass output, downsampled then blitted.
*
* Colour and data are independent textures and may be downsampled separately.
* When their sizes match, the first pass fills both in a single MRT draw (data
* rides along as attachment 1 on the colour FBO); when they differ the data
* texture gets its own FBO and the first pass is drawn a second time.
*
* Create one and attach it with `canvas.attachPass(...)`.
*/
var ShaderPass = class {
	gl;
	/** The three passes, each just a single RenderTexture. */
	color;
	data;
	screen;
	feedback = null;
	feedbackEnabled = false;
	/**
	* The first-pass FBO. Colour is attachment 0; when colour and data are the
	* same size, data is attachment 1 here too (single MRT draw fills both).
	*/
	firstPassFbo = null;
	/** Separate data FBO, used only when colour and data sizes differ. */
	dataFbo = null;
	/** True when colour + data share the first-pass FBO (equal sizes â‡’ one draw). */
	_combined = true;
	/** Texture unit reservations (remain fixed for the life of the pass). */
	colorUnit;
	dataUnit;
	feedbackUnit;
	constructor(gl, colorUnit = 10, dataUnit = 11) {
		this.gl = gl;
		this.colorUnit = colorUnit;
		this.dataUnit = dataUnit;
		this.feedbackUnit = dataUnit + 1;
		this.color = new RenderTexture(gl, "color");
		this.data = new RenderTexture(gl, "data");
		this.screen = new RenderTexture(gl, "color");
		this.color.uniformName = "u_pass_1";
		this.data.uniformName = "u_pass_1_data";
	}
	setTextureUnits(color, data, feedback) {
		this.colorUnit = color;
		this.dataUnit = data;
		this.feedbackUnit = feedback;
	}
	/** Re-register externally-bound textures after a shader reload. Base no-op. */
	reattachTextures() {}
	/** Label the three pass textures (colour / data / second-pass output). */
	setLabels(color, data, screen) {
		this.color.label = color;
		this.data.label = data;
		this.screen.label = screen;
	}
	/** Pass labels, for the dev panel. */
	get colorLabel() {
		return this.color.label;
	}
	get dataLabel() {
		return this.data.label;
	}
	get screenLabel() {
		return this.screen.label;
	}
	/** Recreate the FBOs only when a requested size differs from the current one. */
	ensureSize(colorW, colorH, dataW = colorW, dataH = colorH) {
		if (this.color.texture && this.color.width === colorW && this.color.height === colorH && this.data.width === dataW && this.data.height === dataH) return;
		this.resize(colorW, colorH, dataW, dataH);
	}
	/** True when colour and data share a single FBO (sizes equal). */
	get combined() {
		return this._combined;
	}
	/** Texture from the colour pass (u_pass_1). Exposed for debug views. */
	get colorAttachment() {
		return this.color.texture;
	}
	/** Texture from the data pass (u_pass_1_data). Exposed for debug views. */
	get dataAttachment() {
		return this.data.texture;
	}
	/** Create (or recreate) the pass textures + first-pass FBO(s) at given sizes. */
	resize(colorW, colorH, dataW = colorW, dataH = colorH) {
		const gl = this.gl;
		this._combined = colorW === dataW && colorH === dataH;
		this.color.ensureSize(colorW, colorH);
		this.data.ensureSize(dataW, dataH);
		if (this.firstPassFbo) gl.deleteFramebuffer(this.firstPassFbo);
		this.firstPassFbo = gl.createFramebuffer();
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.firstPassFbo);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.color.texture, 0);
		if (this._combined) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, this.data.texture, 0);
		this._checkComplete("first-pass FBO");
		if (this.dataFbo) {
			gl.deleteFramebuffer(this.dataFbo);
			this.dataFbo = null;
		}
		if (!this._combined) {
			this.dataFbo = gl.createFramebuffer();
			gl.bindFramebuffer(gl.FRAMEBUFFER, this.dataFbo);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, this.data.texture, 0);
			this._checkComplete("data FBO");
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
	_checkComplete(label) {
		const gl = this.gl;
		const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
		if (status !== gl.FRAMEBUFFER_COMPLETE) console.error(`[ShaderPass] ${label} not complete`, status.toString(16));
	}
	/** Bind the colour render target + its draw buffers (call before the colour draw). */
	bindColorFBO() {
		const gl = this.gl;
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.firstPassFbo);
		gl.drawBuffers(this._combined ? [gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1] : [gl.COLOR_ATTACHMENT0]);
	}
	/** Bind the separate data render target + its draw buffers (combined â†’ no-op). */
	bindDataFBO() {
		if (this._combined || !this.dataFbo) return;
		const gl = this.gl;
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.dataFbo);
		gl.drawBuffers([gl.NONE, gl.COLOR_ATTACHMENT1]);
	}
	/** Colour target pixel size. */
	get colorSize() {
		return {
			width: this.color.width,
			height: this.color.height
		};
	}
	/** Data target pixel size. */
	get dataSize() {
		return {
			width: this.data.width,
			height: this.data.height
		};
	}
	/** Toggle mip chains for the first-pass colour + data textures (off by default).
	*  Takes effect on the next ensureSize()/resize(). */
	setMipmaps(color, data) {
		this.color.mipmaps = color;
		this.data.mipmaps = data;
	}
	/** Toggle the mip chain for the second-pass (screen) texture. */
	setScreenMipmaps(value) {
		this.screen.mipmaps = value;
		if (this.feedback) this.feedback.mipmaps = value;
	}
	setFeedbackEnabled(value) {
		if (value === this.feedbackEnabled) return;
		this.feedbackEnabled = value;
		this.feedback?.dispose();
		this.feedback = value ? new RenderTexture(this.gl, "color") : null;
	}
	resetFeedback() {
		if (!this.feedbackEnabled) return;
		this.screen.dispose();
		this.feedback?.dispose();
	}
	/** Generate mipmaps for the colour + data textures (no-ops when off). */
	generateMipmaps() {
		this.color.generateMipmaps();
		this.data.generateMipmaps();
	}
	/** Create or recreate the screen target at the given pixel size. */
	ensureScreenSize(w, h) {
		this.screen.ensureSize(w, h);
		this.feedback?.ensureSize(w, h);
	}
	/** Bind the screen FBO as the current render target. */
	bindScreenFBO() {
		const target = this.feedbackEnabled ? this.feedback : this.screen;
		if (!target?.fbo) return;
		const gl = this.gl;
		gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
		gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
	}
	swapFeedback() {
		if (!this.feedbackEnabled || !this.feedback) return;
		[this.screen, this.feedback] = [this.feedback, this.screen];
	}
	/** Texture from the screen target (second-pass output). Used to present it. */
	get screenAttachment() {
		return this.screen.texture;
	}
	/**
	* Bind the colour + data passes as sampler uniforms (by their uniformName) in
	* the current program. Call from within a draw call (program already active).
	*/
	bindUniforms(previousFrame = false) {
		const gl = this.gl;
		const prog = gl.getParameter(gl.CURRENT_PROGRAM);
		const bind = (rt, unit) => {
			if (!rt.texture) return;
			gl.activeTexture(gl.TEXTURE0 + unit);
			gl.bindTexture(gl.TEXTURE_2D, rt.texture);
			const loc = gl.getUniformLocation(prog, rt.uniformName);
			if (loc) gl.uniform1i(loc, unit);
		};
		bind(this.color, this.colorUnit);
		bind(this.data, this.dataUnit);
		if (this.feedbackEnabled) {
			const previous = previousFrame ? this.feedback : this.screen;
			if (previous) {
				previous.uniformName = "u_previous_frame";
				bind(previous, this.feedbackUnit);
			}
		}
	}
	/** Release all GPU resources held by this pass. */
	dispose() {
		const gl = this.gl;
		if (this.firstPassFbo) {
			gl.deleteFramebuffer(this.firstPassFbo);
			this.firstPassFbo = null;
		}
		if (this.dataFbo) {
			gl.deleteFramebuffer(this.dataFbo);
			this.dataFbo = null;
		}
		this.color.dispose();
		this.data.dispose();
		this.screen.dispose();
		this.feedback?.dispose();
	}
};
//#endregion
//#region src/shaderlibrary/editor/PointMarkers.ts
var drawingAnnotations = {
	point: { showPoint: true },
	circle: { circle: true },
	"circle-and-point": {
		circle: true,
		showPoint: true
	},
	line: { geometry: "line" },
	ray: { geometry: "ray" }
};
function drawingAnnotation(text) {
	const match = /^\/\/\s*([a-z][\w-]*)\b/.exec(text);
	if (!match || !Object.prototype.hasOwnProperty.call(drawingAnnotations, match[1])) return null;
	return {
		header: match[0],
		...drawingAnnotations[match[1]]
	};
}
function pointExpressions(expression) {
	const parts = [];
	let depth = 0;
	let start = 0;
	for (let index = 0; index < expression.length; index++) {
		const character = expression[index];
		if (character === "(" || character === "[") depth++;
		else if (character === ")" || character === "]") depth--;
		else if (character === "," && depth === 0) {
			parts.push(expression.slice(start, index).trim());
			start = index + 1;
		}
	}
	parts.push(expression.slice(start).trim());
	return parts;
}
function pointMarkers(source) {
	const markers = [];
	for (const token of source.matchAll(/\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/g)) {
		const header = drawingAnnotation(token[0]);
		if (!header) continue;
		const start = token.index;
		const lineStart = source.lastIndexOf("\n", start - 1) + 1;
		const marker = {
			label: "",
			expression: "",
			start,
			end: start + token[0].length,
			line: source.slice(0, start).split("\n").length,
			column: start - lineStart + 1,
			text: token[0]
		};
		marker.circle = header.circle;
		marker.showPoint = header.showPoint;
		marker.geometry = header.geometry;
		let rest = token[0].slice(header.header.length);
		let arguments_;
		const argumentOffset = header.header.length + (marker.geometry ? rest.length - rest.trimStart().length : 0);
		if (marker.geometry) rest = rest.trimStart();
		if (rest.startsWith("(")) {
			let depth = 0;
			let close = -1;
			for (let index = 0; index < rest.length; index++) if (rest[index] === "(") depth++;
			else if (rest[index] === ")" && --depth === 0) {
				close = index;
				break;
			}
			if (close < 0) {
				marker.error = "Expected a closing parenthesis in the drawing annotation.";
				rest = "";
			} else {
				marker.coordinateEnd = argumentOffset + close + 1;
				const coordinates = pointExpressions(rest.slice(1, close));
				if (marker.geometry) arguments_ = coordinates;
				const number = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
				const values = coordinates.map(Number);
				if (marker.geometry) marker.pinExpression = coordinates.length > 1 ? coordinates[0] || void 0 : void 0;
				else if (coordinates.length === 2 && coordinates.every((value) => number.test(value))) {
					if (values.some((value) => !Number.isFinite(value) || value < 0 || value > 1)) marker.error = "Point coordinates must be two finite numbers between 0 and 1, measured from the bottom-left.";
					else marker.coordinates = [values[0], values[1]];
				} else if (coordinates.length <= 2 && coordinates.every(Boolean)) marker.pinExpression = coordinates.length === 2 ? `vec2(${coordinates.join(", ")})` : coordinates[0];
				else marker.error = "Expected a vec2, vec3, or vec4 expression or two scalar expressions for the pin.";
				rest = rest.slice(close + 1);
			}
		}
		if (marker.geometry) {
			const values = arguments_ ?? [];
			marker.vertices = values.length === 1 ? ["", values[0]] : values;
			marker.expression = marker.vertices[1] ?? "";
			if (!arguments_ || rest.trim().replace(/;\s*$/, "").trim()) marker.error ??= `Use //${marker.geometry}(origin, ${marker.geometry === "ray" ? "direction" : "point, ..."}) with arguments inside the parentheses.`;
			if (!marker.expression || marker.vertices.slice(1).some((value) => !value)) marker.error ??= "Expected a vec2, vec3, or vec4 endpoint or direction.";
			if (marker.vertices.length > (marker.geometry === "ray" ? 2 : 8)) marker.error = marker.geometry === "ray" ? "A ray takes an origin and one direction." : "A line supports at most eight points.";
			marker.vertices = marker.vertices.slice(0, 8);
			marker.label = marker.expression || `(empty ${marker.geometry})`;
			markers.push(marker);
			continue;
		}
		marker.expression = rest.trim().replace(/;\s*$/, "").trim();
		if (marker.circle) {
			let depth = 0;
			for (let index = 0; index < marker.expression.length; index++) {
				const character = marker.expression[index];
				if (character === "(" || character === "[") depth++;
				else if (character === ")" || character === "]") depth--;
				else if (character === "," && depth === 0) {
					marker.space = marker.expression.slice(index + 1).trim();
					marker.expression = marker.expression.slice(0, index).trim();
					if (!marker.space) marker.error = "Expected a vec2, vec3, or vec4 coordinate expression after the comma.";
					break;
				}
			}
		}
		const declaration = /\b(?:float|int|uint|bool|[biu]?vec[234])\s+([A-Za-z_]\w*)\s*(?:=[^;]*)?;\s*$/.exec(source.slice(lineStart, start));
		if (!marker.expression) {
			if (declaration) marker.expression = declaration[1];
			else if (marker.pinExpression && !marker.geometry) marker.expression = marker.pinExpression;
			else marker.error ??= "Provide a drawing expression, or put the annotation after a scalar or vector declaration.";
		}
		marker.label = marker.expression || "(empty point)";
		markers.push(marker);
	}
	return markers;
}
function pointCoordinateSource(source, preserveOperations = false) {
	const markers = pointMarkers(source);
	for (const marker of markers.reverse()) {
		if (marker.coordinateEnd === void 0 || preserveOperations && (marker.pinExpression || marker.geometry)) continue;
		source = source.slice(0, marker.start) + pointComment(marker, null) + source.slice(marker.end);
	}
	return source;
}
function pointComment(marker, coordinates) {
	const header = drawingAnnotation(marker.text);
	const remainder = marker.text.slice(marker.coordinateEnd ?? header.header.length);
	if (marker.geometry) {
		const values = marker.vertices?.slice(1) ?? [];
		if (coordinates) values.unshift(`vec2(${coordinates.map((value) => Number(value.toFixed(6))).join(", ")})`);
		else if (values.length > 1) values.unshift("");
		return `${header.header}(${values.join(", ")})${remainder}`;
	}
	const suffix = remainder && !/^[\s;]/.test(remainder) ? ` ${remainder}` : remainder;
	const position = coordinates ? `(${coordinates.map((value) => Number(value.toFixed(6))).join(", ")})` : "";
	if (!coordinates && marker.pinExpression && !marker.geometry && !remainder.trim() && marker.expression === marker.pinExpression) return `${header.header} ${marker.expression}`;
	return header.header + position + suffix;
}
//#endregion
//#region src/shaderlibrary/editor/PointProbe.ts
function instrumentPoints(source, disabled = /* @__PURE__ */ new Set()) {
	const labels = [];
	const markers = new Map(pointMarkers(source).map((marker) => [marker.start, marker]));
	const vertexCount = Math.max(1, ...Array.from(markers.values(), (marker) => marker.vertices?.length ?? (marker.pinExpression ? 1 : 0)));
	const errors = [];
	const globalCaptures = [];
	let depth = 0;
	let transformed = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|[{}]|\b(?:gl_FragCoord|vUV|main)\b/g, (token, offset) => {
		if (token === "{") {
			depth++;
			return token;
		}
		if (token === "}") {
			depth--;
			return token;
		}
		if (token.startsWith("/*")) return token;
		if (token.startsWith("//")) {
			const marker = markers.get(offset);
			if (!marker) return token;
			const index = labels.length;
			labels.push(marker.label);
			errors[index] = marker.error;
			if (!marker.expression || marker.geometry && marker.error) return "";
			let expression = marker.expression;
			if (disabled.has(index)) return "";
			expression = expression.replace(/\b(gl_FragCoord|vUV)\b/g, (name) => name === "vUV" ? "rouPointUV" : "rouPointCoord");
			const space = (marker.space ?? "rouPointUV").replace(/\b(gl_FragCoord|vUV)\b/g, (name) => name === "vUV" ? "rouPointUV" : "rouPointCoord");
			const rewrite = (value) => value.replace(/\b(gl_FragCoord|vUV)\b/g, (name) => name === "vUV" ? "rouPointUV" : "rouPointCoord");
			const positions = (marker.vertices ?? (marker.pinExpression ? [marker.pinExpression] : [])).map((value, vertex) => {
				if (vertex === 0 && !marker.pinExpression) {
					const origin = marker.coordinates ? `vec2(${marker.coordinates.join(", ")})` : "rouPointUV";
					return `rouPointPosition(${index}, 0, ${origin});`;
				}
				return `rouPointPosition(${index}, ${vertex}, vec2((${rewrite(value)})));`;
			}).join(" ");
			const capture = `rouPointCapture(${index}, (${expression}));${marker.circle ? ` rouPointCircle(${index}, vec2((${space})));` : ""} ${positions}`;
			if (depth === 0) {
				globalCaptures.push(capture);
				return "";
			}
			return capture;
		}
		if (token === "main") return "rouPointUserMain";
		return token === "vUV" ? "rouPointUV" : "rouPointCoord";
	});
	if (!labels.length) return {
		source: "",
		labels,
		errors
	};
	transformed = transformed.replace(/(?:layout\s*\([^)]*\)\s*)?out\s+(?:(?:lowp|mediump|highp)\s+)?vec4\s+(fragColor|fragData)\s*;/g, "vec4 $1;").replace(/\bin\s+vec2\s+rouPointUV\s*;/g, "");
	const overloads = [];
	for (const [kind, scalar, vector] of [
		[
			1,
			"float",
			"vec"
		],
		[
			2,
			"int",
			"ivec"
		],
		[
			3,
			"uint",
			"uvec"
		],
		[
			4,
			"bool",
			"bvec"
		]
	]) for (let size = 1; size <= 4; size++) {
		const type = size === 1 ? scalar : `${vector}${size}`;
		const values = Array.from({ length: 4 }, (_, component) => {
			if (component >= size) return "0u";
			const value = size === 1 ? "value" : `value.${"xyzw"[component]}`;
			return kind === 1 ? `floatBitsToUint(${value})` : kind === 2 ? `uint(${value})` : kind === 4 ? `(${value} ? 1u : 0u)` : value;
		});
		overloads.push(`void rouPointCapture(int index, ${type} value) { rouPointCounts[index]++; if (rouPointOccurrence != 0 && rouPointCounts[index] != rouPointOccurrence) return; rouPointValues[index] = uvec4(${values.join(", ")}); rouPointTypes[index] = uvec4(${size}u, ${kind}u, 1u, 0u); }`);
	}
	const prelude = `
precision highp int;
uniform vec2 rouPointBase;
uniform vec2 rouPointResolution;
vec4 rouPointCoord;
vec2 rouPointUV;
uvec4 rouPointValues[${labels.length}];
uvec4 rouPointTypes[${labels.length}];
vec2 rouPointSpaces[${labels.length}];
int rouPointCounts[${labels.length}];
int rouPointOccurrence;
uvec4 rouPointPositions[${labels.length * vertexCount}];
layout(location = 0) out highp uvec4 rouPointOutput;
${overloads.join("\n")}
void rouPointPosition(int index, int vertex, vec2 value) {
  if (rouPointOccurrence != 0 && rouPointCounts[index] != rouPointOccurrence) return;
  rouPointPositions[index * ${vertexCount} + vertex] = uvec4(floatBitsToUint(value), 1u, 0u);
}
void rouPointCircle(int index, vec2 coordinates) {
  if (rouPointOccurrence != 0 && rouPointCounts[index] != rouPointOccurrence) return;
  if (rouPointTypes[index].x == 1u && rouPointTypes[index].y != 4u) {
    rouPointSpaces[index] = coordinates;
    rouPointTypes[index].w = 1u;
  }
}
`;
	transformed = transformed.replace(/precision\s+(?:lowp|mediump|highp)\s+float\s*;/, (precision) => precision + prelude);
	return {
		labels,
		errors,
		source: transformed + `
void main() {
  rouPointOccurrence = int(gl_FragCoord.x) / ${labels.length * 2};
  vec2 local = mod(gl_FragCoord.xy, 2.0);
  rouPointCoord = vec4(rouPointBase + local, 0.5, 1.0);
  rouPointUV = rouPointCoord.xy / rouPointResolution;
  for (int i = 0; i < ${labels.length}; i++) { rouPointValues[i] = uvec4(0u); rouPointTypes[i] = uvec4(0u); rouPointSpaces[i] = rouPointUV; rouPointCounts[i] = 0; }
  for (int i = 0; i < ${labels.length * vertexCount}; i++) rouPointPositions[i] = uvec4(0u);
  rouPointUserMain();
  ${globalCaptures.join("\n  ")}
  for (int i = 0; i < ${labels.length}; i++) {
    vec2 unitsPerPixel = vec2(length(dFdx(rouPointSpaces[i])), length(dFdy(rouPointSpaces[i])));
    if (rouPointTypes[i].w == 1u) rouPointValues[i].yz = floatBitsToUint(1.0 / (unitsPerPixel * rouPointResolution));
  }
  if (rouPointOccurrence == 0) for (int i = 0; i < ${labels.length}; i++) rouPointTypes[i].z = uint(rouPointCounts[i]);
  int index = (int(gl_FragCoord.x) / 2) % ${labels.length};
  rouPointOutput = uvec4(0u);
  ${Array.from({ length: labels.length }, (_, index) => `if (index == ${index}) { if (gl_FragCoord.y < 2.0) rouPointOutput = rouPointValues[${index}]; else if (gl_FragCoord.y < 4.0) rouPointOutput = rouPointTypes[${index}]; ${Array.from({ length: vertexCount }, (_, vertex) => `else if (gl_FragCoord.y < ${6 + vertex * 2}.0) rouPointOutput = rouPointPositions[${index * vertexCount + vertex}];`).join(" ")} }`).join("\n  ")}
}
`
	};
}
var PointSampler = class {
	gl;
	compile;
	release;
	draw;
	source = "";
	rawSource = "";
	labels = [];
	error;
	errors = [];
	captureErrors = [];
	program = null;
	targets = /* @__PURE__ */ new Map();
	maxTextureSize;
	pending = null;
	constructor(gl, compile, release, draw) {
		this.gl = gl;
		this.compile = compile;
		this.release = release;
		this.draw = draw;
		this.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
	}
	setDraw(draw) {
		this.draw = draw;
	}
	reset() {
		this.pending?.compilation.cancel();
		this.pending = null;
		if (this.program) this.release(this.program);
		for (const key of this.targets.keys()) this.releaseSample(key);
		this.program = null;
		this.source = "";
		this.rawSource = "";
		this.labels = [];
		this.error = void 0;
		this.errors = [];
		this.captureErrors = [];
	}
	releaseSample(key) {
		const target = this.targets.get(key);
		if (!target) return;
		const gl = this.gl;
		if (target.fence) gl.deleteSync(target.fence);
		gl.deleteTexture(target.texture);
		gl.deleteFramebuffer(target.framebuffer);
		gl.deleteBuffer(target.buffer);
		this.targets.delete(key);
	}
	sample(source, x, y, size, request, key = "cursor") {
		const gl = this.gl;
		if (source !== this.rawSource) {
			const canonical = pointCoordinateSource(source, true);
			if (canonical === this.source) {
				this.rawSource = source;
				const markers = pointMarkers(source);
				this.errors = markers.map((marker, index) => marker.error ?? this.captureErrors[index]);
			} else {
				this.pending?.compilation.cancel();
				this.pending = null;
				this.source = canonical;
				this.rawSource = source;
				this.error = void 0;
				this.captureErrors = [];
				try {
					const instrumented = instrumentPoints(source);
					this.labels = instrumented.labels;
					this.errors = instrumented.errors;
					if (this.labels.length) {
						if (this.labels.length * 2 > this.maxTextureSize) throw new Error("Too many point markers.");
						this.pending = {
							compilation: this.compile(instrumented.source),
							instrumented,
							disabled: /* @__PURE__ */ new Set()
						};
					} else {
						if (this.program) this.release(this.program);
						this.program = null;
						for (const key of this.targets.keys()) this.releaseSample(key);
					}
				} catch (error) {
					this.error = error instanceof Error ? error.message : String(error);
					if (!this.labels.length) this.labels = ["point"];
				}
			}
		}
		const pending = this.pending;
		if (pending) try {
			const program = pending.compilation.poll();
			if (program) {
				if (this.program) this.release(this.program);
				for (const key of this.targets.keys()) this.releaseSample(key);
				this.program = program;
				this.pending = null;
			}
		} catch (error) {
			pending.compilation.cancel();
			this.pending = null;
			const message = error instanceof Error ? error.message : String(error);
			const lines = pending.instrumented.source.split("\n");
			const failures = /* @__PURE__ */ new Map();
			for (const diagnostic of message.split("\n")) {
				const line = /(?:ERROR:\s*)?0:(\d+):/.exec(diagnostic);
				if (!line) continue;
				const sourceLine = lines[Number(line[1]) - 1] ?? "";
				for (const capture of sourceLine.matchAll(/rouPointCapture\((\d+),/g)) {
					const index = Number(capture[1]);
					if (pending.disabled.has(index)) continue;
					const messages = failures.get(index) ?? [];
					messages.push(diagnostic.replace(/(?:ERROR:\s*)?0:\d+:\s*/, "").trim());
					failures.set(index, messages);
				}
			}
			if (!failures.size) this.error = message;
			else {
				for (const [index, messages] of failures) {
					pending.disabled.add(index);
					this.errors[index] = [...new Set(messages)].join("\n");
					this.captureErrors[index] = this.errors[index];
				}
				try {
					const instrumented = instrumentPoints(source, pending.disabled);
					this.pending = {
						compilation: this.compile(instrumented.source),
						instrumented,
						disabled: pending.disabled
					};
				} catch (error) {
					this.error = error instanceof Error ? error.message : String(error);
				}
			}
		}
		const result = {
			labels: this.labels,
			error: this.error,
			errors: this.errors,
			pending: !!this.pending
		};
		if (this.pending || this.error || !this.program || !this.labels.length) return result;
		let target = this.targets.get(key);
		if (target && (target.size.width !== size.width || target.size.height !== size.height)) {
			this.releaseSample(key);
			target = void 0;
		}
		if (!target) {
			if (!request) {
				result.warming = true;
				return result;
			}
			const texture = gl.createTexture();
			const framebuffer = gl.createFramebuffer();
			const buffer = gl.createBuffer();
			if (!texture || !framebuffer || !buffer) {
				if (texture) gl.deleteTexture(texture);
				if (framebuffer) gl.deleteFramebuffer(framebuffer);
				if (buffer) gl.deleteBuffer(buffer);
				result.error = "Could not allocate the point sampler.";
				return result;
			}
			target = {
				texture,
				framebuffer,
				buffer,
				fence: null,
				pixels: new Uint32Array(this.labels.length * 160),
				result: new Uint32Array(this.labels.length * 160),
				ready: false,
				allocated: false,
				historyCount: 0,
				offset: {
					x: 0,
					y: 0
				},
				size: { ...size }
			};
			this.targets.set(key, target);
		}
		const historyCapacity = (target) => {
			let executions = 1;
			for (let index = 0; index < this.labels.length; index++) executions = Math.max(executions, target.result[this.labels.length * 16 + index * 8 + 2]);
			return executions > 1 ? Math.min(executions, 64, Math.floor(this.maxTextureSize / (this.labels.length * 2)) - 1) : 0;
		};
		const activeTarget = target;
		const publish = () => {
			const history = historyCapacity(activeTarget);
			result.warming = !activeTarget.ready || activeTarget.historyCount < history || history > 0 && (activeTarget.instances?.length ?? 0) < history;
			if (!result.warming) {
				result.pixels = activeTarget.result;
				result.instances = history ? activeTarget.instances?.slice(0, history) : void 0;
			} else {
				result.pixels = void 0;
				result.instances = void 0;
			}
		};
		publish();
		const previousBuffer = gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);
		if (target.fence) {
			const status = gl.clientWaitSync(target.fence, 0, 0);
			if (status === gl.TIMEOUT_EXPIRED) return result;
			gl.deleteSync(target.fence);
			target.fence = null;
			if (status === gl.WAIT_FAILED) {
				this.error = "Could not read the point sample.";
				result.error = this.error;
				return result;
			}
			gl.bindBuffer(gl.PIXEL_PACK_BUFFER, target.buffer);
			gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, target.pixels);
			gl.bindBuffer(gl.PIXEL_PACK_BUFFER, previousBuffer);
			const columns = this.labels.length * 2;
			const width = columns * (target.historyCount + 1);
			const copy = (occurrence, pixels) => {
				for (let index = 0; index < this.labels.length; index++) {
					const from = (target.offset.y * width + occurrence * columns + index * 2 + target.offset.x) * 4;
					pixels.set(target.pixels.subarray(from, from + 4), index * 8);
					pixels.set(target.pixels.subarray(from + width * 8, from + width * 8 + 4), columns * 8 + index * 8);
					for (let vertex = 0; vertex < 8; vertex++) {
						const position = from + width * (16 + vertex * 8);
						pixels.set(target.pixels.subarray(position, position + 4), this.labels.length * 32 + index * 64 + vertex * 8);
					}
				}
			};
			copy(0, target.result);
			target.instances = target.historyCount ? Array.from({ length: target.historyCount }, (_, occurrence) => {
				const pixels = target.instances?.[occurrence]?.pixels ?? new Uint32Array(this.labels.length * 160);
				copy(occurrence + 1, pixels);
				return {
					labels: this.labels,
					pixels,
					errors: this.errors
				};
			}) : void 0;
			target.ready = true;
			publish();
		}
		if (!request) return result;
		const historyCount = Math.max(target.historyCount, historyCapacity(target));
		if (historyCount !== target.historyCount) {
			target.historyCount = historyCount;
			target.pixels = new Uint32Array(this.labels.length * 160 * (historyCount + 1));
			target.allocated = false;
		}
		const width = this.labels.length * 2 * (historyCount + 1);
		const previousDraw = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING);
		const previousRead = gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
		const previousViewport = gl.getParameter(gl.VIEWPORT);
		const previousProgram = gl.getParameter(gl.CURRENT_PROGRAM);
		const previousVAO = gl.getParameter(gl.VERTEX_ARRAY_BINDING);
		const previousActive = gl.getParameter(gl.ACTIVE_TEXTURE);
		const previousTexture = gl.getParameter(gl.TEXTURE_BINDING_2D);
		const previousMask = gl.getParameter(gl.COLOR_WRITEMASK);
		const capabilities = [
			gl.BLEND,
			gl.SCISSOR_TEST,
			gl.DEPTH_TEST,
			gl.STENCIL_TEST,
			gl.CULL_FACE,
			gl.RASTERIZER_DISCARD,
			gl.DITHER
		];
		const enabled = capabilities.map((capability) => gl.isEnabled(capability));
		const packing = [
			gl.PACK_ALIGNMENT,
			gl.PACK_ROW_LENGTH,
			gl.PACK_SKIP_PIXELS,
			gl.PACK_SKIP_ROWS
		];
		const packValues = packing.map((name) => gl.getParameter(name));
		try {
			capabilities.forEach((capability) => gl.disable(capability));
			gl.colorMask(true, true, true, true);
			gl.bindTexture(gl.TEXTURE_2D, target.texture);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
			if (!target.allocated) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32UI, width, 20, 0, gl.RGBA_INTEGER, gl.UNSIGNED_INT, null);
			gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
			gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);
			if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("Point render target is incomplete.");
			gl.viewport(0, 0, width, 20);
			gl.clearBufferuiv(gl.COLOR, 0, /* @__PURE__ */ new Uint32Array(4));
			const px = Math.max(0, Math.min(size.width - 1, Math.floor(x * size.width)));
			const py = Math.max(0, Math.min(size.height - 1, Math.floor(y * size.height)));
			target.offset = {
				x: px % 2,
				y: py % 2
			};
			this.draw(this.program, [px - target.offset.x, py - target.offset.y], size);
			gl.bindBuffer(gl.PIXEL_PACK_BUFFER, target.buffer);
			if (!target.allocated) gl.bufferData(gl.PIXEL_PACK_BUFFER, target.pixels.byteLength, gl.STREAM_READ);
			target.allocated = true;
			packing.forEach((name, index) => gl.pixelStorei(name, index === 0 ? 4 : 0));
			gl.readPixels(0, 0, width, 20, gl.RGBA_INTEGER, gl.UNSIGNED_INT, 0);
			target.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
			if (!target.fence) throw new Error("Could not queue the point sample.");
			gl.flush();
		} catch (error) {
			this.error = error instanceof Error ? error.message : String(error);
			result.error = this.error;
		} finally {
			gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, previousDraw);
			gl.bindFramebuffer(gl.READ_FRAMEBUFFER, previousRead);
			gl.viewport(previousViewport[0], previousViewport[1], previousViewport[2], previousViewport[3]);
			gl.useProgram(previousProgram);
			gl.bindVertexArray(previousVAO);
			gl.bindBuffer(gl.PIXEL_PACK_BUFFER, previousBuffer);
			packing.forEach((name, index) => gl.pixelStorei(name, packValues[index]));
			gl.activeTexture(previousActive);
			gl.bindTexture(gl.TEXTURE_2D, previousTexture);
			gl.colorMask(previousMask[0], previousMask[1], previousMask[2], previousMask[3]);
			capabilities.forEach((capability, index) => enabled[index] ? gl.enable(capability) : gl.disable(capability));
		}
		return result;
	}
};
//#endregion
//#region src/shaderlibrary/utils/urlMedia.ts
var previewFrames = /* @__PURE__ */ new WeakMap();
function syncUrlMediaPreview(uniformName, frame, changed) {
	const preview = document.querySelector(`canvas[data-url-texture-preview-uniform="${CSS.escape(uniformName)}"]`);
	if (!preview) return;
	const width = Math.max(1, Math.min(256, Math.round(preview.clientWidth * devicePixelRatio)));
	const height = Math.max(1, Math.min(256, Math.round(preview.clientHeight * devicePixelRatio)));
	const resized = preview.width !== width || preview.height !== height;
	if (!changed && !resized && previewFrames.get(preview) === frame) return;
	if (resized) {
		preview.width = width;
		preview.height = height;
	}
	const sourceWidth = frame instanceof HTMLImageElement ? frame.naturalWidth : frame instanceof HTMLVideoElement ? frame.videoWidth : frame.width;
	const sourceHeight = frame instanceof HTMLImageElement ? frame.naturalHeight : frame instanceof HTMLVideoElement ? frame.videoHeight : frame.height;
	if (!sourceWidth || !sourceHeight) return;
	const context = preview.getContext("2d");
	if (!context) return;
	const scale = Math.max(width / sourceWidth, height / sourceHeight);
	const cropWidth = width / scale;
	const cropHeight = height / scale;
	context.clearRect(0, 0, width, height);
	try {
		context.drawImage(frame, (sourceWidth - cropWidth) / 2, (sourceHeight - cropHeight) / 2, cropWidth, cropHeight, 0, 0, width, height);
		previewFrames.set(preview, frame);
	} catch {}
}
var byteCache = /* @__PURE__ */ new Map();
var byteSizes = /* @__PURE__ */ new Map();
function dropBytes(url) {
	byteCache.delete(url);
	byteSizes.delete(url);
}
async function mediaBytes(url, refresh) {
	if (refresh) dropBytes(url);
	const cached = byteCache.get(url);
	if (cached) return cached;
	const pending = (async () => {
		const remote = /^https?:$/i.test(new URL(url, location.href).protocol) && new URL(url, location.href).origin !== location.origin;
		let response;
		if (remote) {
			const proxyUrl = `/api/texture-source?url=${encodeURIComponent(url)}${refresh ? "&refresh=1" : ""}`;
			try {
				response = await fetch(proxyUrl, { cache: refresh ? "no-cache" : "default" });
			} catch {}
		}
		if (!response?.ok) try {
			response = await fetch(url, {
				mode: "cors",
				cache: refresh ? "no-cache" : "default"
			});
		} catch (error) {
			if (!response) throw error;
		}
		if (!response?.ok) throw new Error(`Media request failed: ${response?.status ?? "network error"}`);
		return {
			type: response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase() ?? "",
			buffer: await response.arrayBuffer()
		};
	})();
	byteCache.set(url, pending);
	while (byteCache.size > 8) dropBytes(byteCache.keys().next().value);
	try {
		const result = await pending;
		if (byteCache.get(url) === pending) {
			if (result.buffer.byteLength > 16777216) dropBytes(url);
			else byteSizes.set(url, result.buffer.byteLength);
			while ([...byteSizes.values()].reduce((sum, size) => sum + size, 0) > 50331648) dropBytes(byteSizes.keys().next().value);
		}
		return result;
	} catch (error) {
		if (byteCache.get(url) === pending) dropBytes(url);
		throw error;
	}
}
function canvas(width, height) {
	const result = document.createElement("canvas");
	result.width = width;
	result.height = height;
	return result;
}
function image(url) {
	return new Promise((resolve, reject) => {
		const result = new Image();
		result.crossOrigin = "anonymous";
		result.onload = () => resolve(result);
		result.onerror = () => reject(/* @__PURE__ */ new Error("The image could not be loaded."));
		result.src = url;
	});
}
function video(url, objectUrl, signal) {
	return new Promise((resolve, reject) => {
		const element = document.createElement("video");
		element.crossOrigin = "anonymous";
		element.muted = true;
		element.loop = true;
		element.playsInline = true;
		element.preload = "auto";
		let settled = false;
		const fail = (error) => {
			if (settled) return;
			settled = true;
			clearTimeout(loadTimeout);
			signal?.removeEventListener("abort", abort);
			element.pause();
			element.removeAttribute("src");
			element.load();
			if (objectUrl) URL.revokeObjectURL(objectUrl);
			reject(error);
		};
		const abort = () => {
			fail(new DOMException("Media load cancelled.", "AbortError"));
		};
		const loadTimeout = setTimeout(() => fail(/* @__PURE__ */ new Error("The video did not become ready.")), 15e3);
		if (signal?.aborted) {
			abort();
			return;
		}
		signal?.addEventListener("abort", abort, { once: true });
		element.onloadeddata = () => {
			if (settled) return;
			settled = true;
			clearTimeout(loadTimeout);
			signal?.removeEventListener("abort", abort);
			element.play().catch(() => void 0);
			let lastTime = -1;
			resolve({
				frame: element,
				update: (time, playing) => {
					if (element.error) throw new Error("The video could not be decoded.");
					if (playing !== void 0) {
						if (!element.seeking && Number.isFinite(element.duration) && element.duration > 0) {
							const target = time % element.duration;
							if (Math.abs(element.currentTime - target) > (playing ? .1 : .01)) element.currentTime = target;
						}
						if (playing && element.paused) element.play().catch(() => void 0);
						else if (!playing && !element.paused) element.pause();
					}
					if (element.readyState < 2 || element.currentTime === lastTime) return false;
					lastTime = element.currentTime;
					return true;
				},
				seek: async (time) => {
					element.pause();
					if (!Number.isFinite(element.duration) || element.duration <= 0) return;
					const target = (time % element.duration + element.duration) % element.duration;
					if (Math.abs(element.currentTime - target) < .002) return;
					await new Promise((resolveSeek, rejectSeek) => {
						const finish = (error) => {
							clearTimeout(seekTimeout);
							element.removeEventListener("seeked", onSeeked);
							element.removeEventListener("error", onError);
							if (error) rejectSeek(error);
							else resolveSeek();
						};
						const onSeeked = () => finish();
						const onError = () => finish(/* @__PURE__ */ new Error("Video seek failed."));
						const seekTimeout = setTimeout(() => finish(/* @__PURE__ */ new Error("Video seek timed out.")), 5e3);
						element.addEventListener("seeked", onSeeked, { once: true });
						element.addEventListener("error", onError, { once: true });
						try {
							element.currentTime = target;
						} catch (error) {
							finish(error);
						}
					});
					lastTime = -1;
				},
				resume: () => {
					element.play().catch(() => void 0);
				},
				pause: () => element.pause(),
				dispose: () => {
					element.pause();
					element.removeAttribute("src");
					element.load();
					if (objectUrl) URL.revokeObjectURL(objectUrl);
				}
			});
		};
		element.onerror = () => {
			fail(/* @__PURE__ */ new Error("The video could not be loaded."));
		};
		element.src = url;
		element.load();
	});
}
function gif(buffer) {
	return __vitePreload(async () => {
		const { parseGIF, decompressFrames } = await import("./_offline-gif-decoder-CjG__lZx.js");
		return {
			parseGIF,
			decompressFrames
		};
	}, [], import.meta.url).then(({ parseGIF, decompressFrames }) => {
		const parsed = parseGIF(buffer);
		const frames = decompressFrames(parsed, true);
		if (!frames.length) throw new Error("The GIF has no frames.");
		const surface = canvas(parsed.lsd.width, parsed.lsd.height);
		const context = surface.getContext("2d");
		const patch = canvas(1, 1);
		const patchContext = patch.getContext("2d");
		const delays = frames.map((frame) => Math.max(20, frame.delay || 100));
		const duration = delays.reduce((sum, delay) => sum + delay, 0);
		let current = -1;
		let previous;
		let saved;
		const draw = (index) => {
			if (previous?.disposalType === 2) context.clearRect(previous.dims.left, previous.dims.top, previous.dims.width, previous.dims.height);
			else if (previous?.disposalType === 3 && saved) context.putImageData(saved, 0, 0);
			const frame = frames[index];
			saved = frame.disposalType === 3 ? context.getImageData(0, 0, surface.width, surface.height) : void 0;
			patch.width = frame.dims.width;
			patch.height = frame.dims.height;
			const pixels = patchContext.createImageData(patch.width, patch.height);
			pixels.data.set(frame.patch);
			patchContext.putImageData(pixels, 0, 0);
			context.drawImage(patch, frame.dims.left, frame.dims.top);
			previous = frame;
		};
		return {
			frame: surface,
			update: (time) => {
				let elapsed = (time * 1e3 % duration + duration) % duration;
				let index = 0;
				while (index < frames.length - 1 && elapsed >= delays[index]) elapsed -= delays[index++];
				if (index === current) return false;
				if (index < current) {
					context.clearRect(0, 0, surface.width, surface.height);
					previous = void 0;
					current = -1;
				}
				for (let i = current + 1; i <= index; i++) draw(i);
				current = index;
				return true;
			},
			dispose: () => {
				surface.width = 0;
				patch.width = 0;
			}
		};
	});
}
async function apng(buffer) {
	const imported = await __vitePreload(() => import("./lib-B1TZtgPx.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)), [], import.meta.url);
	const animation = (typeof imported.default === "function" ? imported.default : imported.default.default)(buffer);
	if (animation instanceof Error) throw animation;
	const surface = canvas(animation.width, animation.height);
	const player = await animation.getPlayer(surface.getContext("2d"), false);
	const delays = animation.frames.map((frame) => Math.max(20, frame.delay));
	const duration = delays.reduce((sum, delay) => sum + delay, 0);
	let current = -1;
	return {
		frame: surface,
		update: (time) => {
			let elapsed = (time * 1e3 % duration + duration) % duration;
			let index = 0;
			while (index < delays.length - 1 && elapsed >= delays[index]) elapsed -= delays[index++];
			if (current === index) return false;
			if (index < current) {
				player.stop();
				current = -1;
			}
			for (let i = current + 1; i <= index; i++) player.renderNextFrame();
			current = index;
			return true;
		},
		dispose: () => {
			player.stop();
			surface.width = 0;
		}
	};
}
async function decodedImage(buffer, type) {
	const Constructor = globalThis.ImageDecoder;
	if (!Constructor) return null;
	const decoder = new Constructor({
		data: buffer,
		type
	});
	try {
		await decoder.tracks.ready;
		const track = decoder.tracks.selectedTrack;
		if (!track || track.frameCount < 2) {
			decoder.close();
			return null;
		}
		const first = await decoder.decode({ frameIndex: 0 });
		const surface = canvas(first.image.displayWidth, first.image.displayHeight);
		const context = surface.getContext("2d");
		context.drawImage(first.image, 0, 0);
		const durations = [Math.max(20, (first.image.duration ?? 1e5) / 1e3)];
		first.image.close();
		for (let i = 1; i < track.frameCount; i++) {
			const frame = await decoder.decode({ frameIndex: i });
			durations.push(Math.max(20, (frame.image.duration ?? 1e5) / 1e3));
			frame.image.close();
		}
		const total = durations.reduce((sum, duration) => sum + duration, 0);
		const frameAt = (time) => {
			let elapsed = (time * 1e3 % total + total) % total;
			let index = 0;
			while (index < durations.length - 1 && elapsed >= durations[index]) elapsed -= durations[index++];
			return index;
		};
		let current = 0;
		let changed = false;
		let disposed = false;
		let pending = null;
		const draw = async (index) => {
			const result = await decoder.decode({ frameIndex: index });
			if (!disposed) {
				context.clearRect(0, 0, surface.width, surface.height);
				context.drawImage(result.image, 0, 0);
				current = index;
				changed = true;
			}
			result.image.close();
		};
		return {
			frame: surface,
			update: (time) => {
				const index = frameAt(time);
				if (index !== current && !pending) pending = draw(index).catch(() => void 0).finally(() => {
					pending = null;
				});
				const result = changed;
				changed = false;
				return result;
			},
			seek: async (time) => {
				if (pending) await pending;
				const index = frameAt(time);
				if (index !== current) await draw(index);
			},
			dispose: () => {
				disposed = true;
				decoder.close();
				surface.width = 0;
			}
		};
	} catch (error) {
		decoder.close();
		throw error;
	}
}
async function webp(buffer) {
	const [{ default: Module }, { default: wasmUrl }] = await Promise.all([__vitePreload(() => import("./webp-wasm-R98A8U8H.js"), [], import.meta.url), __vitePreload(() => import("./webp-wasm-BQeH2mUg.js"), [], import.meta.url)]);
	const frames = (await Module({ locateFile: () => wasmUrl })).decodeAnimation(new Uint8Array(buffer), true);
	if (!frames?.length) throw new Error("The WebP animation could not be decoded.");
	const surface = canvas(frames[0].width, frames[0].height);
	const context = surface.getContext("2d");
	const delays = frames.map((frame) => Math.max(20, frame.duration));
	const duration = delays.reduce((sum, delay) => sum + delay, 0);
	let current = -1;
	return {
		frame: surface,
		update: (time) => {
			let elapsed = (time * 1e3 % duration + duration) % duration;
			let index = 0;
			while (index < frames.length - 1 && elapsed >= delays[index]) elapsed -= delays[index++];
			if (index === current) return false;
			const frame = frames[index];
			const pixels = context.createImageData(frame.width, frame.height);
			pixels.data.set(frame.data);
			context.putImageData(pixels, 0, 0);
			current = index;
			return true;
		},
		dispose: () => {
			surface.width = 0;
			frames.length = 0;
		}
	};
}
async function loadUrlMedia(url, refresh = false, signal) {
	const path = new URL(url, location.href).pathname.toLowerCase();
	const videoPath = /\.(mp4|m4v|webm|mov|ogv|ogg)$/i.test(path);
	if (videoPath && !refresh && new URL(url, location.href).origin === location.origin) try {
		return await video(url, void 0, signal);
	} catch (error) {
		if (signal?.aborted) throw error;
	}
	const { type, buffer } = await mediaBytes(url, refresh);
	if (signal?.aborted) throw new DOMException("Media load cancelled.", "AbortError");
	const bytes = new Uint8Array(buffer);
	const signature = new TextDecoder().decode(bytes.subarray(0, 16));
	const isWebM = bytes[0] === 26 && bytes[1] === 69 && bytes[2] === 223 && bytes[3] === 163;
	const isMp4 = signature.slice(4, 8) === "ftyp";
	const isOgg = signature.startsWith("OggS");
	if (type.startsWith("video/") || videoPath || isOgg || isMp4 || isWebM) {
		const videoType = type.startsWith("video/") ? type : isWebM ? "video/webm" : isOgg ? "video/ogg" : "video/mp4";
		const objectUrl = URL.createObjectURL(new Blob([buffer], { type: videoType }));
		dropBytes(url);
		return video(objectUrl, objectUrl, signal);
	}
	if (type === "image/gif" || path.endsWith(".gif") || signature.startsWith("GIF8")) return gif(buffer);
	if ((type === "image/png" || bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) && new TextDecoder().decode(bytes.subarray(0, 65536)).includes("acTL")) return apng(buffer);
	if (type === "image/webp" || path.endsWith(".webp") || signature.slice(0, 4) === "RIFF" && signature.slice(8, 12) === "WEBP") {
		if (new TextDecoder().decode(buffer.slice(0, 256)).includes("ANIM")) return webp(buffer);
	}
	if (type === "image/avif") {
		const decoded = await decodedImage(buffer, type).catch(() => null);
		if (decoded) return decoded;
	}
	const objectUrl = URL.createObjectURL(new Blob([buffer], { type: type || "application/octet-stream" }));
	try {
		const element = await image(objectUrl);
		return {
			frame: element,
			update: () => false,
			dispose: () => {
				element.src = "";
				URL.revokeObjectURL(objectUrl);
			}
		};
	} catch (error) {
		URL.revokeObjectURL(objectUrl);
		throw error;
	}
}
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
/**
* The texture will simply repeat to infinity.
*
* @type {number}
* @constant
*/
var RepeatWrapping = 1e3;
/**
* The last pixel of the texture stretches to the edge of the mesh.
*
* @type {number}
* @constant
*/
var ClampToEdgeWrapping = 1001;
/**
* The texture will repeats to infinity, mirroring on each repeat.
*
* @type {number}
* @constant
*/
var MirroredRepeatWrapping = 1002;
/**
* Returns the value of the texture element that is nearest (in Manhattan distance)
* to the specified texture coordinates.
*
* @type {number}
* @constant
*/
var NearestFilter = 1003;
/**
* Returns the weighted average of the four texture elements that are closest to the specified
* texture coordinates, and can include items wrapped or repeated from other parts of a texture,
* depending on the values of `wrapS` and `wrapT`, and on the exact mapping.
*
* @type {number}
* @constant
*/
var LinearFilter = 1006;
/**
* Chooses the two mipmaps that most closely match the size of the pixel being textured and uses
* the `LinearFilter` criterion to produce a texture value from each mipmap. The final texture value
* is a weighted average of those two values.
*
* @type {number}
* @constant
*/
var LinearMipmapLinearFilter = 1008;
/**
* An unsigned byte data type for textures.
*
* @type {number}
* @constant
*/
var UnsignedByteType = 1009;
/**
* A float data type for textures.
*
* @type {number}
* @constant
*/
var FloatType = 1015;
/**
* A half float data type for textures.
*
* @type {number}
* @constant
*/
var HalfFloatType = 1016;
/**
* Reads the red, green, blue and alpha components.
*
* @type {number}
* @constant
*/
var RGBAFormat = 1023;
/**
* Discrete interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
var InterpolateDiscrete = 2300;
/**
* Linear interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
var InterpolateLinear = 2301;
/**
* Smooth interpolation mode for keyframe tracks.
*
* @type {number}
* @constant
*/
var InterpolateSmooth = 2302;
/**
* Bezier interpolation mode for keyframe tracks.
*
* Uses cubic Bezier curves with explicit 2D control points.
* Requires tangent data to be set on the track.
*
* @type {number}
* @constant
*/
var InterpolateBezier = 2303;
/**
* Zero curvature ending for animations.
*
* @type {number}
* @constant
*/
var ZeroCurvatureEnding = 2400;
/**
* Zero slope ending for animations.
*
* @type {number}
* @constant
*/
var ZeroSlopeEnding = 2401;
/**
* Wrap around ending for animations.
*
* @type {number}
* @constant
*/
var WrapAroundEnding = 2402;
/**
* sRGB color space.
*
* @type {string}
* @constant
*/
var SRGBColorSpace = "srgb";
/**
* sRGB-linear color space.
*
* @type {string}
* @constant
*/
var LinearSRGBColorSpace = "srgb-linear";
/**
* Linear transfer function.
*
* @type {string}
* @constant
*/
var LinearTransfer = "linear";
/**
* sRGB transfer function.
*
* @type {string}
* @constant
*/
var SRGBTransfer = "srgb";
/**
* WebGL coordinate system.
*
* @type {number}
* @constant
*/
var WebGLCoordinateSystem = 2e3;
/**
* Returns `true` if the given object is a typed array.
*
* @param {any} array - The object to check.
* @return {boolean} Whether the given object is a typed array.
*/
function isTypedArray(array) {
	return ArrayBuffer.isView(array) && !(array instanceof DataView);
}
/**
* Creates an XHTML element with the specified tag name.
*
* This function uses the XHTML namespace to create DOM elements,
* ensuring proper element creation in XML-based contexts.
*
* @private
* @param {string} name - The tag name of the element to create (e.g., 'canvas', 'div').
* @return {HTMLElement} The created XHTML element.
*/
function createElementNS(name) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", name);
}
/**
* Internal cache for tracking warning messages to prevent duplicate warnings.
*
* @private
* @type {Object<string, boolean>}
*/
var _cache = {};
/**
* Custom console function handler for intercepting log, warn, and error calls.
*
* @private
* @type {Function|null}
*/
var _setConsoleFunction = null;
/**
* Enhances log/warn/error messages related to TSL.
*
* @param {Array<any>} params - The original message parameters.
* @returns {Array<any>} The filtered and enhanced message parameters.
*/
function enhanceLogMessage(params) {
	const message = params[0];
	if (typeof message === "string" && message.startsWith("TSL:")) {
		const stackTrace = params[1];
		if (stackTrace && stackTrace.isStackTrace) params[0] += " " + stackTrace.getLocation();
		else params[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return params;
}
/**
* Logs a warning message with the 'THREE.' prefix.
*
* If a custom console function is set via setConsoleFunction(), it will be used
* instead of the native console.warn. The first parameter is treated as the
* method name and is automatically prefixed with 'THREE.'.
*
* @param {...any} params - The message components. The first param is used as
*                          the method name and prefixed with 'THREE.'.
*/
function warn(...params) {
	params = enhanceLogMessage(params);
	const message = "THREE." + params.shift();
	if (_setConsoleFunction) _setConsoleFunction("warn", message, ...params);
	else {
		const stackTrace = params[0];
		if (stackTrace && stackTrace.isStackTrace) console.warn(stackTrace.getError(message));
		else console.warn(message, ...params);
	}
}
/**
* Logs an error message with the 'THREE.' prefix.
*
* If a custom console function is set via setConsoleFunction(), it will be used
* instead of the native console.error. The first parameter is treated as the
* method name and is automatically prefixed with 'THREE.'.
*
* @param {...any} params - The message components. The first param is used as
*                          the method name and prefixed with 'THREE.'.
*/
function error(...params) {
	params = enhanceLogMessage(params);
	const message = "THREE." + params.shift();
	if (_setConsoleFunction) _setConsoleFunction("error", message, ...params);
	else {
		const stackTrace = params[0];
		if (stackTrace && stackTrace.isStackTrace) console.error(stackTrace.getError(message));
		else console.error(message, ...params);
	}
}
/**
* Logs a warning message only once, preventing duplicate warnings.
*
* This function maintains an internal cache of warning messages and will only
* output each unique warning message once. Useful for warnings that may be
* triggered repeatedly but should only be shown to the user once.
*
* @param {...any} params - The warning message components.
*/
function warnOnce(...params) {
	const message = params.join(" ");
	if (message in _cache) return;
	_cache[message] = true;
	warn(...params);
}
/**
* This modules allows to dispatch event objects on custom JavaScript objects.
*
* Main repository: [eventdispatcher.js](https://github.com/mrdoob/eventdispatcher.js/)
*
* Code Example:
* ```js
* class Car extends EventDispatcher {
* 	start() {
*		this.dispatchEvent( { type: 'start', message: 'vroom vroom!' } );
*	}
*};
*
* // Using events with the custom object
* const car = new Car();
* car.addEventListener( 'start', function ( event ) {
* 	alert( event.message );
* } );
*
* car.start();
* ```
*/
var EventDispatcher = class {
	/**
	* Adds the given event listener to the given event type.
	*
	* @param {string} type - The type of event to listen to.
	* @param {Function} listener - The function that gets called when the event is fired.
	*/
	addEventListener(type, listener) {
		if (this._listeners === void 0) this._listeners = {};
		const listeners = this._listeners;
		if (listeners[type] === void 0) listeners[type] = [];
		if (listeners[type].indexOf(listener) === -1) listeners[type].push(listener);
	}
	/**
	* Returns `true` if the given event listener has been added to the given event type.
	*
	* @param {string} type - The type of event.
	* @param {Function} listener - The listener to check.
	* @return {boolean} Whether the given event listener has been added to the given event type.
	*/
	hasEventListener(type, listener) {
		const listeners = this._listeners;
		if (listeners === void 0) return false;
		return listeners[type] !== void 0 && listeners[type].indexOf(listener) !== -1;
	}
	/**
	* Removes the given event listener from the given event type.
	*
	* @param {string} type - The type of event.
	* @param {Function} listener - The listener to remove.
	*/
	removeEventListener(type, listener) {
		const listeners = this._listeners;
		if (listeners === void 0) return;
		const listenerArray = listeners[type];
		if (listenerArray !== void 0) {
			const index = listenerArray.indexOf(listener);
			if (index !== -1) listenerArray.splice(index, 1);
		}
	}
	/**
	* Dispatches an event object.
	*
	* @param {Object} event - The event that gets fired.
	*/
	dispatchEvent(event) {
		const listeners = this._listeners;
		if (listeners === void 0) return;
		const listenerArray = listeners[event.type];
		if (listenerArray !== void 0) {
			event.target = this;
			const array = listenerArray.slice(0);
			for (let i = 0, l = array.length; i < l; i++) array[i].call(this, event);
			event.target = null;
		}
	}
};
var _lut = [
	"00",
	"01",
	"02",
	"03",
	"04",
	"05",
	"06",
	"07",
	"08",
	"09",
	"0a",
	"0b",
	"0c",
	"0d",
	"0e",
	"0f",
	"10",
	"11",
	"12",
	"13",
	"14",
	"15",
	"16",
	"17",
	"18",
	"19",
	"1a",
	"1b",
	"1c",
	"1d",
	"1e",
	"1f",
	"20",
	"21",
	"22",
	"23",
	"24",
	"25",
	"26",
	"27",
	"28",
	"29",
	"2a",
	"2b",
	"2c",
	"2d",
	"2e",
	"2f",
	"30",
	"31",
	"32",
	"33",
	"34",
	"35",
	"36",
	"37",
	"38",
	"39",
	"3a",
	"3b",
	"3c",
	"3d",
	"3e",
	"3f",
	"40",
	"41",
	"42",
	"43",
	"44",
	"45",
	"46",
	"47",
	"48",
	"49",
	"4a",
	"4b",
	"4c",
	"4d",
	"4e",
	"4f",
	"50",
	"51",
	"52",
	"53",
	"54",
	"55",
	"56",
	"57",
	"58",
	"59",
	"5a",
	"5b",
	"5c",
	"5d",
	"5e",
	"5f",
	"60",
	"61",
	"62",
	"63",
	"64",
	"65",
	"66",
	"67",
	"68",
	"69",
	"6a",
	"6b",
	"6c",
	"6d",
	"6e",
	"6f",
	"70",
	"71",
	"72",
	"73",
	"74",
	"75",
	"76",
	"77",
	"78",
	"79",
	"7a",
	"7b",
	"7c",
	"7d",
	"7e",
	"7f",
	"80",
	"81",
	"82",
	"83",
	"84",
	"85",
	"86",
	"87",
	"88",
	"89",
	"8a",
	"8b",
	"8c",
	"8d",
	"8e",
	"8f",
	"90",
	"91",
	"92",
	"93",
	"94",
	"95",
	"96",
	"97",
	"98",
	"99",
	"9a",
	"9b",
	"9c",
	"9d",
	"9e",
	"9f",
	"a0",
	"a1",
	"a2",
	"a3",
	"a4",
	"a5",
	"a6",
	"a7",
	"a8",
	"a9",
	"aa",
	"ab",
	"ac",
	"ad",
	"ae",
	"af",
	"b0",
	"b1",
	"b2",
	"b3",
	"b4",
	"b5",
	"b6",
	"b7",
	"b8",
	"b9",
	"ba",
	"bb",
	"bc",
	"bd",
	"be",
	"bf",
	"c0",
	"c1",
	"c2",
	"c3",
	"c4",
	"c5",
	"c6",
	"c7",
	"c8",
	"c9",
	"ca",
	"cb",
	"cc",
	"cd",
	"ce",
	"cf",
	"d0",
	"d1",
	"d2",
	"d3",
	"d4",
	"d5",
	"d6",
	"d7",
	"d8",
	"d9",
	"da",
	"db",
	"dc",
	"dd",
	"de",
	"df",
	"e0",
	"e1",
	"e2",
	"e3",
	"e4",
	"e5",
	"e6",
	"e7",
	"e8",
	"e9",
	"ea",
	"eb",
	"ec",
	"ed",
	"ee",
	"ef",
	"f0",
	"f1",
	"f2",
	"f3",
	"f4",
	"f5",
	"f6",
	"f7",
	"f8",
	"f9",
	"fa",
	"fb",
	"fc",
	"fd",
	"fe",
	"ff"
];
Math.PI / 180;
180 / Math.PI;
/**
* Generate a [UUID](https://en.wikipedia.org/wiki/Universally_unique_identifier)
* (universally unique identifier).
*
* @return {string} The UUID.
*/
function generateUUID() {
	const d0 = Math.random() * 4294967295 | 0;
	const d1 = Math.random() * 4294967295 | 0;
	const d2 = Math.random() * 4294967295 | 0;
	const d3 = Math.random() * 4294967295 | 0;
	return (_lut[d0 & 255] + _lut[d0 >> 8 & 255] + _lut[d0 >> 16 & 255] + _lut[d0 >> 24 & 255] + "-" + _lut[d1 & 255] + _lut[d1 >> 8 & 255] + "-" + _lut[d1 >> 16 & 15 | 64] + _lut[d1 >> 24 & 255] + "-" + _lut[d2 & 63 | 128] + _lut[d2 >> 8 & 255] + "-" + _lut[d2 >> 16 & 255] + _lut[d2 >> 24 & 255] + _lut[d3 & 255] + _lut[d3 >> 8 & 255] + _lut[d3 >> 16 & 255] + _lut[d3 >> 24 & 255]).toLowerCase();
}
/**
* Clamps the given value between min and max.
*
* @param {number} value - The value to clamp.
* @param {number} min - The min value.
* @param {number} max - The max value.
* @return {number} The clamped value.
*/
function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}
/**
* Computes the Euclidean modulo of the given parameters that
* is `( ( n % m ) + m ) % m`.
*
* @param {number} n - The first parameter.
* @param {number} m - The second parameter.
* @return {number} The Euclidean modulo.
*/
function euclideanModulo(n, m) {
	return (n % m + m) % m;
}
/**
* Returns a value linearly interpolated from two known points based on the given interval -
* `t = 0` will return `x` and `t = 1` will return `y`.
*
* @param {number} x - The start point
* @param {number} y - The end point.
* @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
* @return {number} The interpolated value.
*/
function lerp(x, y, t) {
	return (1 - t) * x + t * y;
}
/**
* Class representing a 2D vector. A 2D vector is an ordered pair of numbers
* (labeled x and y), which can be used to represent a number of things, such as:
*
* - A point in 2D space (i.e. a position on a plane).
* - A direction and length across a plane. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0)` to `(x, y)`
* and the direction is also measured from `(0, 0)` towards `(x, y)`.
* - Any arbitrary ordered pair of numbers.
*
* There are other things a 2D vector can be used to represent, such as
* momentum vectors, complex numbers and so on, however these are the most
* common uses in three.js.
*
* Iterating through a vector instance will yield its components `(x, y)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector2( 0, 1 );
*
* //no arguments; will be initialised to (0, 0)
* const b = new THREE.Vector2( );
*
* const d = a.distanceTo( b );
* ```
*/
var Vector2 = class Vector2 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		Vector2.prototype.isVector2 = true;
	}
	/**
	* Constructs a new 2D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	*/
	constructor(x = 0, y = 0) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
	}
	/**
	* Alias for {@link Vector2#x}.
	*
	* @type {number}
	*/
	get width() {
		return this.x;
	}
	set width(value) {
		this.x = value;
	}
	/**
	* Alias for {@link Vector2#y}.
	*
	* @type {number}
	*/
	get height() {
		return this.y;
	}
	set height(value) {
		this.y = value;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @return {Vector2} A reference to this vector.
	*/
	set(x, y) {
		this.x = x;
		this.y = y;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector2} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value
	*
	* @param {number} x - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value
	*
	* @param {number} y - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y.
	* @param {number} value - The value to set.
	* @return {Vector2} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			default: throw new Error("index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw new Error("index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector2} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector2} v - The vector to copy.
	* @return {Vector2} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector2} v - The vector to add.
	* @return {Vector2} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector2} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector2} a - The first vector.
	* @param {Vector2} b - The second vector.
	* @return {Vector2} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector2} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector2} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector2} v - The vector to subtract.
	* @return {Vector2} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector2} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector2} a - The first vector.
	* @param {Vector2} b - The second vector.
	* @return {Vector2} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector2} v - The vector to multiply.
	* @return {Vector2} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector2} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		return this;
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector2} v - The vector to divide.
	* @return {Vector2} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector2} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* Multiplies this vector (with an implicit 1 as the 3rd component) by
	* the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to apply.
	* @return {Vector2} A reference to this vector.
	*/
	applyMatrix3(m) {
		const x = this.x, y = this.y;
		const e = m.elements;
		this.x = e[0] * x + e[3] * y + e[6];
		this.y = e[1] * x + e[4] * y + e[7];
		return this;
	}
	/**
	* If this vector's x or y value is greater than the given vector's x or y
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector2} v - The vector.
	* @return {Vector2} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		return this;
	}
	/**
	* If this vector's x or y value is less than the given vector's x or y
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector2} v - The vector.
	* @return {Vector2} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		return this;
	}
	/**
	* If this vector's x or y value is greater than the max vector's x or y
	* value, it is replaced by the corresponding value.
	* If this vector's x or y value is less than the min vector's x or y value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector2} min - The minimum x and y values.
	* @param {Vector2} max - The maximum x and y values in the desired range.
	* @return {Vector2} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp(this.x, min.x, max.x);
		this.y = clamp(this.y, min.y, max.y);
		return this;
	}
	/**
	* If this vector's x or y values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x or y values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector2} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp(this.x, minVal, maxVal);
		this.y = clamp(this.y, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector2} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector2} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector2} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x and y = -y.
	*
	* @return {Vector2} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector2} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y;
	}
	/**
	* Calculates the cross product of the given vector with this instance.
	*
	* @param {Vector2} v - The vector to compute the cross product with.
	* @return {number} The result of the cross product.
	*/
	cross(v) {
		return this.x * v.y - this.y * v.x;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector2} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Computes the angle in radians of this vector with respect to the positive x-axis.
	*
	* @return {number} The angle in radians.
	*/
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	/**
	* Returns the angle between the given vector and this instance in radians.
	*
	* @param {Vector2} v - The vector to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(v) {
		const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
		if (denominator === 0) return Math.PI / 2;
		const theta = this.dot(v) / denominator;
		return Math.acos(clamp(theta, -1, 1));
	}
	/**
	* Computes the distance from the given vector to this instance.
	*
	* @param {Vector2} v - The vector to compute the distance to.
	* @return {number} The distance.
	*/
	distanceTo(v) {
		return Math.sqrt(this.distanceToSquared(v));
	}
	/**
	* Computes the squared distance from the given vector to this instance.
	* If you are just comparing the distance with another distance, you should compare
	* the distance squared instead as it is slightly more efficient to calculate.
	*
	* @param {Vector2} v - The vector to compute the squared distance to.
	* @return {number} The squared distance.
	*/
	distanceToSquared(v) {
		const dx = this.x - v.x, dy = this.y - v.y;
		return dx * dx + dy * dy;
	}
	/**
	* Computes the Manhattan distance from the given vector to this instance.
	*
	* @param {Vector2} v - The vector to compute the Manhattan distance to.
	* @return {number} The Manhattan distance.
	*/
	manhattanDistanceTo(v) {
		return Math.abs(this.x - v.x) + Math.abs(this.y - v.y);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector2} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector2} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector2} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector2} v1 - The first vector.
	* @param {Vector2} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector2} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector2} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]` and y
	* value to be `array[ offset + 1 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector2} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector2} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		return this;
	}
	/**
	* Rotates this vector around the given center by the given angle.
	*
	* @param {Vector2} center - The point around which to rotate.
	* @param {number} angle - The angle to rotate, in radians.
	* @return {Vector2} A reference to this vector.
	*/
	rotateAround(center, angle) {
		const c = Math.cos(angle), s = Math.sin(angle);
		const x = this.x - center.x;
		const y = this.y - center.y;
		this.x = x * c - y * s + center.x;
		this.y = x * s + y * c + center.y;
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector2} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
	}
};
/**
* Class for representing a Quaternion. Quaternions are used in three.js to represent rotations.
*
* Iterating through a vector instance will yield its components `(x, y, z, w)` in
* the corresponding order.
*
* Note that three.js expects Quaternions to be normalized.
* ```js
* const quaternion = new THREE.Quaternion();
* quaternion.setFromAxisAngle( new THREE.Vector3( 0, 1, 0 ), Math.PI / 2 );
*
* const vector = new THREE.Vector3( 1, 0, 0 );
* vector.applyQuaternion( quaternion );
* ```
*/
var Quaternion = class {
	/**
	* Constructs a new quaternion.
	*
	* @param {number} [x=0] - The x value of this quaternion.
	* @param {number} [y=0] - The y value of this quaternion.
	* @param {number} [z=0] - The z value of this quaternion.
	* @param {number} [w=1] - The w value of this quaternion.
	*/
	constructor(x = 0, y = 0, z = 0, w = 1) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isQuaternion = true;
		this._x = x;
		this._y = y;
		this._z = z;
		this._w = w;
	}
	/**
	* Interpolates between two quaternions via SLERP. This implementation assumes the
	* quaternion data are managed in flat arrays.
	*
	* @param {Array<number>} dst - The destination array.
	* @param {number} dstOffset - An offset into the destination array.
	* @param {Array<number>} src0 - The source array of the first quaternion.
	* @param {number} srcOffset0 - An offset into the first source array.
	* @param {Array<number>} src1 -  The source array of the second quaternion.
	* @param {number} srcOffset1 - An offset into the second source array.
	* @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
	* @see {@link Quaternion#slerp}
	*/
	static slerpFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1, t) {
		let x0 = src0[srcOffset0 + 0], y0 = src0[srcOffset0 + 1], z0 = src0[srcOffset0 + 2], w0 = src0[srcOffset0 + 3];
		let x1 = src1[srcOffset1 + 0], y1 = src1[srcOffset1 + 1], z1 = src1[srcOffset1 + 2], w1 = src1[srcOffset1 + 3];
		if (w0 !== w1 || x0 !== x1 || y0 !== y1 || z0 !== z1) {
			let dot = x0 * x1 + y0 * y1 + z0 * z1 + w0 * w1;
			if (dot < 0) {
				x1 = -x1;
				y1 = -y1;
				z1 = -z1;
				w1 = -w1;
				dot = -dot;
			}
			let s = 1 - t;
			if (dot < .9995) {
				const theta = Math.acos(dot);
				const sin = Math.sin(theta);
				s = Math.sin(s * theta) / sin;
				t = Math.sin(t * theta) / sin;
				x0 = x0 * s + x1 * t;
				y0 = y0 * s + y1 * t;
				z0 = z0 * s + z1 * t;
				w0 = w0 * s + w1 * t;
			} else {
				x0 = x0 * s + x1 * t;
				y0 = y0 * s + y1 * t;
				z0 = z0 * s + z1 * t;
				w0 = w0 * s + w1 * t;
				const f = 1 / Math.sqrt(x0 * x0 + y0 * y0 + z0 * z0 + w0 * w0);
				x0 *= f;
				y0 *= f;
				z0 *= f;
				w0 *= f;
			}
		}
		dst[dstOffset] = x0;
		dst[dstOffset + 1] = y0;
		dst[dstOffset + 2] = z0;
		dst[dstOffset + 3] = w0;
	}
	/**
	* Multiplies two quaternions. This implementation assumes the quaternion data are managed
	* in flat arrays.
	*
	* @param {Array<number>} dst - The destination array.
	* @param {number} dstOffset - An offset into the destination array.
	* @param {Array<number>} src0 - The source array of the first quaternion.
	* @param {number} srcOffset0 - An offset into the first source array.
	* @param {Array<number>} src1 -  The source array of the second quaternion.
	* @param {number} srcOffset1 - An offset into the second source array.
	* @return {Array<number>} The destination array.
	* @see {@link Quaternion#multiplyQuaternions}.
	*/
	static multiplyQuaternionsFlat(dst, dstOffset, src0, srcOffset0, src1, srcOffset1) {
		const x0 = src0[srcOffset0];
		const y0 = src0[srcOffset0 + 1];
		const z0 = src0[srcOffset0 + 2];
		const w0 = src0[srcOffset0 + 3];
		const x1 = src1[srcOffset1];
		const y1 = src1[srcOffset1 + 1];
		const z1 = src1[srcOffset1 + 2];
		const w1 = src1[srcOffset1 + 3];
		dst[dstOffset] = x0 * w1 + w0 * x1 + y0 * z1 - z0 * y1;
		dst[dstOffset + 1] = y0 * w1 + w0 * y1 + z0 * x1 - x0 * z1;
		dst[dstOffset + 2] = z0 * w1 + w0 * z1 + x0 * y1 - y0 * x1;
		dst[dstOffset + 3] = w0 * w1 - x0 * x1 - y0 * y1 - z0 * z1;
		return dst;
	}
	/**
	* The x value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get x() {
		return this._x;
	}
	set x(value) {
		this._x = value;
		this._onChangeCallback();
	}
	/**
	* The y value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get y() {
		return this._y;
	}
	set y(value) {
		this._y = value;
		this._onChangeCallback();
	}
	/**
	* The z value of this quaternion.
	*
	* @type {number}
	* @default 0
	*/
	get z() {
		return this._z;
	}
	set z(value) {
		this._z = value;
		this._onChangeCallback();
	}
	/**
	* The w value of this quaternion.
	*
	* @type {number}
	* @default 1
	*/
	get w() {
		return this._w;
	}
	set w(value) {
		this._w = value;
		this._onChangeCallback();
	}
	/**
	* Sets the quaternion components.
	*
	* @param {number} x - The x value of this quaternion.
	* @param {number} y - The y value of this quaternion.
	* @param {number} z - The z value of this quaternion.
	* @param {number} w - The w value of this quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	set(x, y, z, w) {
		this._x = x;
		this._y = y;
		this._z = z;
		this._w = w;
		this._onChangeCallback();
		return this;
	}
	/**
	* Returns a new quaternion with copied values from this instance.
	*
	* @return {Quaternion} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	/**
	* Copies the values of the given quaternion to this instance.
	*
	* @param {Quaternion} quaternion - The quaternion to copy.
	* @return {Quaternion} A reference to this quaternion.
	*/
	copy(quaternion) {
		this._x = quaternion.x;
		this._y = quaternion.y;
		this._z = quaternion.z;
		this._w = quaternion.w;
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the rotation specified by the given
	* Euler angles.
	*
	* @param {Euler} euler - The Euler angles.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromEuler(euler, update = true) {
		const x = euler._x, y = euler._y, z = euler._z, order = euler._order;
		const cos = Math.cos;
		const sin = Math.sin;
		const c1 = cos(x / 2);
		const c2 = cos(y / 2);
		const c3 = cos(z / 2);
		const s1 = sin(x / 2);
		const s2 = sin(y / 2);
		const s3 = sin(z / 2);
		switch (order) {
			case "XYZ":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "YXZ":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			case "ZXY":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "ZYX":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			case "YZX":
				this._x = s1 * c2 * c3 + c1 * s2 * s3;
				this._y = c1 * s2 * c3 + s1 * c2 * s3;
				this._z = c1 * c2 * s3 - s1 * s2 * c3;
				this._w = c1 * c2 * c3 - s1 * s2 * s3;
				break;
			case "XZY":
				this._x = s1 * c2 * c3 - c1 * s2 * s3;
				this._y = c1 * s2 * c3 - s1 * c2 * s3;
				this._z = c1 * c2 * s3 + s1 * s2 * c3;
				this._w = c1 * c2 * c3 + s1 * s2 * s3;
				break;
			default: warn("Quaternion: .setFromEuler() encountered an unknown order: " + order);
		}
		if (update === true) this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the given axis and angle.
	*
	* @param {Vector3} axis - The normalized axis.
	* @param {number} angle - The angle in radians.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromAxisAngle(axis, angle) {
		const halfAngle = angle / 2, s = Math.sin(halfAngle);
		this._x = axis.x * s;
		this._y = axis.y * s;
		this._z = axis.z * s;
		this._w = Math.cos(halfAngle);
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion from the given rotation matrix.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromRotationMatrix(m) {
		const te = m.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10], trace = m11 + m22 + m33;
		if (trace > 0) {
			const s = .5 / Math.sqrt(trace + 1);
			this._w = .25 / s;
			this._x = (m32 - m23) * s;
			this._y = (m13 - m31) * s;
			this._z = (m21 - m12) * s;
		} else if (m11 > m22 && m11 > m33) {
			const s = 2 * Math.sqrt(1 + m11 - m22 - m33);
			this._w = (m32 - m23) / s;
			this._x = .25 * s;
			this._y = (m12 + m21) / s;
			this._z = (m13 + m31) / s;
		} else if (m22 > m33) {
			const s = 2 * Math.sqrt(1 + m22 - m11 - m33);
			this._w = (m13 - m31) / s;
			this._x = (m12 + m21) / s;
			this._y = .25 * s;
			this._z = (m23 + m32) / s;
		} else {
			const s = 2 * Math.sqrt(1 + m33 - m11 - m22);
			this._w = (m21 - m12) / s;
			this._x = (m13 + m31) / s;
			this._y = (m23 + m32) / s;
			this._z = .25 * s;
		}
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets this quaternion to the rotation required to rotate the direction vector
	* `vFrom` to the direction vector `vTo`.
	*
	* @param {Vector3} vFrom - The first (normalized) direction vector.
	* @param {Vector3} vTo - The second (normalized) direction vector.
	* @return {Quaternion} A reference to this quaternion.
	*/
	setFromUnitVectors(vFrom, vTo) {
		let r = vFrom.dot(vTo) + 1;
		if (r < 1e-8) {
			r = 0;
			if (Math.abs(vFrom.x) > Math.abs(vFrom.z)) {
				this._x = -vFrom.y;
				this._y = vFrom.x;
				this._z = 0;
				this._w = r;
			} else {
				this._x = 0;
				this._y = -vFrom.z;
				this._z = vFrom.y;
				this._w = r;
			}
		} else {
			this._x = vFrom.y * vTo.z - vFrom.z * vTo.y;
			this._y = vFrom.z * vTo.x - vFrom.x * vTo.z;
			this._z = vFrom.x * vTo.y - vFrom.y * vTo.x;
			this._w = r;
		}
		return this.normalize();
	}
	/**
	* Returns the angle between this quaternion and the given one in radians.
	*
	* @param {Quaternion} q - The quaternion to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(q) {
		return 2 * Math.acos(Math.abs(clamp(this.dot(q), -1, 1)));
	}
	/**
	* Rotates this quaternion by a given angular step to the given quaternion.
	* The method ensures that the final quaternion will not overshoot `q`.
	*
	* @param {Quaternion} q - The target quaternion.
	* @param {number} step - The angular step in radians.
	* @return {Quaternion} A reference to this quaternion.
	*/
	rotateTowards(q, step) {
		const angle = this.angleTo(q);
		if (angle === 0) return this;
		const t = Math.min(1, step / angle);
		this.slerp(q, t);
		return this;
	}
	/**
	* Sets this quaternion to the identity quaternion; that is, to the
	* quaternion that represents "no rotation".
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	identity() {
		return this.set(0, 0, 0, 1);
	}
	/**
	* Inverts this quaternion via {@link Quaternion#conjugate}. The
	* quaternion is assumed to have unit length.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	invert() {
		return this.conjugate();
	}
	/**
	* Returns the rotational conjugate of this quaternion. The conjugate of a
	* quaternion represents the same rotation in the opposite direction about
	* the rotational axis.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	conjugate() {
		this._x *= -1;
		this._y *= -1;
		this._z *= -1;
		this._onChangeCallback();
		return this;
	}
	/**
	* Calculates the dot product of this quaternion and the given one.
	*
	* @param {Quaternion} v - The quaternion to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this._x * v._x + this._y * v._y + this._z * v._z + this._w * v._w;
	}
	/**
	* Computes the squared Euclidean length (straight-line length) of this quaternion,
	* considered as a 4 dimensional vector. This can be useful if you are comparing the
	* lengths of two quaternions, as this is a slightly more efficient calculation than
	* {@link Quaternion#length}.
	*
	* @return {number} The squared Euclidean length.
	*/
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	/**
	* Computes the Euclidean length (straight-line length) of this quaternion,
	* considered as a 4 dimensional vector.
	*
	* @return {number} The Euclidean length.
	*/
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	/**
	* Normalizes this quaternion - that is, calculated the quaternion that performs
	* the same rotation as this one, but has a length equal to `1`.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	normalize() {
		let l = this.length();
		if (l === 0) {
			this._x = 0;
			this._y = 0;
			this._z = 0;
			this._w = 1;
		} else {
			l = 1 / l;
			this._x = this._x * l;
			this._y = this._y * l;
			this._z = this._z * l;
			this._w = this._w * l;
		}
		this._onChangeCallback();
		return this;
	}
	/**
	* Multiplies this quaternion by the given one.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	multiply(q) {
		return this.multiplyQuaternions(this, q);
	}
	/**
	* Pre-multiplies this quaternion by the given one.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	premultiply(q) {
		return this.multiplyQuaternions(q, this);
	}
	/**
	* Multiplies the given quaternions and stores the result in this instance.
	*
	* @param {Quaternion} a - The first quaternion.
	* @param {Quaternion} b - The second quaternion.
	* @return {Quaternion} A reference to this quaternion.
	*/
	multiplyQuaternions(a, b) {
		const qax = a._x, qay = a._y, qaz = a._z, qaw = a._w;
		const qbx = b._x, qby = b._y, qbz = b._z, qbw = b._w;
		this._x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
		this._y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
		this._z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
		this._w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
		this._onChangeCallback();
		return this;
	}
	/**
	* Performs a spherical linear interpolation between this quaternion and the target quaternion.
	*
	* @param {Quaternion} qb - The target quaternion.
	* @param {number} t - The interpolation factor. A value in the range `[0,1]` will interpolate. A value outside the range `[0,1]` will extrapolate.
	* @return {Quaternion} A reference to this quaternion.
	*/
	slerp(qb, t) {
		let x = qb._x, y = qb._y, z = qb._z, w = qb._w;
		let dot = this.dot(qb);
		if (dot < 0) {
			x = -x;
			y = -y;
			z = -z;
			w = -w;
			dot = -dot;
		}
		let s = 1 - t;
		if (dot < .9995) {
			const theta = Math.acos(dot);
			const sin = Math.sin(theta);
			s = Math.sin(s * theta) / sin;
			t = Math.sin(t * theta) / sin;
			this._x = this._x * s + x * t;
			this._y = this._y * s + y * t;
			this._z = this._z * s + z * t;
			this._w = this._w * s + w * t;
			this._onChangeCallback();
		} else {
			this._x = this._x * s + x * t;
			this._y = this._y * s + y * t;
			this._z = this._z * s + z * t;
			this._w = this._w * s + w * t;
			this.normalize();
		}
		return this;
	}
	/**
	* Performs a spherical linear interpolation between the given quaternions
	* and stores the result in this quaternion.
	*
	* @param {Quaternion} qa - The source quaternion.
	* @param {Quaternion} qb - The target quaternion.
	* @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
	* @return {Quaternion} A reference to this quaternion.
	*/
	slerpQuaternions(qa, qb, t) {
		return this.copy(qa).slerp(qb, t);
	}
	/**
	* Sets this quaternion to a uniformly random, normalized quaternion.
	*
	* @return {Quaternion} A reference to this quaternion.
	*/
	random() {
		const theta1 = 2 * Math.PI * Math.random();
		const theta2 = 2 * Math.PI * Math.random();
		const x0 = Math.random();
		const r1 = Math.sqrt(1 - x0);
		const r2 = Math.sqrt(x0);
		return this.set(r1 * Math.sin(theta1), r1 * Math.cos(theta1), r2 * Math.sin(theta2), r2 * Math.cos(theta2));
	}
	/**
	* Returns `true` if this quaternion is equal with the given one.
	*
	* @param {Quaternion} quaternion - The quaternion to test for equality.
	* @return {boolean} Whether this quaternion is equal with the given one.
	*/
	equals(quaternion) {
		return quaternion._x === this._x && quaternion._y === this._y && quaternion._z === this._z && quaternion._w === this._w;
	}
	/**
	* Sets this quaternion's components from the given array.
	*
	* @param {Array<number>} array - An array holding the quaternion component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Quaternion} A reference to this quaternion.
	*/
	fromArray(array, offset = 0) {
		this._x = array[offset];
		this._y = array[offset + 1];
		this._z = array[offset + 2];
		this._w = array[offset + 3];
		this._onChangeCallback();
		return this;
	}
	/**
	* Writes the components of this quaternion to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the quaternion components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The quaternion components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this._x;
		array[offset + 1] = this._y;
		array[offset + 2] = this._z;
		array[offset + 3] = this._w;
		return array;
	}
	/**
	* Sets the components of this quaternion from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
	* @param {number} index - The index into the attribute.
	* @return {Quaternion} A reference to this quaternion.
	*/
	fromBufferAttribute(attribute, index) {
		this._x = attribute.getX(index);
		this._y = attribute.getY(index);
		this._z = attribute.getZ(index);
		this._w = attribute.getW(index);
		this._onChangeCallback();
		return this;
	}
	/**
	* This methods defines the serialization result of this class. Returns the
	* numerical elements of this quaternion in an array of format `[x, y, z, w]`.
	*
	* @return {Array<number>} The serialized quaternion.
	*/
	toJSON() {
		return this.toArray();
	}
	_onChange(callback) {
		this._onChangeCallback = callback;
		return this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x;
		yield this._y;
		yield this._z;
		yield this._w;
	}
};
/**
* Class representing a 3D vector. A 3D vector is an ordered triplet of numbers
* (labeled x, y and z), which can be used to represent a number of things, such as:
*
* - A point in 3D space.
* - A direction and length in 3D space. In three.js the length will
* always be the Euclidean distance(straight-line distance) from `(0, 0, 0)` to `(x, y, z)`
* and the direction is also measured from `(0, 0, 0)` towards `(x, y, z)`.
* - Any arbitrary ordered triplet of numbers.
*
* There are other things a 3D vector can be used to represent, such as
* momentum vectors and so on, however these are the most
* common uses in three.js.
*
* Iterating through a vector instance will yield its components `(x, y, z)` in
* the corresponding order.
* ```js
* const a = new THREE.Vector3( 0, 1, 0 );
*
* //no arguments; will be initialised to (0, 0, 0)
* const b = new THREE.Vector3( );
*
* const d = a.distanceTo( b );
* ```
*/
var Vector3 = class Vector3 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		Vector3.prototype.isVector3 = true;
	}
	/**
	* Constructs a new 3D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	* @param {number} [z=0] - The z value of this vector.
	*/
	constructor(x = 0, y = 0, z = 0) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
		/**
		* The z value of this vector.
		*
		* @type {number}
		*/
		this.z = z;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @param {number} z - The value of the z component.
	* @return {Vector3} A reference to this vector.
	*/
	set(x, y, z) {
		if (z === void 0) z = this.z;
		this.x = x;
		this.y = y;
		this.z = z;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector3} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		this.z = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value.
	*
	* @param {number} x - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value.
	*
	* @param {number} y - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Sets the vector's z component to the given value.
	*
	* @param {number} z - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setZ(z) {
		this.z = z;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
	* @param {number} value - The value to set.
	* @return {Vector3} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			case 2:
				this.z = value;
				break;
			default: throw new Error("index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw new Error("index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector3} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector3} v - The vector to copy.
	* @return {Vector3} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		this.z = v.z;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector3} v - The vector to add.
	* @return {Vector3} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		this.z += v.z;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector3} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		this.z += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		this.z = a.z + b.z;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector3|Vector4} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector3} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		this.z += v.z * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector3} v - The vector to subtract.
	* @return {Vector3} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		this.z -= v.z;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector3} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		this.z -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		this.z = a.z - b.z;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector3} v - The vector to multiply.
	* @return {Vector3} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		this.z *= v.z;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector3} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		this.z *= scalar;
		return this;
	}
	/**
	* Multiplies the given vectors and stores the result in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	multiplyVectors(a, b) {
		this.x = a.x * b.x;
		this.y = a.y * b.y;
		this.z = a.z * b.z;
		return this;
	}
	/**
	* Applies the given Euler rotation to this vector.
	*
	* @param {Euler} euler - The Euler angles.
	* @return {Vector3} A reference to this vector.
	*/
	applyEuler(euler) {
		return this.applyQuaternion(_quaternion$5.setFromEuler(euler));
	}
	/**
	* Applies a rotation specified by an axis and an angle to this vector.
	*
	* @param {Vector3} axis - A normalized vector representing the rotation axis.
	* @param {number} angle - The angle in radians.
	* @return {Vector3} A reference to this vector.
	*/
	applyAxisAngle(axis, angle) {
		return this.applyQuaternion(_quaternion$5.setFromAxisAngle(axis, angle));
	}
	/**
	* Multiplies this vector with the given 3x3 matrix.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	applyMatrix3(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		this.x = e[0] * x + e[3] * y + e[6] * z;
		this.y = e[1] * x + e[4] * y + e[7] * z;
		this.z = e[2] * x + e[5] * y + e[8] * z;
		return this;
	}
	/**
	* Multiplies this vector by the given normal matrix and normalizes
	* the result.
	*
	* @param {Matrix3} m - The normal matrix.
	* @return {Vector3} A reference to this vector.
	*/
	applyNormalMatrix(m) {
		return this.applyMatrix3(m).normalize();
	}
	/**
	* Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
	* divides by perspective.
	*
	* @param {Matrix4} m - The matrix to apply.
	* @return {Vector3} A reference to this vector.
	*/
	applyMatrix4(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
		this.x = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
		this.y = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
		this.z = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
		return this;
	}
	/**
	* Applies the given Quaternion to this vector.
	*
	* @param {Quaternion} q - The Quaternion.
	* @return {Vector3} A reference to this vector.
	*/
	applyQuaternion(q) {
		const vx = this.x, vy = this.y, vz = this.z;
		const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
		const tx = 2 * (qy * vz - qz * vy);
		const ty = 2 * (qz * vx - qx * vz);
		const tz = 2 * (qx * vy - qy * vx);
		this.x = vx + qw * tx + qy * tz - qz * ty;
		this.y = vy + qw * ty + qz * tx - qx * tz;
		this.z = vz + qw * tz + qx * ty - qy * tx;
		return this;
	}
	/**
	* Projects this vector from world space into the camera's normalized
	* device coordinate (NDC) space.
	*
	* @param {Camera} camera - The camera.
	* @return {Vector3} A reference to this vector.
	*/
	project(camera) {
		return this.applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
	}
	/**
	* Unprojects this vector from the camera's normalized device coordinate (NDC)
	* space into world space.
	*
	* @param {Camera} camera - The camera.
	* @return {Vector3} A reference to this vector.
	*/
	unproject(camera) {
		return this.applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld);
	}
	/**
	* Transforms the direction of this vector by a matrix (the upper left 3 x 3
	* subset of the given 4x4 matrix and then normalizes the result.
	*
	* @param {Matrix4} m - The matrix.
	* @return {Vector3} A reference to this vector.
	*/
	transformDirection(m) {
		const x = this.x, y = this.y, z = this.z;
		const e = m.elements;
		this.x = e[0] * x + e[4] * y + e[8] * z;
		this.y = e[1] * x + e[5] * y + e[9] * z;
		this.z = e[2] * x + e[6] * y + e[10] * z;
		return this.normalize();
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector3} v - The vector to divide.
	* @return {Vector3} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		this.z /= v.z;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector3} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* If this vector's x, y or z value is greater than the given vector's x, y or z
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector3} v - The vector.
	* @return {Vector3} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		this.z = Math.min(this.z, v.z);
		return this;
	}
	/**
	* If this vector's x, y or z value is less than the given vector's x, y or z
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector3} v - The vector.
	* @return {Vector3} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		this.z = Math.max(this.z, v.z);
		return this;
	}
	/**
	* If this vector's x, y or z value is greater than the max vector's x, y or z
	* value, it is replaced by the corresponding value.
	* If this vector's x, y or z value is less than the min vector's x, y or z value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector3} min - The minimum x, y and z values.
	* @param {Vector3} max - The maximum x, y and z values in the desired range.
	* @return {Vector3} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp(this.x, min.x, max.x);
		this.y = clamp(this.y, min.y, max.y);
		this.z = clamp(this.z, min.z, max.z);
		return this;
	}
	/**
	* If this vector's x, y or z values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x, y or z values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector3} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp(this.x, minVal, maxVal);
		this.y = clamp(this.y, minVal, maxVal);
		this.z = clamp(this.z, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector3} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		this.z = Math.floor(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		this.z = Math.ceil(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector3} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		this.z = Math.round(this.z);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector3} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		this.z = Math.trunc(this.z);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
	*
	* @return {Vector3} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector3} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y + this.z * v.z;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector3} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector3} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector3} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector3} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		this.z += (v.z - this.z) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector3} v1 - The first vector.
	* @param {Vector3} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector3} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		this.z = v1.z + (v2.z - v1.z) * alpha;
		return this;
	}
	/**
	* Calculates the cross product of the given vector with this instance.
	*
	* @param {Vector3} v - The vector to compute the cross product with.
	* @return {Vector3} The result of the cross product.
	*/
	cross(v) {
		return this.crossVectors(this, v);
	}
	/**
	* Calculates the cross product of the given vectors and stores the result
	* in this instance.
	*
	* @param {Vector3} a - The first vector.
	* @param {Vector3} b - The second vector.
	* @return {Vector3} A reference to this vector.
	*/
	crossVectors(a, b) {
		const ax = a.x, ay = a.y, az = a.z;
		const bx = b.x, by = b.y, bz = b.z;
		this.x = ay * bz - az * by;
		this.y = az * bx - ax * bz;
		this.z = ax * by - ay * bx;
		return this;
	}
	/**
	* Projects this vector onto the given one.
	*
	* @param {Vector3} v - The vector to project to.
	* @return {Vector3} A reference to this vector.
	*/
	projectOnVector(v) {
		const denominator = v.lengthSq();
		if (denominator === 0) return this.set(0, 0, 0);
		const scalar = v.dot(this) / denominator;
		return this.copy(v).multiplyScalar(scalar);
	}
	/**
	* Projects this vector onto a plane by subtracting this
	* vector projected onto the plane's normal from this vector.
	*
	* @param {Vector3} planeNormal - The plane normal.
	* @return {Vector3} A reference to this vector.
	*/
	projectOnPlane(planeNormal) {
		_vector$c.copy(this).projectOnVector(planeNormal);
		return this.sub(_vector$c);
	}
	/**
	* Reflects this vector off a plane orthogonal to the given normal vector.
	*
	* @param {Vector3} normal - The (normalized) normal vector.
	* @return {Vector3} A reference to this vector.
	*/
	reflect(normal) {
		return this.sub(_vector$c.copy(normal).multiplyScalar(2 * this.dot(normal)));
	}
	/**
	* Returns the angle between the given vector and this instance in radians.
	*
	* @param {Vector3} v - The vector to compute the angle with.
	* @return {number} The angle in radians.
	*/
	angleTo(v) {
		const denominator = Math.sqrt(this.lengthSq() * v.lengthSq());
		if (denominator === 0) return Math.PI / 2;
		const theta = this.dot(v) / denominator;
		return Math.acos(clamp(theta, -1, 1));
	}
	/**
	* Computes the distance from the given vector to this instance.
	*
	* @param {Vector3} v - The vector to compute the distance to.
	* @return {number} The distance.
	*/
	distanceTo(v) {
		return Math.sqrt(this.distanceToSquared(v));
	}
	/**
	* Computes the squared distance from the given vector to this instance.
	* If you are just comparing the distance with another distance, you should compare
	* the distance squared instead as it is slightly more efficient to calculate.
	*
	* @param {Vector3} v - The vector to compute the squared distance to.
	* @return {number} The squared distance.
	*/
	distanceToSquared(v) {
		const dx = this.x - v.x, dy = this.y - v.y, dz = this.z - v.z;
		return dx * dx + dy * dy + dz * dz;
	}
	/**
	* Computes the Manhattan distance from the given vector to this instance.
	*
	* @param {Vector3} v - The vector to compute the Manhattan distance to.
	* @return {number} The Manhattan distance.
	*/
	manhattanDistanceTo(v) {
		return Math.abs(this.x - v.x) + Math.abs(this.y - v.y) + Math.abs(this.z - v.z);
	}
	/**
	* Sets the vector components from the given spherical coordinates.
	*
	* @param {Spherical} s - The spherical coordinates.
	* @return {Vector3} A reference to this vector.
	*/
	setFromSpherical(s) {
		return this.setFromSphericalCoords(s.radius, s.phi, s.theta);
	}
	/**
	* Sets the vector components from the given spherical coordinates.
	*
	* @param {number} radius - The radius.
	* @param {number} phi - The phi angle in radians.
	* @param {number} theta - The theta angle in radians.
	* @return {Vector3} A reference to this vector.
	*/
	setFromSphericalCoords(radius, phi, theta) {
		const sinPhiRadius = Math.sin(phi) * radius;
		this.x = sinPhiRadius * Math.sin(theta);
		this.y = Math.cos(phi) * radius;
		this.z = sinPhiRadius * Math.cos(theta);
		return this;
	}
	/**
	* Sets the vector components from the given cylindrical coordinates.
	*
	* @param {Cylindrical} c - The cylindrical coordinates.
	* @return {Vector3} A reference to this vector.
	*/
	setFromCylindrical(c) {
		return this.setFromCylindricalCoords(c.radius, c.theta, c.y);
	}
	/**
	* Sets the vector components from the given cylindrical coordinates.
	*
	* @param {number} radius - The radius.
	* @param {number} theta - The theta angle in radians.
	* @param {number} y - The y value.
	* @return {Vector3} A reference to this vector.
	*/
	setFromCylindricalCoords(radius, theta, y) {
		this.x = radius * Math.sin(theta);
		this.y = y;
		this.z = radius * Math.cos(theta);
		return this;
	}
	/**
	* Sets the vector components to the position elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixPosition(m) {
		const e = m.elements;
		this.x = e[12];
		this.y = e[13];
		this.z = e[14];
		return this;
	}
	/**
	* Sets the vector components to the scale elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixScale(m) {
		const sx = this.setFromMatrixColumn(m, 0).length();
		const sy = this.setFromMatrixColumn(m, 1).length();
		const sz = this.setFromMatrixColumn(m, 2).length();
		this.x = sx;
		this.y = sy;
		this.z = sz;
		return this;
	}
	/**
	* Sets the vector components from the specified matrix column.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @param {number} index - The column index.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrixColumn(m, index) {
		return this.fromArray(m.elements, index * 4);
	}
	/**
	* Sets the vector components from the specified matrix column.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @param {number} index - The column index.
	* @return {Vector3} A reference to this vector.
	*/
	setFromMatrix3Column(m, index) {
		return this.fromArray(m.elements, index * 3);
	}
	/**
	* Sets the vector components from the given Euler angles.
	*
	* @param {Euler} e - The Euler angles to set.
	* @return {Vector3} A reference to this vector.
	*/
	setFromEuler(e) {
		this.x = e._x;
		this.y = e._y;
		this.z = e._z;
		return this;
	}
	/**
	* Sets the vector components from the RGB components of the
	* given color.
	*
	* @param {Color} c - The color to set.
	* @return {Vector3} A reference to this vector.
	*/
	setFromColor(c) {
		this.x = c.r;
		this.y = c.g;
		this.z = c.b;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector3} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y && v.z === this.z;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
	* and z value to be `array[ offset + 2 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector3} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		this.z = array[offset + 2];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		array[offset + 2] = this.z;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector3} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		this.z = attribute.getZ(index);
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector3} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		this.z = Math.random();
		return this;
	}
	/**
	* Sets this vector to a uniformly random point on a unit sphere.
	*
	* @return {Vector3} A reference to this vector.
	*/
	randomDirection() {
		const theta = Math.random() * Math.PI * 2;
		const u = Math.random() * 2 - 1;
		const c = Math.sqrt(1 - u * u);
		this.x = c * Math.cos(theta);
		this.y = u;
		this.z = c * Math.sin(theta);
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
		yield this.z;
	}
};
var _vector$c = /*@__PURE__*/ new Vector3();
var _quaternion$5 = /*@__PURE__*/ new Quaternion();
/**
* Represents a 3x3 matrix.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix3#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix3#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix();
* m.set( 11, 12, 13,
*        21, 22, 23,
*        31, 32, 33 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21, 31,
*                12, 22, 32,
*                13, 23, 33 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix3 = class Matrix3 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		Matrix3.prototype.isMatrix3 = true;
	}
	/**
	* Constructs a new 3x3 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	*/
	constructor(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n13, n21, n22, n23, n31, n32, n33);
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @return {Matrix3} A reference to this matrix.
	*/
	set(n11, n12, n13, n21, n22, n23, n31, n32, n33) {
		const te = this.elements;
		te[0] = n11;
		te[1] = n21;
		te[2] = n31;
		te[3] = n12;
		te[4] = n22;
		te[5] = n32;
		te[6] = n13;
		te[7] = n23;
		te[8] = n33;
		return this;
	}
	/**
	* Sets this matrix to the 3x3 identity matrix.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 0, 1, 0, 0, 0, 1);
		return this;
	}
	/**
	* Copies the values of the given matrix to this instance.
	*
	* @param {Matrix3} m - The matrix to copy.
	* @return {Matrix3} A reference to this matrix.
	*/
	copy(m) {
		const te = this.elements;
		const me = m.elements;
		te[0] = me[0];
		te[1] = me[1];
		te[2] = me[2];
		te[3] = me[3];
		te[4] = me[4];
		te[5] = me[5];
		te[6] = me[6];
		te[7] = me[7];
		te[8] = me[8];
		return this;
	}
	/**
	* Extracts the basis of this matrix into the three axis vectors provided.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	extractBasis(xAxis, yAxis, zAxis) {
		xAxis.setFromMatrix3Column(this, 0);
		yAxis.setFromMatrix3Column(this, 1);
		zAxis.setFromMatrix3Column(this, 2);
		return this;
	}
	/**
	* Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	setFromMatrix4(m) {
		const me = m.elements;
		this.set(me[0], me[4], me[8], me[1], me[5], me[9], me[2], me[6], me[10]);
		return this;
	}
	/**
	* Post-multiplies this matrix by the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to multiply with.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiply(m) {
		return this.multiplyMatrices(this, m);
	}
	/**
	* Pre-multiplies this matrix by the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix to multiply with.
	* @return {Matrix3} A reference to this matrix.
	*/
	premultiply(m) {
		return this.multiplyMatrices(m, this);
	}
	/**
	* Multiples the given 3x3 matrices and stores the result
	* in this matrix.
	*
	* @param {Matrix3} a - The first matrix.
	* @param {Matrix3} b - The second matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiplyMatrices(a, b) {
		const ae = a.elements;
		const be = b.elements;
		const te = this.elements;
		const a11 = ae[0], a12 = ae[3], a13 = ae[6];
		const a21 = ae[1], a22 = ae[4], a23 = ae[7];
		const a31 = ae[2], a32 = ae[5], a33 = ae[8];
		const b11 = be[0], b12 = be[3], b13 = be[6];
		const b21 = be[1], b22 = be[4], b23 = be[7];
		const b31 = be[2], b32 = be[5], b33 = be[8];
		te[0] = a11 * b11 + a12 * b21 + a13 * b31;
		te[3] = a11 * b12 + a12 * b22 + a13 * b32;
		te[6] = a11 * b13 + a12 * b23 + a13 * b33;
		te[1] = a21 * b11 + a22 * b21 + a23 * b31;
		te[4] = a21 * b12 + a22 * b22 + a23 * b32;
		te[7] = a21 * b13 + a22 * b23 + a23 * b33;
		te[2] = a31 * b11 + a32 * b21 + a33 * b31;
		te[5] = a31 * b12 + a32 * b22 + a33 * b32;
		te[8] = a31 * b13 + a32 * b23 + a33 * b33;
		return this;
	}
	/**
	* Multiplies every component of the matrix by the given scalar.
	*
	* @param {number} s - The scalar.
	* @return {Matrix3} A reference to this matrix.
	*/
	multiplyScalar(s) {
		const te = this.elements;
		te[0] *= s;
		te[3] *= s;
		te[6] *= s;
		te[1] *= s;
		te[4] *= s;
		te[7] *= s;
		te[2] *= s;
		te[5] *= s;
		te[8] *= s;
		return this;
	}
	/**
	* Computes and returns the determinant of this matrix.
	*
	* @return {number} The determinant.
	*/
	determinant() {
		const te = this.elements;
		const a = te[0], b = te[1], c = te[2], d = te[3], e = te[4], f = te[5], g = te[6], h = te[7], i = te[8];
		return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
	}
	/**
	* Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
	* You can not invert with a determinant of zero. If you attempt this, the method produces
	* a zero matrix instead.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	invert() {
		const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8], t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13, det = n11 * t11 + n21 * t12 + n31 * t13;
		if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		const detInv = 1 / det;
		te[0] = t11 * detInv;
		te[1] = (n31 * n23 - n33 * n21) * detInv;
		te[2] = (n32 * n21 - n31 * n22) * detInv;
		te[3] = t12 * detInv;
		te[4] = (n33 * n11 - n31 * n13) * detInv;
		te[5] = (n31 * n12 - n32 * n11) * detInv;
		te[6] = t13 * detInv;
		te[7] = (n21 * n13 - n23 * n11) * detInv;
		te[8] = (n22 * n11 - n21 * n12) * detInv;
		return this;
	}
	/**
	* Transposes this matrix in place.
	*
	* @return {Matrix3} A reference to this matrix.
	*/
	transpose() {
		let tmp;
		const m = this.elements;
		tmp = m[1];
		m[1] = m[3];
		m[3] = tmp;
		tmp = m[2];
		m[2] = m[6];
		m[6] = tmp;
		tmp = m[5];
		m[5] = m[7];
		m[7] = tmp;
		return this;
	}
	/**
	* Computes the normal matrix which is the inverse transpose of the upper
	* left 3x3 portion of the given 4x4 matrix.
	*
	* @param {Matrix4} matrix4 - The 4x4 matrix.
	* @return {Matrix3} A reference to this matrix.
	*/
	getNormalMatrix(matrix4) {
		return this.setFromMatrix4(matrix4).invert().transpose();
	}
	/**
	* Transposes this matrix into the supplied array, and returns itself unchanged.
	*
	* @param {Array<number>} r - An array to store the transposed matrix elements.
	* @return {Matrix3} A reference to this matrix.
	*/
	transposeIntoArray(r) {
		const m = this.elements;
		r[0] = m[0];
		r[1] = m[3];
		r[2] = m[6];
		r[3] = m[1];
		r[4] = m[4];
		r[5] = m[7];
		r[6] = m[2];
		r[7] = m[5];
		r[8] = m[8];
		return this;
	}
	/**
	* Sets the UV transform matrix from offset, repeat, rotation, and center.
	*
	* @param {number} tx - Offset x.
	* @param {number} ty - Offset y.
	* @param {number} sx - Repeat x.
	* @param {number} sy - Repeat y.
	* @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
	* @param {number} cx - Center x of rotation.
	* @param {number} cy - Center y of rotation
	* @return {Matrix3} A reference to this matrix.
	*/
	setUvTransform(tx, ty, sx, sy, rotation, cx, cy) {
		const c = Math.cos(rotation);
		const s = Math.sin(rotation);
		this.set(sx * c, sx * s, -sx * (c * cx + s * cy) + cx + tx, -sy * s, sy * c, -sy * (-s * cx + c * cy) + cy + ty, 0, 0, 1);
		return this;
	}
	/**
	* Scales this matrix with the given scalar values.
	*
	* @param {number} sx - The amount to scale in the X axis.
	* @param {number} sy - The amount to scale in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	scale(sx, sy) {
		this.premultiply(_m3.makeScale(sx, sy));
		return this;
	}
	/**
	* Rotates this matrix by the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix3} A reference to this matrix.
	*/
	rotate(theta) {
		this.premultiply(_m3.makeRotation(-theta));
		return this;
	}
	/**
	* Translates this matrix by the given scalar values.
	*
	* @param {number} tx - The amount to translate in the X axis.
	* @param {number} ty - The amount to translate in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	translate(tx, ty) {
		this.premultiply(_m3.makeTranslation(tx, ty));
		return this;
	}
	/**
	* Sets this matrix as a 2D translation transform.
	*
	* @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
	* @param {number} y - The amount to translate in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeTranslation(x, y) {
		if (x.isVector2) this.set(1, 0, x.x, 0, 1, x.y, 0, 0, 1);
		else this.set(1, 0, x, 0, 1, y, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a 2D rotational transformation.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeRotation(theta) {
		const c = Math.cos(theta);
		const s = Math.sin(theta);
		this.set(c, -s, 0, s, c, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a 2D scale transform.
	*
	* @param {number} x - The amount to scale in the X axis.
	* @param {number} y - The amount to scale in the Y axis.
	* @return {Matrix3} A reference to this matrix.
	*/
	makeScale(x, y) {
		this.set(x, 0, 0, 0, y, 0, 0, 0, 1);
		return this;
	}
	/**
	* Returns `true` if this matrix is equal with the given one.
	*
	* @param {Matrix3} matrix - The matrix to test for equality.
	* @return {boolean} Whether this matrix is equal with the given one.
	*/
	equals(matrix) {
		const te = this.elements;
		const me = matrix.elements;
		for (let i = 0; i < 9; i++) if (te[i] !== me[i]) return false;
		return true;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix3} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 9; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Writes the elements of this matrix to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The matrix elements in column-major order.
	*/
	toArray(array = [], offset = 0) {
		const te = this.elements;
		array[offset] = te[0];
		array[offset + 1] = te[1];
		array[offset + 2] = te[2];
		array[offset + 3] = te[3];
		array[offset + 4] = te[4];
		array[offset + 5] = te[5];
		array[offset + 6] = te[6];
		array[offset + 7] = te[7];
		array[offset + 8] = te[8];
		return array;
	}
	/**
	* Returns a matrix with copied values from this instance.
	*
	* @return {Matrix3} A clone of this instance.
	*/
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
var _m3 = /*@__PURE__*/ new Matrix3();
var LINEAR_REC709_TO_XYZ = /*@__PURE__*/ new Matrix3().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322);
var XYZ_TO_LINEAR_REC709 = /*@__PURE__*/ new Matrix3().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function createColorManagement() {
	const ColorManagement = {
		enabled: true,
		workingColorSpace: LinearSRGBColorSpace,
		/**
		* Implementations of supported color spaces.
		*
		* Required:
		*	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
		*	- whitePoint: reference white [ x y ]
		*	- transfer: transfer function (pre-defined)
		*	- toXYZ: Matrix3 RGB to XYZ transform
		*	- fromXYZ: Matrix3 XYZ to RGB transform
		*	- luminanceCoefficients: RGB luminance coefficients
		*
		* Optional:
		*  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace, toneMappingMode: 'extended' | 'standard' }
		*  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
		*
		* Reference:
		* - https://www.russellcottrell.com/photo/matrixCalculator.htm
		*/
		spaces: {},
		convert: function(color, sourceColorSpace, targetColorSpace) {
			if (this.enabled === false || sourceColorSpace === targetColorSpace || !sourceColorSpace || !targetColorSpace) return color;
			if (this.spaces[sourceColorSpace].transfer === "srgb") {
				color.r = SRGBToLinear(color.r);
				color.g = SRGBToLinear(color.g);
				color.b = SRGBToLinear(color.b);
			}
			if (this.spaces[sourceColorSpace].primaries !== this.spaces[targetColorSpace].primaries) {
				color.applyMatrix3(this.spaces[sourceColorSpace].toXYZ);
				color.applyMatrix3(this.spaces[targetColorSpace].fromXYZ);
			}
			if (this.spaces[targetColorSpace].transfer === "srgb") {
				color.r = LinearToSRGB(color.r);
				color.g = LinearToSRGB(color.g);
				color.b = LinearToSRGB(color.b);
			}
			return color;
		},
		workingToColorSpace: function(color, targetColorSpace) {
			return this.convert(color, this.workingColorSpace, targetColorSpace);
		},
		colorSpaceToWorking: function(color, sourceColorSpace) {
			return this.convert(color, sourceColorSpace, this.workingColorSpace);
		},
		getPrimaries: function(colorSpace) {
			return this.spaces[colorSpace].primaries;
		},
		getTransfer: function(colorSpace) {
			if (colorSpace === "") return LinearTransfer;
			return this.spaces[colorSpace].transfer;
		},
		getToneMappingMode: function(colorSpace) {
			return this.spaces[colorSpace].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(target, colorSpace = this.workingColorSpace) {
			return target.fromArray(this.spaces[colorSpace].luminanceCoefficients);
		},
		define: function(colorSpaces) {
			Object.assign(this.spaces, colorSpaces);
		},
		_getMatrix: function(targetMatrix, sourceColorSpace, targetColorSpace) {
			return targetMatrix.copy(this.spaces[sourceColorSpace].toXYZ).multiply(this.spaces[targetColorSpace].fromXYZ);
		},
		_getDrawingBufferColorSpace: function(colorSpace) {
			return this.spaces[colorSpace].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(colorSpace = this.workingColorSpace) {
			return this.spaces[colorSpace].workingColorSpaceConfig.unpackColorSpace;
		},
		fromWorkingColorSpace: function(color, targetColorSpace) {
			warnOnce("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().");
			return ColorManagement.workingToColorSpace(color, targetColorSpace);
		},
		toWorkingColorSpace: function(color, sourceColorSpace) {
			warnOnce("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().");
			return ColorManagement.colorSpaceToWorking(color, sourceColorSpace);
		}
	};
	/******************************************************************************
	* sRGB definitions
	*/
	const REC709_PRIMARIES = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	];
	const REC709_LUMINANCE_COEFFICIENTS = [
		.2126,
		.7152,
		.0722
	];
	const D65 = [.3127, .329];
	ColorManagement.define({
		[LinearSRGBColorSpace]: {
			primaries: REC709_PRIMARIES,
			whitePoint: D65,
			transfer: LinearTransfer,
			toXYZ: LINEAR_REC709_TO_XYZ,
			fromXYZ: XYZ_TO_LINEAR_REC709,
			luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
			workingColorSpaceConfig: { unpackColorSpace: SRGBColorSpace },
			outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
		},
		[SRGBColorSpace]: {
			primaries: REC709_PRIMARIES,
			whitePoint: D65,
			transfer: SRGBTransfer,
			toXYZ: LINEAR_REC709_TO_XYZ,
			fromXYZ: XYZ_TO_LINEAR_REC709,
			luminanceCoefficients: REC709_LUMINANCE_COEFFICIENTS,
			outputColorSpaceConfig: { drawingBufferColorSpace: SRGBColorSpace }
		}
	});
	return ColorManagement;
}
var ColorManagement = /*@__PURE__*/ createColorManagement();
function SRGBToLinear(c) {
	return c < .04045 ? c * .0773993808 : Math.pow(c * .9478672986 + .0521327014, 2.4);
}
function LinearToSRGB(c) {
	return c < .0031308 ? c * 12.92 : 1.055 * Math.pow(c, .41666) - .055;
}
var _canvas;
/**
* A class containing utility functions for images.
*
* @hideconstructor
*/
var ImageUtils = class {
	/**
	* Returns a data URI containing a representation of the given image.
	*
	* @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
	* @param {string} [type='image/png'] - Indicates the image format.
	* @return {string} The data URI.
	*/
	static getDataURL(image, type = "image/png") {
		if (/^data:/i.test(image.src)) return image.src;
		if (typeof HTMLCanvasElement === "undefined") return image.src;
		let canvas;
		if (image instanceof HTMLCanvasElement) canvas = image;
		else {
			if (_canvas === void 0) _canvas = createElementNS("canvas");
			_canvas.width = image.width;
			_canvas.height = image.height;
			const context = _canvas.getContext("2d");
			if (image instanceof ImageData) context.putImageData(image, 0, 0);
			else context.drawImage(image, 0, 0, image.width, image.height);
			canvas = _canvas;
		}
		return canvas.toDataURL(type);
	}
	/**
	* Converts the given sRGB image data to linear color space.
	*
	* @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
	* @return {HTMLCanvasElement|Object} The converted image.
	*/
	static sRGBToLinear(image) {
		if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) {
			const canvas = createElementNS("canvas");
			canvas.width = image.width;
			canvas.height = image.height;
			const context = canvas.getContext("2d");
			context.drawImage(image, 0, 0, image.width, image.height);
			const imageData = context.getImageData(0, 0, image.width, image.height);
			const data = imageData.data;
			for (let i = 0; i < data.length; i++) data[i] = SRGBToLinear(data[i] / 255) * 255;
			context.putImageData(imageData, 0, 0);
			return canvas;
		} else if (image.data) {
			const data = image.data.slice(0);
			for (let i = 0; i < data.length; i++) if (data instanceof Uint8Array || data instanceof Uint8ClampedArray) data[i] = Math.floor(SRGBToLinear(data[i] / 255) * 255);
			else data[i] = SRGBToLinear(data[i]);
			return {
				data,
				width: image.width,
				height: image.height
			};
		} else {
			warn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.");
			return image;
		}
	}
};
var _sourceId = 0;
/**
* Represents the data source of a texture.
*
* The main purpose of this class is to decouple the data definition from the texture
* definition so the same data can be used with multiple texture instances.
*/
var Source = class {
	/**
	* Constructs a new video texture.
	*
	* @param {any} [data=null] - The data definition of a texture.
	*/
	constructor(data = null) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isSource = true;
		/**
		* The ID of the source.
		*
		* @name Source#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _sourceId++ });
		/**
		* The UUID of the source.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The data definition of a texture.
		*
		* @type {any}
		*/
		this.data = data;
		/**
		* This property is only relevant when {@link Source#needsUpdate} is set to `true` and
		* provides more control on how texture data should be processed. When `dataReady` is set
		* to `false`, the engine performs the memory allocation (if necessary) but does not transfer
		* the data into the GPU memory.
		*
		* @type {boolean}
		* @default true
		*/
		this.dataReady = true;
		/**
		* This starts at `0` and counts how many times {@link Source#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
	}
	/**
	* Returns the dimensions of the source into the given target vector.
	*
	* @param {(Vector2|Vector3)} target - The target object the result is written into.
	* @return {(Vector2|Vector3)} The dimensions of the source.
	*/
	getSize(target) {
		const data = this.data;
		if (typeof HTMLVideoElement !== "undefined" && data instanceof HTMLVideoElement) target.set(data.videoWidth, data.videoHeight, 0);
		else if (typeof VideoFrame !== "undefined" && data instanceof VideoFrame) target.set(data.displayWidth, data.displayHeight, 0);
		else if (data !== null) target.set(data.width, data.height, data.depth || 0);
		else target.set(0, 0, 0);
		return target;
	}
	/**
	* When the property is set to `true`, the engine allocates the memory
	* for the texture (if necessary) and triggers the actual texture upload
	* to the GPU next time the source is used.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) this.version++;
	}
	/**
	* Serializes the source into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized source.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (!isRootObject && meta.images[this.uuid] !== void 0) return meta.images[this.uuid];
		const output = {
			uuid: this.uuid,
			url: ""
		};
		const data = this.data;
		if (data !== null) {
			let url;
			if (Array.isArray(data)) {
				url = [];
				for (let i = 0, l = data.length; i < l; i++) if (data[i].isDataTexture) url.push(serializeImage(data[i].image));
				else url.push(serializeImage(data[i]));
			} else url = serializeImage(data);
			output.url = url;
		}
		if (!isRootObject) meta.images[this.uuid] = output;
		return output;
	}
};
function serializeImage(image) {
	if (typeof HTMLImageElement !== "undefined" && image instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && image instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && image instanceof ImageBitmap) return ImageUtils.getDataURL(image);
	else if (image.data) return {
		data: Array.from(image.data),
		width: image.width,
		height: image.height,
		type: image.data.constructor.name
	};
	else {
		warn("Texture: Unable to serialize Texture.");
		return {};
	}
}
var _textureId = 0;
var _tempVec3 = /*@__PURE__*/ new Vector3();
/**
* Base class for all textures.
*
* Note: After the initial use of a texture, its dimensions, format, and type
* cannot be changed. Instead, call {@link Texture#dispose} on the texture and instantiate a new one.
*
* @augments EventDispatcher
*/
var Texture = class Texture extends EventDispatcher {
	/**
	* Constructs a new texture.
	*
	* @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
	* @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
	* @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
	* @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
	* @param {number} [magFilter=LinearFilter] - The mag filter value.
	* @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
	* @param {number} [format=RGBAFormat] - The texture format.
	* @param {number} [type=UnsignedByteType] - The texture type.
	* @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
	* @param {string} [colorSpace=NoColorSpace] - The color space.
	*/
	constructor(image = Texture.DEFAULT_IMAGE, mapping = Texture.DEFAULT_MAPPING, wrapS = ClampToEdgeWrapping, wrapT = ClampToEdgeWrapping, magFilter = LinearFilter, minFilter = LinearMipmapLinearFilter, format = RGBAFormat, type = UnsignedByteType, anisotropy = Texture.DEFAULT_ANISOTROPY, colorSpace = "") {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isTexture = true;
		/**
		* The ID of the texture.
		*
		* @name Texture#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _textureId++ });
		/**
		* The UUID of the texture.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the texture.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The data definition of a texture. A reference to the data source can be
		* shared across textures. This is often useful in context of spritesheets
		* where multiple textures render the same data but with different texture
		* transformations.
		*
		* @type {Source}
		*/
		this.source = new Source(image);
		/**
		* An array holding user-defined mipmaps.
		*
		* @type {Array<Object>}
		*/
		this.mipmaps = [];
		/**
		* How the texture is applied to the object. The value `UVMapping`
		* is the default, where texture or uv coordinates are used to apply the map.
		*
		* @type {(UVMapping|CubeReflectionMapping|CubeRefractionMapping|EquirectangularReflectionMapping|EquirectangularRefractionMapping|CubeUVReflectionMapping)}
		* @default UVMapping
		*/
		this.mapping = mapping;
		/**
		* Lets you select the uv attribute to map the texture to. `0` for `uv`,
		* `1` for `uv1`, `2` for `uv2` and `3` for `uv3`.
		*
		* @type {number}
		* @default 0
		*/
		this.channel = 0;
		/**
		* This defines how the texture is wrapped horizontally and corresponds to
		* *U* in UV mapping.
		*
		* @type {(RepeatWrapping|ClampToEdgeWrapping|MirroredRepeatWrapping)}
		* @default ClampToEdgeWrapping
		*/
		this.wrapS = wrapS;
		/**
		* This defines how the texture is wrapped horizontally and corresponds to
		* *V* in UV mapping.
		*
		* @type {(RepeatWrapping|ClampToEdgeWrapping|MirroredRepeatWrapping)}
		* @default ClampToEdgeWrapping
		*/
		this.wrapT = wrapT;
		/**
		* How the texture is sampled when a texel covers more than one pixel.
		*
		* @type {(NearestFilter|NearestMipmapNearestFilter|NearestMipmapLinearFilter|LinearFilter|LinearMipmapNearestFilter|LinearMipmapLinearFilter)}
		* @default LinearFilter
		*/
		this.magFilter = magFilter;
		/**
		* How the texture is sampled when a texel covers less than one pixel.
		*
		* @type {(NearestFilter|NearestMipmapNearestFilter|NearestMipmapLinearFilter|LinearFilter|LinearMipmapNearestFilter|LinearMipmapLinearFilter)}
		* @default LinearMipmapLinearFilter
		*/
		this.minFilter = minFilter;
		/**
		* The number of samples taken along the axis through the pixel that has the
		* highest density of texels. By default, this value is `1`. A higher value
		* gives a less blurry result than a basic mipmap, at the cost of more
		* texture samples being used.
		*
		* @type {number}
		* @default Texture.DEFAULT_ANISOTROPY
		*/
		this.anisotropy = anisotropy;
		/**
		* The format of the texture.
		*
		* @type {number}
		* @default RGBAFormat
		*/
		this.format = format;
		/**
		* The default internal format is derived from {@link Texture#format} and {@link Texture#type} and
		* defines how the texture data is going to be stored on the GPU.
		*
		* This property allows to overwrite the default format.
		*
		* @type {?string}
		* @default null
		*/
		this.internalFormat = null;
		/**
		* The data type of the texture.
		*
		* @type {number}
		* @default UnsignedByteType
		*/
		this.type = type;
		/**
		* How much a single repetition of the texture is offset from the beginning,
		* in each direction U and V. Typical range is `0.0` to `1.0`.
		*
		* @type {Vector2}
		* @default (0,0)
		*/
		this.offset = new Vector2(0, 0);
		/**
		* How many times the texture is repeated across the surface, in each
		* direction U and V. If repeat is set greater than `1` in either direction,
		* the corresponding wrap parameter should also be set to `RepeatWrapping`
		* or `MirroredRepeatWrapping` to achieve the desired tiling effect.
		*
		* @type {Vector2}
		* @default (1,1)
		*/
		this.repeat = new Vector2(1, 1);
		/**
		* The point around which rotation occurs. A value of `(0.5, 0.5)` corresponds
		* to the center of the texture. Default is `(0, 0)`, the lower left.
		*
		* @type {Vector2}
		* @default (0,0)
		*/
		this.center = new Vector2(0, 0);
		/**
		* How much the texture is rotated around the center point, in radians.
		* Positive values are counter-clockwise.
		*
		* @type {number}
		* @default 0
		*/
		this.rotation = 0;
		/**
		* Whether to update the texture's uv-transformation {@link Texture#matrix}
		* from the properties {@link Texture#offset}, {@link Texture#repeat},
		* {@link Texture#rotation}, and {@link Texture#center}.
		*
		* Set this to `false` if you are specifying the uv-transform matrix directly.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixAutoUpdate = true;
		/**
		* The uv-transformation matrix of the texture.
		*
		* @type {Matrix3}
		*/
		this.matrix = new Matrix3();
		/**
		* Whether to generate mipmaps (if possible) for a texture.
		*
		* Set this to `false` if you are creating mipmaps manually.
		*
		* @type {boolean}
		* @default true
		*/
		this.generateMipmaps = true;
		/**
		* If set to `true`, the alpha channel, if present, is multiplied into the
		* color channels when the texture is uploaded to the GPU.
		*
		* Note that this property has no effect when using `ImageBitmap`. You need to
		* configure premultiply alpha on bitmap creation instead.
		*
		* @type {boolean}
		* @default false
		*/
		this.premultiplyAlpha = false;
		/**
		* If set to `true`, the texture is flipped along the vertical axis when
		* uploaded to the GPU.
		*
		* Note that this property has no effect when using `ImageBitmap`. You need to
		* configure the flip on bitmap creation instead.
		*
		* @type {boolean}
		* @default true
		*/
		this.flipY = true;
		/**
		* Specifies the alignment requirements for the start of each pixel row in memory.
		* The allowable values are `1` (byte-alignment), `2` (rows aligned to even-numbered bytes),
		* `4` (word-alignment), and `8` (rows start on double-word boundaries).
		*
		* @type {number}
		* @default 4
		*/
		this.unpackAlignment = 4;
		/**
		* Textures containing color data should be annotated with `SRGBColorSpace` or `LinearSRGBColorSpace`.
		*
		* @type {string}
		* @default NoColorSpace
		*/
		this.colorSpace = colorSpace;
		/**
		* An object that can be used to store custom data about the texture. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* This can be used to only update a subregion or specific rows of the texture (for example, just the
		* first 3 rows). Use the `addUpdateRange()` function to add ranges to this array.
		*
		* @type {Array<Object>}
		*/
		this.updateRanges = [];
		/**
		* This starts at `0` and counts how many times {@link Texture#needsUpdate} is set to `true`.
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.version = 0;
		/**
		* A callback function, called when the texture is updated (e.g., when
		* {@link Texture#needsUpdate} has been set to true and then the texture is used).
		*
		* @type {?Function}
		* @default null
		*/
		this.onUpdate = null;
		/**
		* An optional back reference to the textures render target.
		*
		* @type {?(RenderTarget|WebGLRenderTarget)}
		* @default null
		*/
		this.renderTarget = null;
		/**
		* Indicates whether a texture belongs to a render target or not.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isRenderTargetTexture = false;
		/**
		* Indicates if a texture should be handled like a texture array.
		*
		* @type {boolean}
		* @readonly
		* @default false
		*/
		this.isArrayTexture = image && image.depth && image.depth > 1 ? true : false;
		/**
		* Indicates whether this texture should be processed by `PMREMGenerator` or not
		* (only relevant for render target textures).
		*
		* @type {number}
		* @readonly
		* @default 0
		*/
		this.pmremVersion = 0;
		/**
		* Whether the texture should use one of the 16 bit integer formats which are normalized
		* to [0, 1] or [-1, 1] (depending on signed/unsigned) when sampled.
		*
		* @type {boolean}
		* @default false
		*/
		this.normalized = false;
	}
	/**
	* The width of the texture in pixels.
	*/
	get width() {
		return this.source.getSize(_tempVec3).x;
	}
	/**
	* The height of the texture in pixels.
	*/
	get height() {
		return this.source.getSize(_tempVec3).y;
	}
	/**
	* The depth of the texture in pixels.
	*/
	get depth() {
		return this.source.getSize(_tempVec3).z;
	}
	/**
	* The image object holding the texture data.
	*
	* @type {?Object}
	*/
	get image() {
		return this.source.data;
	}
	set image(value) {
		this.source.data = value;
	}
	/**
	* Updates the texture transformation matrix from the properties {@link Texture#offset},
	* {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
	*/
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	/**
	* Adds a range of data in the data texture to be updated on the GPU.
	*
	* @param {number} start - Position at which to start update.
	* @param {number} count - The number of components to update.
	*/
	addUpdateRange(start, count) {
		this.updateRanges.push({
			start,
			count
		});
	}
	/**
	* Clears the update ranges.
	*/
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	/**
	* Returns a new texture with copied values from this instance.
	*
	* @return {Texture} A clone of this instance.
	*/
	clone() {
		return new this.constructor().copy(this);
	}
	/**
	* Copies the values of the given texture to this instance.
	*
	* @param {Texture} source - The texture to copy.
	* @return {Texture} A reference to this instance.
	*/
	copy(source) {
		this.name = source.name;
		this.source = source.source;
		this.mipmaps = source.mipmaps.slice(0);
		this.mapping = source.mapping;
		this.channel = source.channel;
		this.wrapS = source.wrapS;
		this.wrapT = source.wrapT;
		this.magFilter = source.magFilter;
		this.minFilter = source.minFilter;
		this.anisotropy = source.anisotropy;
		this.format = source.format;
		this.internalFormat = source.internalFormat;
		this.type = source.type;
		this.normalized = source.normalized;
		this.offset.copy(source.offset);
		this.repeat.copy(source.repeat);
		this.center.copy(source.center);
		this.rotation = source.rotation;
		this.matrixAutoUpdate = source.matrixAutoUpdate;
		this.matrix.copy(source.matrix);
		this.generateMipmaps = source.generateMipmaps;
		this.premultiplyAlpha = source.premultiplyAlpha;
		this.flipY = source.flipY;
		this.unpackAlignment = source.unpackAlignment;
		this.colorSpace = source.colorSpace;
		this.renderTarget = source.renderTarget;
		this.isRenderTargetTexture = source.isRenderTargetTexture;
		this.isArrayTexture = source.isArrayTexture;
		this.userData = JSON.parse(JSON.stringify(source.userData));
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets this texture's properties based on `values`.
	* @param {Object} values - A container with texture parameters.
	*/
	setValues(values) {
		for (const key in values) {
			const newValue = values[key];
			if (newValue === void 0) {
				warn(`Texture.setValues(): parameter '${key}' has value of undefined.`);
				continue;
			}
			const currentValue = this[key];
			if (currentValue === void 0) {
				warn(`Texture.setValues(): property '${key}' does not exist.`);
				continue;
			}
			if (currentValue && newValue && currentValue.isVector2 && newValue.isVector2) currentValue.copy(newValue);
			else if (currentValue && newValue && currentValue.isVector3 && newValue.isVector3) currentValue.copy(newValue);
			else if (currentValue && newValue && currentValue.isMatrix3 && newValue.isMatrix3) currentValue.copy(newValue);
			else this[key] = newValue;
		}
	}
	/**
	* Serializes the texture into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized texture.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		if (!isRootObject && meta.textures[this.uuid] !== void 0) return meta.textures[this.uuid];
		const output = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(meta).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			normalized: this.normalized,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		if (Object.keys(this.userData).length > 0) output.userData = this.userData;
		if (!isRootObject) meta.textures[this.uuid] = output;
		return output;
	}
	/**
	* Frees the GPU-related resources allocated by this instance. Call this
	* method whenever this instance is no longer used in your app.
	*
	* @fires Texture#dispose
	*/
	dispose() {
		/**
		* Fires when the texture has been disposed of.
		*
		* @event Texture#dispose
		* @type {Object}
		*/
		this.dispatchEvent({ type: "dispose" });
	}
	/**
	* Transforms the given uv vector with the textures uv transformation matrix.
	*
	* @param {Vector2} uv - The uv vector.
	* @return {Vector2} The transformed uv vector.
	*/
	transformUv(uv) {
		if (this.mapping !== 300) return uv;
		uv.applyMatrix3(this.matrix);
		if (uv.x < 0 || uv.x > 1) switch (this.wrapS) {
			case RepeatWrapping:
				uv.x = uv.x - Math.floor(uv.x);
				break;
			case ClampToEdgeWrapping:
				uv.x = uv.x < 0 ? 0 : 1;
				break;
			case MirroredRepeatWrapping: if (Math.abs(Math.floor(uv.x) % 2) === 1) uv.x = Math.ceil(uv.x) - uv.x;
			else uv.x = uv.x - Math.floor(uv.x);
		}
		if (uv.y < 0 || uv.y > 1) switch (this.wrapT) {
			case RepeatWrapping:
				uv.y = uv.y - Math.floor(uv.y);
				break;
			case ClampToEdgeWrapping:
				uv.y = uv.y < 0 ? 0 : 1;
				break;
			case MirroredRepeatWrapping: if (Math.abs(Math.floor(uv.y) % 2) === 1) uv.y = Math.ceil(uv.y) - uv.y;
			else uv.y = uv.y - Math.floor(uv.y);
		}
		if (this.flipY) uv.y = 1 - uv.y;
		return uv;
	}
	/**
	* Setting this property to `true` indicates the engine the texture
	* must be updated in the next render. This triggers a texture upload
	* to the GPU and ensures correct texture parameter configuration.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsUpdate(value) {
		if (value === true) {
			this.version++;
			this.source.needsUpdate = true;
		}
	}
	/**
	* Setting this property to `true` indicates the engine the PMREM
	* must be regenerated.
	*
	* @type {boolean}
	* @default false
	* @param {boolean} value
	*/
	set needsPMREMUpdate(value) {
		if (value === true) this.pmremVersion++;
	}
};
/**
* The default image for all textures.
*
* @static
* @type {?Image}
* @default null
*/
Texture.DEFAULT_IMAGE = null;
/**
* The default mapping for all textures.
*
* @static
* @type {number}
* @default UVMapping
*/
Texture.DEFAULT_MAPPING = 300;
/**
* The default anisotropy value for all textures.
*
* @static
* @type {number}
* @default 1
*/
Texture.DEFAULT_ANISOTROPY = 1;
(class Vector4 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		Vector4.prototype.isVector4 = true;
	}
	/**
	* Constructs a new 4D vector.
	*
	* @param {number} [x=0] - The x value of this vector.
	* @param {number} [y=0] - The y value of this vector.
	* @param {number} [z=0] - The z value of this vector.
	* @param {number} [w=1] - The w value of this vector.
	*/
	constructor(x = 0, y = 0, z = 0, w = 1) {
		/**
		* The x value of this vector.
		*
		* @type {number}
		*/
		this.x = x;
		/**
		* The y value of this vector.
		*
		* @type {number}
		*/
		this.y = y;
		/**
		* The z value of this vector.
		*
		* @type {number}
		*/
		this.z = z;
		/**
		* The w value of this vector.
		*
		* @type {number}
		*/
		this.w = w;
	}
	/**
	* Alias for {@link Vector4#z}.
	*
	* @type {number}
	*/
	get width() {
		return this.z;
	}
	set width(value) {
		this.z = value;
	}
	/**
	* Alias for {@link Vector4#w}.
	*
	* @type {number}
	*/
	get height() {
		return this.w;
	}
	set height(value) {
		this.w = value;
	}
	/**
	* Sets the vector components.
	*
	* @param {number} x - The value of the x component.
	* @param {number} y - The value of the y component.
	* @param {number} z - The value of the z component.
	* @param {number} w - The value of the w component.
	* @return {Vector4} A reference to this vector.
	*/
	set(x, y, z, w) {
		this.x = x;
		this.y = y;
		this.z = z;
		this.w = w;
		return this;
	}
	/**
	* Sets the vector components to the same value.
	*
	* @param {number} scalar - The value to set for all vector components.
	* @return {Vector4} A reference to this vector.
	*/
	setScalar(scalar) {
		this.x = scalar;
		this.y = scalar;
		this.z = scalar;
		this.w = scalar;
		return this;
	}
	/**
	* Sets the vector's x component to the given value
	*
	* @param {number} x - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setX(x) {
		this.x = x;
		return this;
	}
	/**
	* Sets the vector's y component to the given value
	*
	* @param {number} y - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setY(y) {
		this.y = y;
		return this;
	}
	/**
	* Sets the vector's z component to the given value
	*
	* @param {number} z - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setZ(z) {
		this.z = z;
		return this;
	}
	/**
	* Sets the vector's w component to the given value
	*
	* @param {number} w - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setW(w) {
		this.w = w;
		return this;
	}
	/**
	* Allows to set a vector component with an index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y,
	* `2` equals to z, `3` equals to w.
	* @param {number} value - The value to set.
	* @return {Vector4} A reference to this vector.
	*/
	setComponent(index, value) {
		switch (index) {
			case 0:
				this.x = value;
				break;
			case 1:
				this.y = value;
				break;
			case 2:
				this.z = value;
				break;
			case 3:
				this.w = value;
				break;
			default: throw new Error("index is out of range: " + index);
		}
		return this;
	}
	/**
	* Returns the value of the vector component which matches the given index.
	*
	* @param {number} index - The component index. `0` equals to x, `1` equals to y,
	* `2` equals to z, `3` equals to w.
	* @return {number} A vector component value.
	*/
	getComponent(index) {
		switch (index) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw new Error("index is out of range: " + index);
		}
	}
	/**
	* Returns a new vector with copied values from this instance.
	*
	* @return {Vector4} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	/**
	* Copies the values of the given vector to this instance.
	*
	* @param {Vector3|Vector4} v - The vector to copy.
	* @return {Vector4} A reference to this vector.
	*/
	copy(v) {
		this.x = v.x;
		this.y = v.y;
		this.z = v.z;
		this.w = v.w !== void 0 ? v.w : 1;
		return this;
	}
	/**
	* Adds the given vector to this instance.
	*
	* @param {Vector4} v - The vector to add.
	* @return {Vector4} A reference to this vector.
	*/
	add(v) {
		this.x += v.x;
		this.y += v.y;
		this.z += v.z;
		this.w += v.w;
		return this;
	}
	/**
	* Adds the given scalar value to all components of this instance.
	*
	* @param {number} s - The scalar to add.
	* @return {Vector4} A reference to this vector.
	*/
	addScalar(s) {
		this.x += s;
		this.y += s;
		this.z += s;
		this.w += s;
		return this;
	}
	/**
	* Adds the given vectors and stores the result in this instance.
	*
	* @param {Vector4} a - The first vector.
	* @param {Vector4} b - The second vector.
	* @return {Vector4} A reference to this vector.
	*/
	addVectors(a, b) {
		this.x = a.x + b.x;
		this.y = a.y + b.y;
		this.z = a.z + b.z;
		this.w = a.w + b.w;
		return this;
	}
	/**
	* Adds the given vector scaled by the given factor to this instance.
	*
	* @param {Vector4} v - The vector.
	* @param {number} s - The factor that scales `v`.
	* @return {Vector4} A reference to this vector.
	*/
	addScaledVector(v, s) {
		this.x += v.x * s;
		this.y += v.y * s;
		this.z += v.z * s;
		this.w += v.w * s;
		return this;
	}
	/**
	* Subtracts the given vector from this instance.
	*
	* @param {Vector4} v - The vector to subtract.
	* @return {Vector4} A reference to this vector.
	*/
	sub(v) {
		this.x -= v.x;
		this.y -= v.y;
		this.z -= v.z;
		this.w -= v.w;
		return this;
	}
	/**
	* Subtracts the given scalar value from all components of this instance.
	*
	* @param {number} s - The scalar to subtract.
	* @return {Vector4} A reference to this vector.
	*/
	subScalar(s) {
		this.x -= s;
		this.y -= s;
		this.z -= s;
		this.w -= s;
		return this;
	}
	/**
	* Subtracts the given vectors and stores the result in this instance.
	*
	* @param {Vector4} a - The first vector.
	* @param {Vector4} b - The second vector.
	* @return {Vector4} A reference to this vector.
	*/
	subVectors(a, b) {
		this.x = a.x - b.x;
		this.y = a.y - b.y;
		this.z = a.z - b.z;
		this.w = a.w - b.w;
		return this;
	}
	/**
	* Multiplies the given vector with this instance.
	*
	* @param {Vector4} v - The vector to multiply.
	* @return {Vector4} A reference to this vector.
	*/
	multiply(v) {
		this.x *= v.x;
		this.y *= v.y;
		this.z *= v.z;
		this.w *= v.w;
		return this;
	}
	/**
	* Multiplies the given scalar value with all components of this instance.
	*
	* @param {number} scalar - The scalar to multiply.
	* @return {Vector4} A reference to this vector.
	*/
	multiplyScalar(scalar) {
		this.x *= scalar;
		this.y *= scalar;
		this.z *= scalar;
		this.w *= scalar;
		return this;
	}
	/**
	* Multiplies this vector with the given 4x4 matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector4} A reference to this vector.
	*/
	applyMatrix4(m) {
		const x = this.x, y = this.y, z = this.z, w = this.w;
		const e = m.elements;
		this.x = e[0] * x + e[4] * y + e[8] * z + e[12] * w;
		this.y = e[1] * x + e[5] * y + e[9] * z + e[13] * w;
		this.z = e[2] * x + e[6] * y + e[10] * z + e[14] * w;
		this.w = e[3] * x + e[7] * y + e[11] * z + e[15] * w;
		return this;
	}
	/**
	* Divides this instance by the given vector.
	*
	* @param {Vector4} v - The vector to divide.
	* @return {Vector4} A reference to this vector.
	*/
	divide(v) {
		this.x /= v.x;
		this.y /= v.y;
		this.z /= v.z;
		this.w /= v.w;
		return this;
	}
	/**
	* Divides this vector by the given scalar.
	*
	* @param {number} scalar - The scalar to divide.
	* @return {Vector4} A reference to this vector.
	*/
	divideScalar(scalar) {
		return this.multiplyScalar(1 / scalar);
	}
	/**
	* Sets the x, y and z components of this
	* vector to the quaternion's axis and w to the angle.
	*
	* @param {Quaternion} q - The Quaternion to set.
	* @return {Vector4} A reference to this vector.
	*/
	setAxisAngleFromQuaternion(q) {
		this.w = 2 * Math.acos(q.w);
		const s = Math.sqrt(1 - q.w * q.w);
		if (s < 1e-4) {
			this.x = 1;
			this.y = 0;
			this.z = 0;
		} else {
			this.x = q.x / s;
			this.y = q.y / s;
			this.z = q.z / s;
		}
		return this;
	}
	/**
	* Sets the x, y and z components of this
	* vector to the axis of rotation and w to the angle.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
	* @return {Vector4} A reference to this vector.
	*/
	setAxisAngleFromRotationMatrix(m) {
		let angle, x, y, z;
		const epsilon = .01, epsilon2 = .1, te = m.elements, m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10];
		if (Math.abs(m12 - m21) < epsilon && Math.abs(m13 - m31) < epsilon && Math.abs(m23 - m32) < epsilon) {
			if (Math.abs(m12 + m21) < epsilon2 && Math.abs(m13 + m31) < epsilon2 && Math.abs(m23 + m32) < epsilon2 && Math.abs(m11 + m22 + m33 - 3) < epsilon2) {
				this.set(1, 0, 0, 0);
				return this;
			}
			angle = Math.PI;
			const xx = (m11 + 1) / 2;
			const yy = (m22 + 1) / 2;
			const zz = (m33 + 1) / 2;
			const xy = (m12 + m21) / 4;
			const xz = (m13 + m31) / 4;
			const yz = (m23 + m32) / 4;
			if (xx > yy && xx > zz) {
				if (xx < epsilon) {
					x = 0;
					y = .707106781;
					z = .707106781;
				} else {
					x = Math.sqrt(xx);
					y = xy / x;
					z = xz / x;
				}
			} else if (yy > zz) {
				if (yy < epsilon) {
					x = .707106781;
					y = 0;
					z = .707106781;
				} else {
					y = Math.sqrt(yy);
					x = xy / y;
					z = yz / y;
				}
			} else if (zz < epsilon) {
				x = .707106781;
				y = .707106781;
				z = 0;
			} else {
				z = Math.sqrt(zz);
				x = xz / z;
				y = yz / z;
			}
			this.set(x, y, z, angle);
			return this;
		}
		let s = Math.sqrt((m32 - m23) * (m32 - m23) + (m13 - m31) * (m13 - m31) + (m21 - m12) * (m21 - m12));
		if (Math.abs(s) < .001) s = 1;
		this.x = (m32 - m23) / s;
		this.y = (m13 - m31) / s;
		this.z = (m21 - m12) / s;
		this.w = Math.acos((m11 + m22 + m33 - 1) / 2);
		return this;
	}
	/**
	* Sets the vector components to the position elements of the
	* given transformation matrix.
	*
	* @param {Matrix4} m - The 4x4 matrix.
	* @return {Vector4} A reference to this vector.
	*/
	setFromMatrixPosition(m) {
		const e = m.elements;
		this.x = e[12];
		this.y = e[13];
		this.z = e[14];
		this.w = e[15];
		return this;
	}
	/**
	* If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
	* value, replace that value with the corresponding min value.
	*
	* @param {Vector4} v - The vector.
	* @return {Vector4} A reference to this vector.
	*/
	min(v) {
		this.x = Math.min(this.x, v.x);
		this.y = Math.min(this.y, v.y);
		this.z = Math.min(this.z, v.z);
		this.w = Math.min(this.w, v.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w value is less than the given vector's x, y, z or w
	* value, replace that value with the corresponding max value.
	*
	* @param {Vector4} v - The vector.
	* @return {Vector4} A reference to this vector.
	*/
	max(v) {
		this.x = Math.max(this.x, v.x);
		this.y = Math.max(this.y, v.y);
		this.z = Math.max(this.z, v.z);
		this.w = Math.max(this.w, v.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
	* value, it is replaced by the corresponding value.
	* If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
	* it is replaced by the corresponding value.
	*
	* @param {Vector4} min - The minimum x, y and z values.
	* @param {Vector4} max - The maximum x, y and z values in the desired range.
	* @return {Vector4} A reference to this vector.
	*/
	clamp(min, max) {
		this.x = clamp(this.x, min.x, max.x);
		this.y = clamp(this.y, min.y, max.y);
		this.z = clamp(this.z, min.z, max.z);
		this.w = clamp(this.w, min.w, max.w);
		return this;
	}
	/**
	* If this vector's x, y, z or w values are greater than the max value, they are
	* replaced by the max value.
	* If this vector's x, y, z or w values are less than the min value, they are
	* replaced by the min value.
	*
	* @param {number} minVal - The minimum value the components will be clamped to.
	* @param {number} maxVal - The maximum value the components will be clamped to.
	* @return {Vector4} A reference to this vector.
	*/
	clampScalar(minVal, maxVal) {
		this.x = clamp(this.x, minVal, maxVal);
		this.y = clamp(this.y, minVal, maxVal);
		this.z = clamp(this.z, minVal, maxVal);
		this.w = clamp(this.w, minVal, maxVal);
		return this;
	}
	/**
	* If this vector's length is greater than the max value, it is replaced by
	* the max value.
	* If this vector's length is less than the min value, it is replaced by the
	* min value.
	*
	* @param {number} min - The minimum value the vector length will be clamped to.
	* @param {number} max - The maximum value the vector length will be clamped to.
	* @return {Vector4} A reference to this vector.
	*/
	clampLength(min, max) {
		const length = this.length();
		return this.divideScalar(length || 1).multiplyScalar(clamp(length, min, max));
	}
	/**
	* The components of this vector are rounded down to the nearest integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	floor() {
		this.x = Math.floor(this.x);
		this.y = Math.floor(this.y);
		this.z = Math.floor(this.z);
		this.w = Math.floor(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded up to the nearest integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	ceil() {
		this.x = Math.ceil(this.x);
		this.y = Math.ceil(this.y);
		this.z = Math.ceil(this.z);
		this.w = Math.ceil(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded to the nearest integer value
	*
	* @return {Vector4} A reference to this vector.
	*/
	round() {
		this.x = Math.round(this.x);
		this.y = Math.round(this.y);
		this.z = Math.round(this.z);
		this.w = Math.round(this.w);
		return this;
	}
	/**
	* The components of this vector are rounded towards zero (up if negative,
	* down if positive) to an integer value.
	*
	* @return {Vector4} A reference to this vector.
	*/
	roundToZero() {
		this.x = Math.trunc(this.x);
		this.y = Math.trunc(this.y);
		this.z = Math.trunc(this.z);
		this.w = Math.trunc(this.w);
		return this;
	}
	/**
	* Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
	*
	* @return {Vector4} A reference to this vector.
	*/
	negate() {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		this.w = -this.w;
		return this;
	}
	/**
	* Calculates the dot product of the given vector with this instance.
	*
	* @param {Vector4} v - The vector to compute the dot product with.
	* @return {number} The result of the dot product.
	*/
	dot(v) {
		return this.x * v.x + this.y * v.y + this.z * v.z + this.w * v.w;
	}
	/**
	* Computes the square of the Euclidean length (straight-line length) from
	* (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
	* compare the length squared instead as it is slightly more efficient to calculate.
	*
	* @return {number} The square length of this vector.
	*/
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	/**
	* Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
	*
	* @return {number} The length of this vector.
	*/
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	/**
	* Computes the Manhattan length of this vector.
	*
	* @return {number} The length of this vector.
	*/
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	/**
	* Converts this vector to a unit vector - that is, sets it equal to a vector
	* with the same direction as this one, but with a vector length of `1`.
	*
	* @return {Vector4} A reference to this vector.
	*/
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	/**
	* Sets this vector to a vector with the same direction as this one, but
	* with the specified length.
	*
	* @param {number} length - The new length of this vector.
	* @return {Vector4} A reference to this vector.
	*/
	setLength(length) {
		return this.normalize().multiplyScalar(length);
	}
	/**
	* Linearly interpolates between the given vector and this instance, where
	* alpha is the percent distance along the line - alpha = 0 will be this
	* vector, and alpha = 1 will be the given one.
	*
	* @param {Vector4} v - The vector to interpolate towards.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector4} A reference to this vector.
	*/
	lerp(v, alpha) {
		this.x += (v.x - this.x) * alpha;
		this.y += (v.y - this.y) * alpha;
		this.z += (v.z - this.z) * alpha;
		this.w += (v.w - this.w) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given vectors, where alpha is the percent
	* distance along the line - alpha = 0 will be first vector, and alpha = 1 will
	* be the second one. The result is stored in this instance.
	*
	* @param {Vector4} v1 - The first vector.
	* @param {Vector4} v2 - The second vector.
	* @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
	* @return {Vector4} A reference to this vector.
	*/
	lerpVectors(v1, v2, alpha) {
		this.x = v1.x + (v2.x - v1.x) * alpha;
		this.y = v1.y + (v2.y - v1.y) * alpha;
		this.z = v1.z + (v2.z - v1.z) * alpha;
		this.w = v1.w + (v2.w - v1.w) * alpha;
		return this;
	}
	/**
	* Returns `true` if this vector is equal with the given one.
	*
	* @param {Vector4} v - The vector to test for equality.
	* @return {boolean} Whether this vector is equal with the given one.
	*/
	equals(v) {
		return v.x === this.x && v.y === this.y && v.z === this.z && v.w === this.w;
	}
	/**
	* Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
	* z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
	*
	* @param {Array<number>} array - An array holding the vector component values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Vector4} A reference to this vector.
	*/
	fromArray(array, offset = 0) {
		this.x = array[offset];
		this.y = array[offset + 1];
		this.z = array[offset + 2];
		this.w = array[offset + 3];
		return this;
	}
	/**
	* Writes the components of this vector to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the vector components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The vector components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.x;
		array[offset + 1] = this.y;
		array[offset + 2] = this.z;
		array[offset + 3] = this.w;
		return array;
	}
	/**
	* Sets the components of this vector from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding vector data.
	* @param {number} index - The index into the attribute.
	* @return {Vector4} A reference to this vector.
	*/
	fromBufferAttribute(attribute, index) {
		this.x = attribute.getX(index);
		this.y = attribute.getY(index);
		this.z = attribute.getZ(index);
		this.w = attribute.getW(index);
		return this;
	}
	/**
	* Sets each component of this vector to a pseudo-random value between `0` and
	* `1`, excluding `1`.
	*
	* @return {Vector4} A reference to this vector.
	*/
	random() {
		this.x = Math.random();
		this.y = Math.random();
		this.z = Math.random();
		this.w = Math.random();
		return this;
	}
	*[Symbol.iterator]() {
		yield this.x;
		yield this.y;
		yield this.z;
		yield this.w;
	}
});
/**
* Represents a 4x4 matrix.
*
* The most common use of a 4x4 matrix in 3D computer graphics is as a transformation matrix.
* For an introduction to transformation matrices as used in WebGL, check out [this tutorial](https://www.opengl-tutorial.org/beginners-tutorials/tutorial-3-matrices)
*
* This allows a 3D vector representing a point in 3D space to undergo
* transformations such as translation, rotation, shear, scale, reflection,
* orthogonal or perspective projection and so on, by being multiplied by the
* matrix. This is known as `applying` the matrix to the vector.
*
* A Note on Row-Major and Column-Major Ordering:
*
* The constructor and {@link Matrix3#set} method take arguments in
* [row-major](https://en.wikipedia.org/wiki/Row-_and_column-major_order#Column-major_order)
* order, while internally they are stored in the {@link Matrix3#elements} array in column-major order.
* This means that calling:
* ```js
* const m = new THREE.Matrix4();
* m.set( 11, 12, 13, 14,
*        21, 22, 23, 24,
*        31, 32, 33, 34,
*        41, 42, 43, 44 );
* ```
* will result in the elements array containing:
* ```js
* m.elements = [ 11, 21, 31, 41,
*                12, 22, 32, 42,
*                13, 23, 33, 43,
*                14, 24, 34, 44 ];
* ```
* and internally all calculations are performed using column-major ordering.
* However, as the actual ordering makes no difference mathematically and
* most people are used to thinking about matrices in row-major order, the
* three.js documentation shows matrices in row-major order. Just bear in
* mind that if you are reading the source code, you'll have to take the
* transpose of any matrices outlined here to make sense of the calculations.
*/
var Matrix4 = class Matrix4 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		Matrix4.prototype.isMatrix4 = true;
	}
	/**
	* Constructs a new 4x4 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n14] - 1-4 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n24] - 2-4 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @param {number} [n34] - 3-4 matrix element.
	* @param {number} [n41] - 4-1 matrix element.
	* @param {number} [n42] - 4-2 matrix element.
	* @param {number} [n43] - 4-3 matrix element.
	* @param {number} [n44] - 4-4 matrix element.
	*/
	constructor(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44);
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n13] - 1-3 matrix element.
	* @param {number} [n14] - 1-4 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	* @param {number} [n23] - 2-3 matrix element.
	* @param {number} [n24] - 2-4 matrix element.
	* @param {number} [n31] - 3-1 matrix element.
	* @param {number} [n32] - 3-2 matrix element.
	* @param {number} [n33] - 3-3 matrix element.
	* @param {number} [n34] - 3-4 matrix element.
	* @param {number} [n41] - 4-1 matrix element.
	* @param {number} [n42] - 4-2 matrix element.
	* @param {number} [n43] - 4-3 matrix element.
	* @param {number} [n44] - 4-4 matrix element.
	* @return {Matrix4} A reference to this matrix.
	*/
	set(n11, n12, n13, n14, n21, n22, n23, n24, n31, n32, n33, n34, n41, n42, n43, n44) {
		const te = this.elements;
		te[0] = n11;
		te[4] = n12;
		te[8] = n13;
		te[12] = n14;
		te[1] = n21;
		te[5] = n22;
		te[9] = n23;
		te[13] = n24;
		te[2] = n31;
		te[6] = n32;
		te[10] = n33;
		te[14] = n34;
		te[3] = n41;
		te[7] = n42;
		te[11] = n43;
		te[15] = n44;
		return this;
	}
	/**
	* Sets this matrix to the 4x4 identity matrix.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Returns a matrix with copied values from this instance.
	*
	* @return {Matrix4} A clone of this instance.
	*/
	clone() {
		return new Matrix4().fromArray(this.elements);
	}
	/**
	* Copies the values of the given matrix to this instance.
	*
	* @param {Matrix4} m - The matrix to copy.
	* @return {Matrix4} A reference to this matrix.
	*/
	copy(m) {
		const te = this.elements;
		const me = m.elements;
		te[0] = me[0];
		te[1] = me[1];
		te[2] = me[2];
		te[3] = me[3];
		te[4] = me[4];
		te[5] = me[5];
		te[6] = me[6];
		te[7] = me[7];
		te[8] = me[8];
		te[9] = me[9];
		te[10] = me[10];
		te[11] = me[11];
		te[12] = me[12];
		te[13] = me[13];
		te[14] = me[14];
		te[15] = me[15];
		return this;
	}
	/**
	* Copies the translation component of the given matrix
	* into this matrix's translation component.
	*
	* @param {Matrix4} m - The matrix to copy the translation component.
	* @return {Matrix4} A reference to this matrix.
	*/
	copyPosition(m) {
		const te = this.elements, me = m.elements;
		te[12] = me[12];
		te[13] = me[13];
		te[14] = me[14];
		return this;
	}
	/**
	* Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
	*
	* @param {Matrix3} m - The 3x3 matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	setFromMatrix3(m) {
		const me = m.elements;
		this.set(me[0], me[3], me[6], 0, me[1], me[4], me[7], 0, me[2], me[5], me[8], 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Extracts the basis of this matrix into the three axis vectors provided.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	extractBasis(xAxis, yAxis, zAxis) {
		if (this.determinant() === 0) {
			xAxis.set(1, 0, 0);
			yAxis.set(0, 1, 0);
			zAxis.set(0, 0, 1);
			return this;
		}
		xAxis.setFromMatrixColumn(this, 0);
		yAxis.setFromMatrixColumn(this, 1);
		zAxis.setFromMatrixColumn(this, 2);
		return this;
	}
	/**
	* Sets the given basis vectors to this matrix.
	*
	* @param {Vector3} xAxis - The basis's x axis.
	* @param {Vector3} yAxis - The basis's y axis.
	* @param {Vector3} zAxis - The basis's z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeBasis(xAxis, yAxis, zAxis) {
		this.set(xAxis.x, yAxis.x, zAxis.x, 0, xAxis.y, yAxis.y, zAxis.y, 0, xAxis.z, yAxis.z, zAxis.z, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Extracts the rotation component of the given matrix
	* into this matrix's rotation component.
	*
	* Note: This method does not support reflection matrices.
	*
	* @param {Matrix4} m - The matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	extractRotation(m) {
		if (m.determinant() === 0) return this.identity();
		const te = this.elements;
		const me = m.elements;
		const scaleX = 1 / _v1$7.setFromMatrixColumn(m, 0).length();
		const scaleY = 1 / _v1$7.setFromMatrixColumn(m, 1).length();
		const scaleZ = 1 / _v1$7.setFromMatrixColumn(m, 2).length();
		te[0] = me[0] * scaleX;
		te[1] = me[1] * scaleX;
		te[2] = me[2] * scaleX;
		te[3] = 0;
		te[4] = me[4] * scaleY;
		te[5] = me[5] * scaleY;
		te[6] = me[6] * scaleY;
		te[7] = 0;
		te[8] = me[8] * scaleZ;
		te[9] = me[9] * scaleZ;
		te[10] = me[10] * scaleZ;
		te[11] = 0;
		te[12] = 0;
		te[13] = 0;
		te[14] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Sets the rotation component (the upper left 3x3 matrix) of this matrix to
	* the rotation specified by the given Euler angles. The rest of
	* the matrix is set to the identity. Depending on the {@link Euler#order},
	* there are six possible outcomes. See [this page](https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix)
	* for a complete list.
	*
	* @param {Euler} euler - The Euler angles.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationFromEuler(euler) {
		const te = this.elements;
		const x = euler.x, y = euler.y, z = euler.z;
		const a = Math.cos(x), b = Math.sin(x);
		const c = Math.cos(y), d = Math.sin(y);
		const e = Math.cos(z), f = Math.sin(z);
		if (euler.order === "XYZ") {
			const ae = a * e, af = a * f, be = b * e, bf = b * f;
			te[0] = c * e;
			te[4] = -c * f;
			te[8] = d;
			te[1] = af + be * d;
			te[5] = ae - bf * d;
			te[9] = -b * c;
			te[2] = bf - ae * d;
			te[6] = be + af * d;
			te[10] = a * c;
		} else if (euler.order === "YXZ") {
			const ce = c * e, cf = c * f, de = d * e, df = d * f;
			te[0] = ce + df * b;
			te[4] = de * b - cf;
			te[8] = a * d;
			te[1] = a * f;
			te[5] = a * e;
			te[9] = -b;
			te[2] = cf * b - de;
			te[6] = df + ce * b;
			te[10] = a * c;
		} else if (euler.order === "ZXY") {
			const ce = c * e, cf = c * f, de = d * e, df = d * f;
			te[0] = ce - df * b;
			te[4] = -a * f;
			te[8] = de + cf * b;
			te[1] = cf + de * b;
			te[5] = a * e;
			te[9] = df - ce * b;
			te[2] = -a * d;
			te[6] = b;
			te[10] = a * c;
		} else if (euler.order === "ZYX") {
			const ae = a * e, af = a * f, be = b * e, bf = b * f;
			te[0] = c * e;
			te[4] = be * d - af;
			te[8] = ae * d + bf;
			te[1] = c * f;
			te[5] = bf * d + ae;
			te[9] = af * d - be;
			te[2] = -d;
			te[6] = b * c;
			te[10] = a * c;
		} else if (euler.order === "YZX") {
			const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
			te[0] = c * e;
			te[4] = bd - ac * f;
			te[8] = bc * f + ad;
			te[1] = f;
			te[5] = a * e;
			te[9] = -b * e;
			te[2] = -d * e;
			te[6] = ad * f + bc;
			te[10] = ac - bd * f;
		} else if (euler.order === "XZY") {
			const ac = a * c, ad = a * d, bc = b * c, bd = b * d;
			te[0] = c * e;
			te[4] = -f;
			te[8] = d * e;
			te[1] = ac * f + bd;
			te[5] = a * e;
			te[9] = ad * f - bc;
			te[2] = bc * f - ad;
			te[6] = b * e;
			te[10] = bd * f + ac;
		}
		te[3] = 0;
		te[7] = 0;
		te[11] = 0;
		te[12] = 0;
		te[13] = 0;
		te[14] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Sets the rotation component of this matrix to the rotation specified by
	* the given Quaternion as outlined [here](https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion)
	* The rest of the matrix is set to the identity.
	*
	* @param {Quaternion} q - The Quaternion.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationFromQuaternion(q) {
		return this.compose(_zero, q, _one);
	}
	/**
	* Sets the rotation component of the transformation matrix, looking from `eye` towards
	* `target`, and oriented by the up-direction.
	*
	* @param {Vector3} eye - The eye vector.
	* @param {Vector3} target - The target vector.
	* @param {Vector3} up - The up vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	lookAt(eye, target, up) {
		const te = this.elements;
		_z.subVectors(eye, target);
		if (_z.lengthSq() === 0) _z.z = 1;
		_z.normalize();
		_x.crossVectors(up, _z);
		if (_x.lengthSq() === 0) {
			if (Math.abs(up.z) === 1) _z.x += 1e-4;
			else _z.z += 1e-4;
			_z.normalize();
			_x.crossVectors(up, _z);
		}
		_x.normalize();
		_y.crossVectors(_z, _x);
		te[0] = _x.x;
		te[4] = _y.x;
		te[8] = _z.x;
		te[1] = _x.y;
		te[5] = _y.y;
		te[9] = _z.y;
		te[2] = _x.z;
		te[6] = _y.z;
		te[10] = _z.z;
		return this;
	}
	/**
	* Post-multiplies this matrix by the given 4x4 matrix.
	*
	* @param {Matrix4} m - The matrix to multiply with.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiply(m) {
		return this.multiplyMatrices(this, m);
	}
	/**
	* Pre-multiplies this matrix by the given 4x4 matrix.
	*
	* @param {Matrix4} m - The matrix to multiply with.
	* @return {Matrix4} A reference to this matrix.
	*/
	premultiply(m) {
		return this.multiplyMatrices(m, this);
	}
	/**
	* Multiples the given 4x4 matrices and stores the result
	* in this matrix.
	*
	* @param {Matrix4} a - The first matrix.
	* @param {Matrix4} b - The second matrix.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiplyMatrices(a, b) {
		const ae = a.elements;
		const be = b.elements;
		const te = this.elements;
		const a11 = ae[0], a12 = ae[4], a13 = ae[8], a14 = ae[12];
		const a21 = ae[1], a22 = ae[5], a23 = ae[9], a24 = ae[13];
		const a31 = ae[2], a32 = ae[6], a33 = ae[10], a34 = ae[14];
		const a41 = ae[3], a42 = ae[7], a43 = ae[11], a44 = ae[15];
		const b11 = be[0], b12 = be[4], b13 = be[8], b14 = be[12];
		const b21 = be[1], b22 = be[5], b23 = be[9], b24 = be[13];
		const b31 = be[2], b32 = be[6], b33 = be[10], b34 = be[14];
		const b41 = be[3], b42 = be[7], b43 = be[11], b44 = be[15];
		te[0] = a11 * b11 + a12 * b21 + a13 * b31 + a14 * b41;
		te[4] = a11 * b12 + a12 * b22 + a13 * b32 + a14 * b42;
		te[8] = a11 * b13 + a12 * b23 + a13 * b33 + a14 * b43;
		te[12] = a11 * b14 + a12 * b24 + a13 * b34 + a14 * b44;
		te[1] = a21 * b11 + a22 * b21 + a23 * b31 + a24 * b41;
		te[5] = a21 * b12 + a22 * b22 + a23 * b32 + a24 * b42;
		te[9] = a21 * b13 + a22 * b23 + a23 * b33 + a24 * b43;
		te[13] = a21 * b14 + a22 * b24 + a23 * b34 + a24 * b44;
		te[2] = a31 * b11 + a32 * b21 + a33 * b31 + a34 * b41;
		te[6] = a31 * b12 + a32 * b22 + a33 * b32 + a34 * b42;
		te[10] = a31 * b13 + a32 * b23 + a33 * b33 + a34 * b43;
		te[14] = a31 * b14 + a32 * b24 + a33 * b34 + a34 * b44;
		te[3] = a41 * b11 + a42 * b21 + a43 * b31 + a44 * b41;
		te[7] = a41 * b12 + a42 * b22 + a43 * b32 + a44 * b42;
		te[11] = a41 * b13 + a42 * b23 + a43 * b33 + a44 * b43;
		te[15] = a41 * b14 + a42 * b24 + a43 * b34 + a44 * b44;
		return this;
	}
	/**
	* Multiplies every component of the matrix by the given scalar.
	*
	* @param {number} s - The scalar.
	* @return {Matrix4} A reference to this matrix.
	*/
	multiplyScalar(s) {
		const te = this.elements;
		te[0] *= s;
		te[4] *= s;
		te[8] *= s;
		te[12] *= s;
		te[1] *= s;
		te[5] *= s;
		te[9] *= s;
		te[13] *= s;
		te[2] *= s;
		te[6] *= s;
		te[10] *= s;
		te[14] *= s;
		te[3] *= s;
		te[7] *= s;
		te[11] *= s;
		te[15] *= s;
		return this;
	}
	/**
	* Computes and returns the determinant of this matrix.
	*
	* Based on the method outlined [here](http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html).
	*
	* @return {number} The determinant.
	*/
	determinant() {
		const te = this.elements;
		const n11 = te[0], n12 = te[4], n13 = te[8], n14 = te[12];
		const n21 = te[1], n22 = te[5], n23 = te[9], n24 = te[13];
		const n31 = te[2], n32 = te[6], n33 = te[10], n34 = te[14];
		const n41 = te[3], n42 = te[7], n43 = te[11], n44 = te[15];
		const t11 = n23 * n34 - n24 * n33;
		const t12 = n22 * n34 - n24 * n32;
		const t13 = n22 * n33 - n23 * n32;
		const t21 = n21 * n34 - n24 * n31;
		const t22 = n21 * n33 - n23 * n31;
		const t23 = n21 * n32 - n22 * n31;
		return n11 * (n42 * t11 - n43 * t12 + n44 * t13) - n12 * (n41 * t11 - n43 * t21 + n44 * t22) + n13 * (n41 * t12 - n42 * t21 + n44 * t23) - n14 * (n41 * t13 - n42 * t22 + n43 * t23);
	}
	/**
	* Transposes this matrix in place.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	transpose() {
		const te = this.elements;
		let tmp;
		tmp = te[1];
		te[1] = te[4];
		te[4] = tmp;
		tmp = te[2];
		te[2] = te[8];
		te[8] = tmp;
		tmp = te[6];
		te[6] = te[9];
		te[9] = tmp;
		tmp = te[3];
		te[3] = te[12];
		te[12] = tmp;
		tmp = te[7];
		te[7] = te[13];
		te[13] = tmp;
		tmp = te[11];
		te[11] = te[14];
		te[14] = tmp;
		return this;
	}
	/**
	* Sets the position component for this matrix from the given vector,
	* without affecting the rest of the matrix.
	*
	* @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
	* @param {number} y - The y component of the vector.
	* @param {number} z - The z component of the vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	setPosition(x, y, z) {
		const te = this.elements;
		if (x.isVector3) {
			te[12] = x.x;
			te[13] = x.y;
			te[14] = x.z;
		} else {
			te[12] = x;
			te[13] = y;
			te[14] = z;
		}
		return this;
	}
	/**
	* Inverts this matrix, using the [analytic method](https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution).
	* You can not invert with a determinant of zero. If you attempt this, the method produces
	* a zero matrix instead.
	*
	* @return {Matrix4} A reference to this matrix.
	*/
	invert() {
		const te = this.elements, n11 = te[0], n21 = te[1], n31 = te[2], n41 = te[3], n12 = te[4], n22 = te[5], n32 = te[6], n42 = te[7], n13 = te[8], n23 = te[9], n33 = te[10], n43 = te[11], n14 = te[12], n24 = te[13], n34 = te[14], n44 = te[15], t1 = n11 * n22 - n21 * n12, t2 = n11 * n32 - n31 * n12, t3 = n11 * n42 - n41 * n12, t4 = n21 * n32 - n31 * n22, t5 = n21 * n42 - n41 * n22, t6 = n31 * n42 - n41 * n32, t7 = n13 * n24 - n23 * n14, t8 = n13 * n34 - n33 * n14, t9 = n13 * n44 - n43 * n14, t10 = n23 * n34 - n33 * n24, t11 = n23 * n44 - n43 * n24, t12 = n33 * n44 - n43 * n34;
		const det = t1 * t12 - t2 * t11 + t3 * t10 + t4 * t9 - t5 * t8 + t6 * t7;
		if (det === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		const detInv = 1 / det;
		te[0] = (n22 * t12 - n32 * t11 + n42 * t10) * detInv;
		te[1] = (n31 * t11 - n21 * t12 - n41 * t10) * detInv;
		te[2] = (n24 * t6 - n34 * t5 + n44 * t4) * detInv;
		te[3] = (n33 * t5 - n23 * t6 - n43 * t4) * detInv;
		te[4] = (n32 * t9 - n12 * t12 - n42 * t8) * detInv;
		te[5] = (n11 * t12 - n31 * t9 + n41 * t8) * detInv;
		te[6] = (n34 * t3 - n14 * t6 - n44 * t2) * detInv;
		te[7] = (n13 * t6 - n33 * t3 + n43 * t2) * detInv;
		te[8] = (n12 * t11 - n22 * t9 + n42 * t7) * detInv;
		te[9] = (n21 * t9 - n11 * t11 - n41 * t7) * detInv;
		te[10] = (n14 * t5 - n24 * t3 + n44 * t1) * detInv;
		te[11] = (n23 * t3 - n13 * t5 - n43 * t1) * detInv;
		te[12] = (n22 * t8 - n12 * t10 - n32 * t7) * detInv;
		te[13] = (n11 * t10 - n21 * t8 + n31 * t7) * detInv;
		te[14] = (n24 * t2 - n14 * t4 - n34 * t1) * detInv;
		te[15] = (n13 * t4 - n23 * t2 + n33 * t1) * detInv;
		return this;
	}
	/**
	* Multiplies the columns of this matrix by the given vector.
	*
	* @param {Vector3} v - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	scale(v) {
		const te = this.elements;
		const x = v.x, y = v.y, z = v.z;
		te[0] *= x;
		te[4] *= y;
		te[8] *= z;
		te[1] *= x;
		te[5] *= y;
		te[9] *= z;
		te[2] *= x;
		te[6] *= y;
		te[10] *= z;
		te[3] *= x;
		te[7] *= y;
		te[11] *= z;
		return this;
	}
	/**
	* Gets the maximum scale value of the three axes.
	*
	* @return {number} The maximum scale.
	*/
	getMaxScaleOnAxis() {
		const te = this.elements;
		const scaleXSq = te[0] * te[0] + te[1] * te[1] + te[2] * te[2];
		const scaleYSq = te[4] * te[4] + te[5] * te[5] + te[6] * te[6];
		const scaleZSq = te[8] * te[8] + te[9] * te[9] + te[10] * te[10];
		return Math.sqrt(Math.max(scaleXSq, scaleYSq, scaleZSq));
	}
	/**
	* Sets this matrix as a translation transform from the given vector.
	*
	* @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
	* @param {number} y - The amount to translate in the Y axis.
	* @param {number} z - The amount to translate in the z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeTranslation(x, y, z) {
		if (x.isVector3) this.set(1, 0, 0, x.x, 0, 1, 0, x.y, 0, 0, 1, x.z, 0, 0, 0, 1);
		else this.set(1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the X axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationX(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the Y axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationY(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the Z axis by
	* the given angle.
	*
	* @param {number} theta - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationZ(theta) {
		const c = Math.cos(theta), s = Math.sin(theta);
		this.set(c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a rotational transformation around the given axis by
	* the given angle.
	*
	* This is a somewhat controversial but mathematically sound alternative to
	* rotating via Quaternions. See the discussion [here](https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199).
	*
	* @param {Vector3} axis - The normalized rotation axis.
	* @param {number} angle - The rotation in radians.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeRotationAxis(axis, angle) {
		const c = Math.cos(angle);
		const s = Math.sin(angle);
		const t = 1 - c;
		const x = axis.x, y = axis.y, z = axis.z;
		const tx = t * x, ty = t * y;
		this.set(tx * x + c, tx * y - s * z, tx * z + s * y, 0, tx * y + s * z, ty * y + c, ty * z - s * x, 0, tx * z - s * y, ty * z + s * x, t * z * z + c, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a scale transformation.
	*
	* @param {number} x - The amount to scale in the X axis.
	* @param {number} y - The amount to scale in the Y axis.
	* @param {number} z - The amount to scale in the Z axis.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeScale(x, y, z) {
		this.set(x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix as a shear transformation.
	*
	* @param {number} xy - The amount to shear X by Y.
	* @param {number} xz - The amount to shear X by Z.
	* @param {number} yx - The amount to shear Y by X.
	* @param {number} yz - The amount to shear Y by Z.
	* @param {number} zx - The amount to shear Z by X.
	* @param {number} zy - The amount to shear Z by Y.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeShear(xy, xz, yx, yz, zx, zy) {
		this.set(1, yx, zx, 0, xy, 1, zy, 0, xz, yz, 1, 0, 0, 0, 0, 1);
		return this;
	}
	/**
	* Sets this matrix to the transformation composed of the given position,
	* rotation (Quaternion) and scale.
	*
	* @param {Vector3} position - The position vector.
	* @param {Quaternion} quaternion - The rotation as a Quaternion.
	* @param {Vector3} scale - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	compose(position, quaternion, scale) {
		const te = this.elements;
		const x = quaternion._x, y = quaternion._y, z = quaternion._z, w = quaternion._w;
		const x2 = x + x, y2 = y + y, z2 = z + z;
		const xx = x * x2, xy = x * y2, xz = x * z2;
		const yy = y * y2, yz = y * z2, zz = z * z2;
		const wx = w * x2, wy = w * y2, wz = w * z2;
		const sx = scale.x, sy = scale.y, sz = scale.z;
		te[0] = (1 - (yy + zz)) * sx;
		te[1] = (xy + wz) * sx;
		te[2] = (xz - wy) * sx;
		te[3] = 0;
		te[4] = (xy - wz) * sy;
		te[5] = (1 - (xx + zz)) * sy;
		te[6] = (yz + wx) * sy;
		te[7] = 0;
		te[8] = (xz + wy) * sz;
		te[9] = (yz - wx) * sz;
		te[10] = (1 - (xx + yy)) * sz;
		te[11] = 0;
		te[12] = position.x;
		te[13] = position.y;
		te[14] = position.z;
		te[15] = 1;
		return this;
	}
	/**
	* Decomposes this matrix into its position, rotation and scale components
	* and provides the result in the given objects.
	*
	* Note: Not all matrices are decomposable in this way. For example, if an
	* object has a non-uniformly scaled parent, then the object's world matrix
	* may not be decomposable, and this method may not be appropriate.
	*
	* @param {Vector3} position - The position vector.
	* @param {Quaternion} quaternion - The rotation as a Quaternion.
	* @param {Vector3} scale - The scale vector.
	* @return {Matrix4} A reference to this matrix.
	*/
	decompose(position, quaternion, scale) {
		const te = this.elements;
		position.x = te[12];
		position.y = te[13];
		position.z = te[14];
		const det = this.determinant();
		if (det === 0) {
			scale.set(1, 1, 1);
			quaternion.identity();
			return this;
		}
		let sx = _v1$7.set(te[0], te[1], te[2]).length();
		const sy = _v1$7.set(te[4], te[5], te[6]).length();
		const sz = _v1$7.set(te[8], te[9], te[10]).length();
		if (det < 0) sx = -sx;
		_m1$2.copy(this);
		const invSX = 1 / sx;
		const invSY = 1 / sy;
		const invSZ = 1 / sz;
		_m1$2.elements[0] *= invSX;
		_m1$2.elements[1] *= invSX;
		_m1$2.elements[2] *= invSX;
		_m1$2.elements[4] *= invSY;
		_m1$2.elements[5] *= invSY;
		_m1$2.elements[6] *= invSY;
		_m1$2.elements[8] *= invSZ;
		_m1$2.elements[9] *= invSZ;
		_m1$2.elements[10] *= invSZ;
		quaternion.setFromRotationMatrix(_m1$2);
		scale.x = sx;
		scale.y = sy;
		scale.z = sz;
		return this;
	}
	/**
	* Creates a perspective projection matrix. This is used internally by
	* {@link PerspectiveCamera#updateProjectionMatrix}.
	
	* @param {number} left - Left boundary of the viewing frustum at the near plane.
	* @param {number} right - Right boundary of the viewing frustum at the near plane.
	* @param {number} top - Top boundary of the viewing frustum at the near plane.
	* @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
	* @param {number} near - The distance from the camera to the near plane.
	* @param {number} far - The distance from the camera to the far plane.
	* @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
	* @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
	* @return {Matrix4} A reference to this matrix.
	*/
	makePerspective(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
		const te = this.elements;
		const x = 2 * near / (right - left);
		const y = 2 * near / (top - bottom);
		const a = (right + left) / (right - left);
		const b = (top + bottom) / (top - bottom);
		let c, d;
		if (reversedDepth) {
			c = near / (far - near);
			d = far * near / (far - near);
		} else if (coordinateSystem === 2e3) {
			c = -(far + near) / (far - near);
			d = -2 * far * near / (far - near);
		} else if (coordinateSystem === 2001) {
			c = -far / (far - near);
			d = -far * near / (far - near);
		} else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + coordinateSystem);
		te[0] = x;
		te[4] = 0;
		te[8] = a;
		te[12] = 0;
		te[1] = 0;
		te[5] = y;
		te[9] = b;
		te[13] = 0;
		te[2] = 0;
		te[6] = 0;
		te[10] = c;
		te[14] = d;
		te[3] = 0;
		te[7] = 0;
		te[11] = -1;
		te[15] = 0;
		return this;
	}
	/**
	* Creates a orthographic projection matrix. This is used internally by
	* {@link OrthographicCamera#updateProjectionMatrix}.
	
	* @param {number} left - Left boundary of the viewing frustum at the near plane.
	* @param {number} right - Right boundary of the viewing frustum at the near plane.
	* @param {number} top - Top boundary of the viewing frustum at the near plane.
	* @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
	* @param {number} near - The distance from the camera to the near plane.
	* @param {number} far - The distance from the camera to the far plane.
	* @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
	* @param {boolean} [reversedDepth=false] - Whether to use a reversed depth.
	* @return {Matrix4} A reference to this matrix.
	*/
	makeOrthographic(left, right, top, bottom, near, far, coordinateSystem = WebGLCoordinateSystem, reversedDepth = false) {
		const te = this.elements;
		const x = 2 / (right - left);
		const y = 2 / (top - bottom);
		const a = -(right + left) / (right - left);
		const b = -(top + bottom) / (top - bottom);
		let c, d;
		if (reversedDepth) {
			c = 1 / (far - near);
			d = far / (far - near);
		} else if (coordinateSystem === 2e3) {
			c = -2 / (far - near);
			d = -(far + near) / (far - near);
		} else if (coordinateSystem === 2001) {
			c = -1 / (far - near);
			d = -near / (far - near);
		} else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + coordinateSystem);
		te[0] = x;
		te[4] = 0;
		te[8] = 0;
		te[12] = a;
		te[1] = 0;
		te[5] = y;
		te[9] = 0;
		te[13] = b;
		te[2] = 0;
		te[6] = 0;
		te[10] = c;
		te[14] = d;
		te[3] = 0;
		te[7] = 0;
		te[11] = 0;
		te[15] = 1;
		return this;
	}
	/**
	* Returns `true` if this matrix is equal with the given one.
	*
	* @param {Matrix4} matrix - The matrix to test for equality.
	* @return {boolean} Whether this matrix is equal with the given one.
	*/
	equals(matrix) {
		const te = this.elements;
		const me = matrix.elements;
		for (let i = 0; i < 16; i++) if (te[i] !== me[i]) return false;
		return true;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix4} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 16; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Writes the elements of this matrix to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The matrix elements in column-major order.
	*/
	toArray(array = [], offset = 0) {
		const te = this.elements;
		array[offset] = te[0];
		array[offset + 1] = te[1];
		array[offset + 2] = te[2];
		array[offset + 3] = te[3];
		array[offset + 4] = te[4];
		array[offset + 5] = te[5];
		array[offset + 6] = te[6];
		array[offset + 7] = te[7];
		array[offset + 8] = te[8];
		array[offset + 9] = te[9];
		array[offset + 10] = te[10];
		array[offset + 11] = te[11];
		array[offset + 12] = te[12];
		array[offset + 13] = te[13];
		array[offset + 14] = te[14];
		array[offset + 15] = te[15];
		return array;
	}
};
var _v1$7 = /*@__PURE__*/ new Vector3();
var _m1$2 = /*@__PURE__*/ new Matrix4();
var _zero = /*@__PURE__*/ new Vector3(0, 0, 0);
var _one = /*@__PURE__*/ new Vector3(1, 1, 1);
var _x = /*@__PURE__*/ new Vector3();
var _y = /*@__PURE__*/ new Vector3();
var _z = /*@__PURE__*/ new Vector3();
var _matrix$2 = /*@__PURE__*/ new Matrix4();
var _quaternion$4 = /*@__PURE__*/ new Quaternion();
/**
* A class representing Euler angles.
*
* Euler angles describe a rotational transformation by rotating an object on
* its various axes in specified amounts per axis, and a specified axis
* order.
*
* Iterating through an instance will yield its components (x, y, z,
* order) in the corresponding order.
*
* ```js
* const a = new THREE.Euler( 0, 1, 1.57, 'XYZ' );
* const b = new THREE.Vector3( 1, 0, 1 );
* b.applyEuler(a);
* ```
*/
var Euler = class Euler {
	/**
	* Constructs a new euler instance.
	*
	* @param {number} [x=0] - The angle of the x axis in radians.
	* @param {number} [y=0] - The angle of the y axis in radians.
	* @param {number} [z=0] - The angle of the z axis in radians.
	* @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
	*/
	constructor(x = 0, y = 0, z = 0, order = Euler.DEFAULT_ORDER) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isEuler = true;
		this._x = x;
		this._y = y;
		this._z = z;
		this._order = order;
	}
	/**
	* The angle of the x axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get x() {
		return this._x;
	}
	set x(value) {
		this._x = value;
		this._onChangeCallback();
	}
	/**
	* The angle of the y axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get y() {
		return this._y;
	}
	set y(value) {
		this._y = value;
		this._onChangeCallback();
	}
	/**
	* The angle of the z axis in radians.
	*
	* @type {number}
	* @default 0
	*/
	get z() {
		return this._z;
	}
	set z(value) {
		this._z = value;
		this._onChangeCallback();
	}
	/**
	* A string representing the order that the rotations are applied.
	*
	* @type {string}
	* @default 'XYZ'
	*/
	get order() {
		return this._order;
	}
	set order(value) {
		this._order = value;
		this._onChangeCallback();
	}
	/**
	* Sets the Euler components.
	*
	* @param {number} x - The angle of the x axis in radians.
	* @param {number} y - The angle of the y axis in radians.
	* @param {number} z - The angle of the z axis in radians.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	set(x, y, z, order = this._order) {
		this._x = x;
		this._y = y;
		this._z = z;
		this._order = order;
		this._onChangeCallback();
		return this;
	}
	/**
	* Returns a new Euler instance with copied values from this instance.
	*
	* @return {Euler} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	/**
	* Copies the values of the given Euler instance to this instance.
	*
	* @param {Euler} euler - The Euler instance to copy.
	* @return {Euler} A reference to this Euler instance.
	*/
	copy(euler) {
		this._x = euler._x;
		this._y = euler._y;
		this._z = euler._z;
		this._order = euler._order;
		this._onChangeCallback();
		return this;
	}
	/**
	* Sets the angles of this Euler instance from a pure rotation matrix.
	*
	* @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromRotationMatrix(m, order = this._order, update = true) {
		const te = m.elements;
		const m11 = te[0], m12 = te[4], m13 = te[8];
		const m21 = te[1], m22 = te[5], m23 = te[9];
		const m31 = te[2], m32 = te[6], m33 = te[10];
		switch (order) {
			case "XYZ":
				this._y = Math.asin(clamp(m13, -1, 1));
				if (Math.abs(m13) < .9999999) {
					this._x = Math.atan2(-m23, m33);
					this._z = Math.atan2(-m12, m11);
				} else {
					this._x = Math.atan2(m32, m22);
					this._z = 0;
				}
				break;
			case "YXZ":
				this._x = Math.asin(-clamp(m23, -1, 1));
				if (Math.abs(m23) < .9999999) {
					this._y = Math.atan2(m13, m33);
					this._z = Math.atan2(m21, m22);
				} else {
					this._y = Math.atan2(-m31, m11);
					this._z = 0;
				}
				break;
			case "ZXY":
				this._x = Math.asin(clamp(m32, -1, 1));
				if (Math.abs(m32) < .9999999) {
					this._y = Math.atan2(-m31, m33);
					this._z = Math.atan2(-m12, m22);
				} else {
					this._y = 0;
					this._z = Math.atan2(m21, m11);
				}
				break;
			case "ZYX":
				this._y = Math.asin(-clamp(m31, -1, 1));
				if (Math.abs(m31) < .9999999) {
					this._x = Math.atan2(m32, m33);
					this._z = Math.atan2(m21, m11);
				} else {
					this._x = 0;
					this._z = Math.atan2(-m12, m22);
				}
				break;
			case "YZX":
				this._z = Math.asin(clamp(m21, -1, 1));
				if (Math.abs(m21) < .9999999) {
					this._x = Math.atan2(-m23, m22);
					this._y = Math.atan2(-m31, m11);
				} else {
					this._x = 0;
					this._y = Math.atan2(m13, m33);
				}
				break;
			case "XZY":
				this._z = Math.asin(-clamp(m12, -1, 1));
				if (Math.abs(m12) < .9999999) {
					this._x = Math.atan2(m32, m22);
					this._y = Math.atan2(m13, m11);
				} else {
					this._x = Math.atan2(-m23, m33);
					this._y = 0;
				}
				break;
			default: warn("Euler: .setFromRotationMatrix() encountered an unknown order: " + order);
		}
		this._order = order;
		if (update === true) this._onChangeCallback();
		return this;
	}
	/**
	* Sets the angles of this Euler instance from a normalized quaternion.
	*
	* @param {Quaternion} q - A normalized Quaternion.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromQuaternion(q, order, update) {
		_matrix$2.makeRotationFromQuaternion(q);
		return this.setFromRotationMatrix(_matrix$2, order, update);
	}
	/**
	* Sets the angles of this Euler instance from the given vector.
	*
	* @param {Vector3} v - The vector.
	* @param {string} [order] - A string representing the order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	setFromVector3(v, order = this._order) {
		return this.set(v.x, v.y, v.z, order);
	}
	/**
	* Resets the euler angle with a new order by creating a quaternion from this
	* euler angle and then setting this euler angle with the quaternion and the
	* new order.
	*
	* Warning: This discards revolution information.
	*
	* @param {string} [newOrder] - A string representing the new order that the rotations are applied.
	* @return {Euler} A reference to this Euler instance.
	*/
	reorder(newOrder) {
		_quaternion$4.setFromEuler(this);
		return this.setFromQuaternion(_quaternion$4, newOrder);
	}
	/**
	* Returns `true` if this Euler instance is equal with the given one.
	*
	* @param {Euler} euler - The Euler instance to test for equality.
	* @return {boolean} Whether this Euler instance is equal with the given one.
	*/
	equals(euler) {
		return euler._x === this._x && euler._y === this._y && euler._z === this._z && euler._order === this._order;
	}
	/**
	* Sets this Euler instance's components to values from the given array. The first three
	* entries of the array are assign to the x,y and z components. An optional fourth entry
	* defines the Euler order.
	*
	* @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
	* @return {Euler} A reference to this Euler instance.
	*/
	fromArray(array) {
		this._x = array[0];
		this._y = array[1];
		this._z = array[2];
		if (array[3] !== void 0) this._order = array[3];
		this._onChangeCallback();
		return this;
	}
	/**
	* Writes the components of this Euler instance to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number,number,number,string>} The Euler components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this._x;
		array[offset + 1] = this._y;
		array[offset + 2] = this._z;
		array[offset + 3] = this._order;
		return array;
	}
	_onChange(callback) {
		this._onChangeCallback = callback;
		return this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x;
		yield this._y;
		yield this._z;
		yield this._order;
	}
};
/**
* The default Euler angle order.
*
* @static
* @type {string}
* @default 'XYZ'
*/
Euler.DEFAULT_ORDER = "XYZ";
/**
* A layers object assigns an 3D object to 1 or more of 32
* layers numbered `0` to `31` - internally the layers are stored as a
* bit mask], and by default all 3D objects are a member of layer `0`.
*
* This can be used to control visibility - an object must share a layer with
* a camera to be visible when that camera's view is
* rendered.
*
* All classes that inherit from {@link Object3D} have an `layers` property which
* is an instance of this class.
*/
var Layers = class {
	/**
	* Constructs a new layers instance, with membership
	* initially set to layer `0`.
	*/
	constructor() {
		/**
		* A bit mask storing which of the 32 layers this layers object is currently
		* a member of.
		*
		* @type {number}
		*/
		this.mask = 1;
	}
	/**
	* Sets membership to the given layer, and remove membership all other layers.
	*
	* @param {number} layer - The layer to set.
	*/
	set(layer) {
		this.mask = (1 << layer | 0) >>> 0;
	}
	/**
	* Adds membership of the given layer.
	*
	* @param {number} layer - The layer to enable.
	*/
	enable(layer) {
		this.mask |= 1 << layer | 0;
	}
	/**
	* Adds membership to all layers.
	*/
	enableAll() {
		this.mask = -1;
	}
	/**
	* Toggles the membership of the given layer.
	*
	* @param {number} layer - The layer to toggle.
	*/
	toggle(layer) {
		this.mask ^= 1 << layer | 0;
	}
	/**
	* Removes membership of the given layer.
	*
	* @param {number} layer - The layer to enable.
	*/
	disable(layer) {
		this.mask &= ~(1 << layer | 0);
	}
	/**
	* Removes the membership from all layers.
	*/
	disableAll() {
		this.mask = 0;
	}
	/**
	* Returns `true` if this and the given layers object have at least one
	* layer in common.
	*
	* @param {Layers} layers - The layers to test.
	* @return {boolean } Whether this and the given layers object have at least one layer in common or not.
	*/
	test(layers) {
		return (this.mask & layers.mask) !== 0;
	}
	/**
	* Returns `true` if the given layer is enabled.
	*
	* @param {number} layer - The layer to test.
	* @return {boolean } Whether the given layer is enabled or not.
	*/
	isEnabled(layer) {
		return (this.mask & (1 << layer | 0)) !== 0;
	}
};
var _object3DId = 0;
var _v1$6 = /*@__PURE__*/ new Vector3();
var _q1 = /*@__PURE__*/ new Quaternion();
var _m1$1 = /*@__PURE__*/ new Matrix4();
var _target = /*@__PURE__*/ new Vector3();
var _position$4 = /*@__PURE__*/ new Vector3();
var _scale$3 = /*@__PURE__*/ new Vector3();
var _quaternion$3 = /*@__PURE__*/ new Quaternion();
var _xAxis = /*@__PURE__*/ new Vector3(1, 0, 0);
var _yAxis = /*@__PURE__*/ new Vector3(0, 1, 0);
var _zAxis = /*@__PURE__*/ new Vector3(0, 0, 1);
/**
* Fires when the object has been added to its parent object.
*
* @event Object3D#added
* @type {Object}
*/
var _addedEvent = { type: "added" };
/**
* Fires when the object has been removed from its parent object.
*
* @event Object3D#removed
* @type {Object}
*/
var _removedEvent = { type: "removed" };
/**
* Fires when a new child object has been added.
*
* @event Object3D#childadded
* @type {Object}
*/
var _childaddedEvent = {
	type: "childadded",
	child: null
};
/**
* Fires when a child object has been removed.
*
* @event Object3D#childremoved
* @type {Object}
*/
var _childremovedEvent = {
	type: "childremoved",
	child: null
};
/**
* This is the base class for most objects in three.js and provides a set of
* properties and methods for manipulating objects in 3D space.
*
* @augments EventDispatcher
*/
var Object3D = class Object3D extends EventDispatcher {
	/**
	* Constructs a new 3D object.
	*/
	constructor() {
		super();
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isObject3D = true;
		/**
		* The ID of the 3D object.
		*
		* @name Object3D#id
		* @type {number}
		* @readonly
		*/
		Object.defineProperty(this, "id", { value: _object3DId++ });
		/**
		* The UUID of the 3D object.
		*
		* @type {string}
		* @readonly
		*/
		this.uuid = generateUUID();
		/**
		* The name of the 3D object.
		*
		* @type {string}
		*/
		this.name = "";
		/**
		* The type property is used for detecting the object type
		* in context of serialization/deserialization.
		*
		* @type {string}
		* @readonly
		*/
		this.type = "Object3D";
		/**
		* A reference to the parent object.
		*
		* @type {?Object3D}
		* @default null
		*/
		this.parent = null;
		/**
		* An array holding the child 3D objects of this instance.
		*
		* @type {Array<Object3D>}
		*/
		this.children = [];
		/**
		* Defines the `up` direction of the 3D object which influences
		* the orientation via methods like {@link Object3D#lookAt}.
		*
		* The default values for all 3D objects is defined by `Object3D.DEFAULT_UP`.
		*
		* @type {Vector3}
		*/
		this.up = Object3D.DEFAULT_UP.clone();
		const position = new Vector3();
		const rotation = new Euler();
		const quaternion = new Quaternion();
		const scale = new Vector3(1, 1, 1);
		function onRotationChange() {
			quaternion.setFromEuler(rotation, false);
		}
		function onQuaternionChange() {
			rotation.setFromQuaternion(quaternion, void 0, false);
		}
		rotation._onChange(onRotationChange);
		quaternion._onChange(onQuaternionChange);
		Object.defineProperties(this, {
			/**
			* Represents the object's local position.
			*
			* @name Object3D#position
			* @type {Vector3}
			* @default (0,0,0)
			*/
			position: {
				configurable: true,
				enumerable: true,
				value: position
			},
			/**
			* Represents the object's local rotation as Euler angles, in radians.
			*
			* @name Object3D#rotation
			* @type {Euler}
			* @default (0,0,0)
			*/
			rotation: {
				configurable: true,
				enumerable: true,
				value: rotation
			},
			/**
			* Represents the object's local rotation as Quaternions.
			*
			* @name Object3D#quaternion
			* @type {Quaternion}
			*/
			quaternion: {
				configurable: true,
				enumerable: true,
				value: quaternion
			},
			/**
			* Represents the object's local scale.
			*
			* @name Object3D#scale
			* @type {Vector3}
			* @default (1,1,1)
			*/
			scale: {
				configurable: true,
				enumerable: true,
				value: scale
			},
			/**
			* Represents the object's model-view matrix.
			*
			* @name Object3D#modelViewMatrix
			* @type {Matrix4}
			*/
			modelViewMatrix: { value: new Matrix4() },
			/**
			* Represents the object's normal matrix.
			*
			* @name Object3D#normalMatrix
			* @type {Matrix3}
			*/
			normalMatrix: { value: new Matrix3() }
		});
		/**
		* Represents the object's transformation matrix in local space.
		*
		* @type {Matrix4}
		*/
		this.matrix = new Matrix4();
		/**
		* Represents the object's transformation matrix in world space.
		* If the 3D object has no parent, then it's identical to the local transformation matrix
		*
		* @type {Matrix4}
		*/
		this.matrixWorld = new Matrix4();
		/**
		* When set to `true`, the engine automatically computes the local matrix from position,
		* rotation and scale every frame. If set to `false`, the app is responsible for recomputing
		* the local matrix by calling `updateMatrix()`.
		*
		* The default values for all 3D objects is defined by `Object3D.DEFAULT_MATRIX_AUTO_UPDATE`.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixAutoUpdate = Object3D.DEFAULT_MATRIX_AUTO_UPDATE;
		/**
		* When set to `true`, the engine automatically computes the world matrix from the current local
		* matrix and the object's transformation hierarchy. If set to `false`, the app is responsible for
		* recomputing the world matrix by directly updating the `matrixWorld` property.
		*
		* The default values for all 3D objects is defined by `Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE`.
		*
		* @type {boolean}
		* @default true
		*/
		this.matrixWorldAutoUpdate = Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE;
		/**
		* When set to `true`, it calculates the world matrix in that frame and resets this property
		* to `false`.
		*
		* @type {boolean}
		* @default false
		*/
		this.matrixWorldNeedsUpdate = false;
		/**
		* The layer membership of the 3D object. The 3D object is only visible if it has
		* at least one layer in common with the camera in use. This property can also be
		* used to filter out unwanted objects in ray-intersection tests when using {@link Raycaster}.
		*
		* @type {Layers}
		*/
		this.layers = new Layers();
		/**
		* When set to `true`, the 3D object gets rendered.
		*
		* @type {boolean}
		* @default true
		*/
		this.visible = true;
		/**
		* When set to `true`, the 3D object gets rendered into shadow maps.
		*
		* @type {boolean}
		* @default false
		*/
		this.castShadow = false;
		/**
		* When set to `true`, the 3D object is affected by shadows in the scene.
		*
		* @type {boolean}
		* @default false
		*/
		this.receiveShadow = false;
		/**
		* When set to `true`, the 3D object is honored by view frustum culling.
		*
		* @type {boolean}
		* @default true
		*/
		this.frustumCulled = true;
		/**
		* This value allows the default rendering order of scene graph objects to be
		* overridden although opaque and transparent objects remain sorted independently.
		* When this property is set for an instance of {@link Group},all descendants
		* objects will be sorted and rendered together. Sorting is from lowest to highest
		* render order.
		*
		* @type {number}
		* @default 0
		*/
		this.renderOrder = 0;
		/**
		* An array holding the animation clips of the 3D object.
		*
		* @type {Array<AnimationClip>}
		*/
		this.animations = [];
		/**
		* Custom depth material to be used when rendering to the depth map. Can only be used
		* in context of meshes. When shadow-casting with a {@link DirectionalLight} or {@link SpotLight},
		* if you are modifying vertex positions in the vertex shader you must specify a custom depth
		* material for proper shadows.
		*
		* Only relevant in context of {@link WebGLRenderer}.
		*
		* @type {(Material|undefined)}
		* @default undefined
		*/
		this.customDepthMaterial = void 0;
		/**
		* Same as {@link Object3D#customDepthMaterial}, but used with {@link PointLight}.
		*
		* Only relevant in context of {@link WebGLRenderer}.
		*
		* @type {(Material|undefined)}
		* @default undefined
		*/
		this.customDistanceMaterial = void 0;
		/**
		* Whether the 3D object is supposed to be static or not. If set to `true`, it means
		* the 3D object is not going to be changed after the initial renderer. This includes
		* geometry and material settings. A static 3D object can be processed by the renderer
		* slightly faster since certain state checks can be bypassed.
		*
		* Only relevant in context of {@link WebGPURenderer}.
		*
		* @type {boolean}
		* @default false
		*/
		this.static = false;
		/**
		* An object that can be used to store custom data about the 3D object. It
		* should not hold references to functions as these will not be cloned.
		*
		* @type {Object}
		*/
		this.userData = {};
		/**
		* The pivot point for rotation and scale transformations.
		* When set, rotation and scale are applied around this point
		* instead of the object's origin.
		*
		* @type {?Vector3}
		* @default null
		*/
		this.pivot = null;
	}
	/**
	* A callback that is executed immediately before a 3D object is rendered to a shadow map.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {Camera} shadowCamera - The shadow camera.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} depthMaterial - The depth material.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeShadow() {}
	/**
	* A callback that is executed immediately after a 3D object is rendered to a shadow map.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {Camera} shadowCamera - The shadow camera.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} depthMaterial - The depth material.
	* @param {Object} group - The geometry group data.
	*/
	onAfterShadow() {}
	/**
	* A callback that is executed immediately before a 3D object is rendered.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} material - The 3D object's material.
	* @param {Object} group - The geometry group data.
	*/
	onBeforeRender() {}
	/**
	* A callback that is executed immediately after a 3D object is rendered.
	*
	* @param {Renderer|WebGLRenderer} renderer - The renderer.
	* @param {Object3D} object - The 3D object.
	* @param {Camera} camera - The camera that is used to render the scene.
	* @param {BufferGeometry} geometry - The 3D object's geometry.
	* @param {Material} material - The 3D object's material.
	* @param {Object} group - The geometry group data.
	*/
	onAfterRender() {}
	/**
	* Applies the given transformation matrix to the object and updates the object's position,
	* rotation and scale.
	*
	* @param {Matrix4} matrix - The transformation matrix.
	*/
	applyMatrix4(matrix) {
		if (this.matrixAutoUpdate) this.updateMatrix();
		this.matrix.premultiply(matrix);
		this.matrix.decompose(this.position, this.quaternion, this.scale);
	}
	/**
	* Applies a rotation represented by given the quaternion to the 3D object.
	*
	* @param {Quaternion} q - The quaternion.
	* @return {Object3D} A reference to this instance.
	*/
	applyQuaternion(q) {
		this.quaternion.premultiply(q);
		return this;
	}
	/**
	* Sets the given rotation represented as an axis/angle couple to the 3D object.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	*/
	setRotationFromAxisAngle(axis, angle) {
		this.quaternion.setFromAxisAngle(axis, angle);
	}
	/**
	* Sets the given rotation represented as Euler angles to the 3D object.
	*
	* @param {Euler} euler - The Euler angles.
	*/
	setRotationFromEuler(euler) {
		this.quaternion.setFromEuler(euler, true);
	}
	/**
	* Sets the given rotation represented as rotation matrix to the 3D object.
	*
	* @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
	* a pure rotation matrix (i.e, unscaled).
	*/
	setRotationFromMatrix(m) {
		this.quaternion.setFromRotationMatrix(m);
	}
	/**
	* Sets the given rotation represented as a Quaternion to the 3D object.
	*
	* @param {Quaternion} q - The Quaternion
	*/
	setRotationFromQuaternion(q) {
		this.quaternion.copy(q);
	}
	/**
	* Rotates the 3D object along an axis in local space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateOnAxis(axis, angle) {
		_q1.setFromAxisAngle(axis, angle);
		this.quaternion.multiply(_q1);
		return this;
	}
	/**
	* Rotates the 3D object along an axis in world space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateOnWorldAxis(axis, angle) {
		_q1.setFromAxisAngle(axis, angle);
		this.quaternion.premultiply(_q1);
		return this;
	}
	/**
	* Rotates the 3D object around its X axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateX(angle) {
		return this.rotateOnAxis(_xAxis, angle);
	}
	/**
	* Rotates the 3D object around its Y axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateY(angle) {
		return this.rotateOnAxis(_yAxis, angle);
	}
	/**
	* Rotates the 3D object around its Z axis in local space.
	*
	* @param {number} angle - The angle in radians.
	* @return {Object3D} A reference to this instance.
	*/
	rotateZ(angle) {
		return this.rotateOnAxis(_zAxis, angle);
	}
	/**
	* Translate the 3D object by a distance along the given axis in local space.
	*
	* @param {Vector3} axis - The (normalized) axis vector.
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateOnAxis(axis, distance) {
		_v1$6.copy(axis).applyQuaternion(this.quaternion);
		this.position.add(_v1$6.multiplyScalar(distance));
		return this;
	}
	/**
	* Translate the 3D object by a distance along its X-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateX(distance) {
		return this.translateOnAxis(_xAxis, distance);
	}
	/**
	* Translate the 3D object by a distance along its Y-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateY(distance) {
		return this.translateOnAxis(_yAxis, distance);
	}
	/**
	* Translate the 3D object by a distance along its Z-axis in local space.
	*
	* @param {number} distance - The distance in world units.
	* @return {Object3D} A reference to this instance.
	*/
	translateZ(distance) {
		return this.translateOnAxis(_zAxis, distance);
	}
	/**
	* Converts the given vector from this 3D object's local space to world space.
	*
	* @param {Vector3} vector - The vector to convert.
	* @return {Vector3} The converted vector.
	*/
	localToWorld(vector) {
		this.updateWorldMatrix(true, false);
		return vector.applyMatrix4(this.matrixWorld);
	}
	/**
	* Converts the given vector from this 3D object's world space to local space.
	*
	* @param {Vector3} vector - The vector to convert.
	* @return {Vector3} The converted vector.
	*/
	worldToLocal(vector) {
		this.updateWorldMatrix(true, false);
		return vector.applyMatrix4(_m1$1.copy(this.matrixWorld).invert());
	}
	/**
	* Rotates the object to face a point in world space.
	*
	* This method does not support objects having non-uniformly-scaled parent(s).
	*
	* @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
	* @param {number} [y] - The y coordinate in world space.
	* @param {number} [z] - The z coordinate in world space.
	*/
	lookAt(x, y, z) {
		if (x.isVector3) _target.copy(x);
		else _target.set(x, y, z);
		const parent = this.parent;
		this.updateWorldMatrix(true, false);
		_position$4.setFromMatrixPosition(this.matrixWorld);
		if (this.isCamera || this.isLight) _m1$1.lookAt(_position$4, _target, this.up);
		else _m1$1.lookAt(_target, _position$4, this.up);
		this.quaternion.setFromRotationMatrix(_m1$1);
		if (parent) {
			_m1$1.extractRotation(parent.matrixWorld);
			_q1.setFromRotationMatrix(_m1$1);
			this.quaternion.premultiply(_q1.invert());
		}
	}
	/**
	* Adds the given 3D object as a child to this 3D object. An arbitrary number of
	* objects may be added. Any current parent on an object passed in here will be
	* removed, since an object can have at most one parent.
	*
	* @fires Object3D#added
	* @fires Object3D#childadded
	* @param {Object3D} object - The 3D object to add.
	* @return {Object3D} A reference to this instance.
	*/
	add(object) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.add(arguments[i]);
			return this;
		}
		if (object === this) {
			error("Object3D.add: object can't be added as a child of itself.", object);
			return this;
		}
		if (object && object.isObject3D) {
			object.removeFromParent();
			object.parent = this;
			this.children.push(object);
			object.dispatchEvent(_addedEvent);
			_childaddedEvent.child = object;
			this.dispatchEvent(_childaddedEvent);
			_childaddedEvent.child = null;
		} else error("Object3D.add: object not an instance of THREE.Object3D.", object);
		return this;
	}
	/**
	* Removes the given 3D object as child from this 3D object.
	* An arbitrary number of objects may be removed.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @param {Object3D} object - The 3D object to remove.
	* @return {Object3D} A reference to this instance.
	*/
	remove(object) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
			return this;
		}
		const index = this.children.indexOf(object);
		if (index !== -1) {
			object.parent = null;
			this.children.splice(index, 1);
			object.dispatchEvent(_removedEvent);
			_childremovedEvent.child = object;
			this.dispatchEvent(_childremovedEvent);
			_childremovedEvent.child = null;
		}
		return this;
	}
	/**
	* Removes this 3D object from its current parent.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @return {Object3D} A reference to this instance.
	*/
	removeFromParent() {
		const parent = this.parent;
		if (parent !== null) parent.remove(this);
		return this;
	}
	/**
	* Removes all child objects.
	*
	* @fires Object3D#removed
	* @fires Object3D#childremoved
	* @return {Object3D} A reference to this instance.
	*/
	clear() {
		return this.remove(...this.children);
	}
	/**
	* Adds the given 3D object as a child of this 3D object, while maintaining the object's world
	* transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
	*
	* @fires Object3D#added
	* @fires Object3D#childadded
	* @param {Object3D} object - The 3D object to attach.
	* @return {Object3D} A reference to this instance.
	*/
	attach(object) {
		this.updateWorldMatrix(true, false);
		_m1$1.copy(this.matrixWorld).invert();
		if (object.parent !== null) {
			object.parent.updateWorldMatrix(true, false);
			_m1$1.multiply(object.parent.matrixWorld);
		}
		object.applyMatrix4(_m1$1);
		object.removeFromParent();
		object.parent = this;
		this.children.push(object);
		object.updateWorldMatrix(false, true);
		object.dispatchEvent(_addedEvent);
		_childaddedEvent.child = object;
		this.dispatchEvent(_childaddedEvent);
		_childaddedEvent.child = null;
		return this;
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching ID.
	*
	* @param {number} id - The id.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectById(id) {
		return this.getObjectByProperty("id", id);
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching name.
	*
	* @param {string} name - The name.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectByName(name) {
		return this.getObjectByProperty("name", name);
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns the first with a matching property value.
	*
	* @param {string} name - The name of the property.
	* @param {any} value - The value.
	* @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
	*/
	getObjectByProperty(name, value) {
		if (this[name] === value) return this;
		for (let i = 0, l = this.children.length; i < l; i++) {
			const object = this.children[i].getObjectByProperty(name, value);
			if (object !== void 0) return object;
		}
	}
	/**
	* Searches through the 3D object and its children, starting with the 3D object
	* itself, and returns all 3D objects with a matching property value.
	*
	* @param {string} name - The name of the property.
	* @param {any} value - The value.
	* @param {Array<Object3D>} result - The method stores the result in this array.
	* @return {Array<Object3D>} The found 3D objects.
	*/
	getObjectsByProperty(name, value, result = []) {
		if (this[name] === value) result.push(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].getObjectsByProperty(name, value, result);
		return result;
	}
	/**
	* Returns a vector representing the position of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's position in world space.
	*/
	getWorldPosition(target) {
		this.updateWorldMatrix(true, false);
		return target.setFromMatrixPosition(this.matrixWorld);
	}
	/**
	* Returns a Quaternion representing the position of the 3D object in world space.
	*
	* @param {Quaternion} target - The target Quaternion the result is stored to.
	* @return {Quaternion} The 3D object's rotation in world space.
	*/
	getWorldQuaternion(target) {
		this.updateWorldMatrix(true, false);
		this.matrixWorld.decompose(_position$4, target, _scale$3);
		return target;
	}
	/**
	* Returns a vector representing the scale of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's scale in world space.
	*/
	getWorldScale(target) {
		this.updateWorldMatrix(true, false);
		this.matrixWorld.decompose(_position$4, _quaternion$3, target);
		return target;
	}
	/**
	* Returns a vector representing the ("look") direction of the 3D object in world space.
	*
	* @param {Vector3} target - The target vector the result is stored to.
	* @return {Vector3} The 3D object's direction in world space.
	*/
	getWorldDirection(target) {
		this.updateWorldMatrix(true, false);
		const e = this.matrixWorld.elements;
		return target.set(e[8], e[9], e[10]).normalize();
	}
	/**
	* Abstract method to get intersections between a casted ray and this
	* 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
	* implement this method in order to use raycasting.
	*
	* @abstract
	* @param {Raycaster} raycaster - The raycaster.
	* @param {Array<Object>} intersects - An array holding the result of the method.
	*/
	raycast() {}
	/**
	* Executes the callback on this 3D object and all descendants.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverse(callback) {
		callback(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].traverse(callback);
	}
	/**
	* Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
	* Descendants of invisible 3D objects are not traversed.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverseVisible(callback) {
		if (this.visible === false) return;
		callback(this);
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].traverseVisible(callback);
	}
	/**
	* Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
	*
	* Note: Modifying the scene graph inside the callback is discouraged.
	*
	* @param {Function} callback - A callback function that allows to process the current 3D object.
	*/
	traverseAncestors(callback) {
		const parent = this.parent;
		if (parent !== null) {
			callback(parent);
			parent.traverseAncestors(callback);
		}
	}
	/**
	* Updates the transformation matrix in local space by computing it from the current
	* position, rotation and scale values.
	*/
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		const pivot = this.pivot;
		if (pivot !== null) {
			const px = pivot.x, py = pivot.y, pz = pivot.z;
			const te = this.matrix.elements;
			te[12] += px - te[0] * px - te[4] * py - te[8] * pz;
			te[13] += py - te[1] * px - te[5] * py - te[9] * pz;
			te[14] += pz - te[2] * px - te[6] * py - te[10] * pz;
		}
		this.matrixWorldNeedsUpdate = true;
	}
	/**
	* Updates the transformation matrix in world space of this 3D objects and its descendants.
	*
	* To ensure correct results, this method also recomputes the 3D object's transformation matrix in
	* local space. The computation of the local and world matrix can be controlled with the
	* {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
	* `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
	*
	* @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
	* when {@link Object3D#matrixWorldNeedsUpdate} is `false`.
	*/
	updateMatrixWorld(force) {
		if (this.matrixAutoUpdate) this.updateMatrix();
		if (this.matrixWorldNeedsUpdate || force) {
			if (this.matrixWorldAutoUpdate === true) {
				if (this.parent === null) this.matrixWorld.copy(this.matrix);
				else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
			}
			this.matrixWorldNeedsUpdate = false;
			force = true;
		}
		const children = this.children;
		for (let i = 0, l = children.length; i < l; i++) children[i].updateMatrixWorld(force);
	}
	/**
	* An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
	* update of ancestor and descendant nodes.
	*
	* @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
	* @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
	*/
	updateWorldMatrix(updateParents, updateChildren) {
		const parent = this.parent;
		if (updateParents === true && parent !== null) parent.updateWorldMatrix(true, false);
		if (this.matrixAutoUpdate) this.updateMatrix();
		if (this.matrixWorldAutoUpdate === true) {
			if (this.parent === null) this.matrixWorld.copy(this.matrix);
			else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
		}
		if (updateChildren === true) {
			const children = this.children;
			for (let i = 0, l = children.length; i < l; i++) children[i].updateWorldMatrix(false, true);
		}
	}
	/**
	* Serializes the 3D object into JSON.
	*
	* @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
	* @return {Object} A JSON object representing the serialized 3D object.
	* @see {@link ObjectLoader#parse}
	*/
	toJSON(meta) {
		const isRootObject = meta === void 0 || typeof meta === "string";
		const output = {};
		if (isRootObject) {
			meta = {
				geometries: {},
				materials: {},
				textures: {},
				images: {},
				shapes: {},
				skeletons: {},
				animations: {},
				nodes: {}
			};
			output.metadata = {
				version: 4.7,
				type: "Object",
				generator: "Object3D.toJSON"
			};
		}
		const object = {};
		object.uuid = this.uuid;
		object.type = this.type;
		if (this.name !== "") object.name = this.name;
		if (this.castShadow === true) object.castShadow = true;
		if (this.receiveShadow === true) object.receiveShadow = true;
		if (this.visible === false) object.visible = false;
		if (this.frustumCulled === false) object.frustumCulled = false;
		if (this.renderOrder !== 0) object.renderOrder = this.renderOrder;
		if (this.static !== false) object.static = this.static;
		if (Object.keys(this.userData).length > 0) object.userData = this.userData;
		object.layers = this.layers.mask;
		object.matrix = this.matrix.toArray();
		object.up = this.up.toArray();
		if (this.pivot !== null) object.pivot = this.pivot.toArray();
		if (this.matrixAutoUpdate === false) object.matrixAutoUpdate = false;
		if (this.morphTargetDictionary !== void 0) object.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary);
		if (this.morphTargetInfluences !== void 0) object.morphTargetInfluences = this.morphTargetInfluences.slice();
		if (this.isInstancedMesh) {
			object.type = "InstancedMesh";
			object.count = this.count;
			object.instanceMatrix = this.instanceMatrix.toJSON();
			if (this.instanceColor !== null) object.instanceColor = this.instanceColor.toJSON();
		}
		if (this.isBatchedMesh) {
			object.type = "BatchedMesh";
			object.perObjectFrustumCulled = this.perObjectFrustumCulled;
			object.sortObjects = this.sortObjects;
			object.drawRanges = this._drawRanges;
			object.reservedRanges = this._reservedRanges;
			object.geometryInfo = this._geometryInfo.map((info) => ({
				...info,
				boundingBox: info.boundingBox ? info.boundingBox.toJSON() : void 0,
				boundingSphere: info.boundingSphere ? info.boundingSphere.toJSON() : void 0
			}));
			object.instanceInfo = this._instanceInfo.map((info) => ({ ...info }));
			object.availableInstanceIds = this._availableInstanceIds.slice();
			object.availableGeometryIds = this._availableGeometryIds.slice();
			object.nextIndexStart = this._nextIndexStart;
			object.nextVertexStart = this._nextVertexStart;
			object.geometryCount = this._geometryCount;
			object.maxInstanceCount = this._maxInstanceCount;
			object.maxVertexCount = this._maxVertexCount;
			object.maxIndexCount = this._maxIndexCount;
			object.geometryInitialized = this._geometryInitialized;
			object.matricesTexture = this._matricesTexture.toJSON(meta);
			object.indirectTexture = this._indirectTexture.toJSON(meta);
			if (this._colorsTexture !== null) object.colorsTexture = this._colorsTexture.toJSON(meta);
			if (this.boundingSphere !== null) object.boundingSphere = this.boundingSphere.toJSON();
			if (this.boundingBox !== null) object.boundingBox = this.boundingBox.toJSON();
		}
		function serialize(library, element) {
			if (library[element.uuid] === void 0) library[element.uuid] = element.toJSON(meta);
			return element.uuid;
		}
		if (this.isScene) {
			if (this.background) {
				if (this.background.isColor) object.background = this.background.toJSON();
				else if (this.background.isTexture) object.background = this.background.toJSON(meta).uuid;
			}
			if (this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true) object.environment = this.environment.toJSON(meta).uuid;
		} else if (this.isMesh || this.isLine || this.isPoints) {
			object.geometry = serialize(meta.geometries, this.geometry);
			const parameters = this.geometry.parameters;
			if (parameters !== void 0 && parameters.shapes !== void 0) {
				const shapes = parameters.shapes;
				if (Array.isArray(shapes)) for (let i = 0, l = shapes.length; i < l; i++) {
					const shape = shapes[i];
					serialize(meta.shapes, shape);
				}
				else serialize(meta.shapes, shapes);
			}
		}
		if (this.isSkinnedMesh) {
			object.bindMode = this.bindMode;
			object.bindMatrix = this.bindMatrix.toArray();
			if (this.skeleton !== void 0) {
				serialize(meta.skeletons, this.skeleton);
				object.skeleton = this.skeleton.uuid;
			}
		}
		if (this.material !== void 0) {
			if (Array.isArray(this.material)) {
				const uuids = [];
				for (let i = 0, l = this.material.length; i < l; i++) uuids.push(serialize(meta.materials, this.material[i]));
				object.material = uuids;
			} else object.material = serialize(meta.materials, this.material);
		}
		if (this.children.length > 0) {
			object.children = [];
			for (let i = 0; i < this.children.length; i++) object.children.push(this.children[i].toJSON(meta).object);
		}
		if (this.animations.length > 0) {
			object.animations = [];
			for (let i = 0; i < this.animations.length; i++) {
				const animation = this.animations[i];
				object.animations.push(serialize(meta.animations, animation));
			}
		}
		if (isRootObject) {
			const geometries = extractFromCache(meta.geometries);
			const materials = extractFromCache(meta.materials);
			const textures = extractFromCache(meta.textures);
			const images = extractFromCache(meta.images);
			const shapes = extractFromCache(meta.shapes);
			const skeletons = extractFromCache(meta.skeletons);
			const animations = extractFromCache(meta.animations);
			const nodes = extractFromCache(meta.nodes);
			if (geometries.length > 0) output.geometries = geometries;
			if (materials.length > 0) output.materials = materials;
			if (textures.length > 0) output.textures = textures;
			if (images.length > 0) output.images = images;
			if (shapes.length > 0) output.shapes = shapes;
			if (skeletons.length > 0) output.skeletons = skeletons;
			if (animations.length > 0) output.animations = animations;
			if (nodes.length > 0) output.nodes = nodes;
		}
		output.object = object;
		return output;
		function extractFromCache(cache) {
			const values = [];
			for (const key in cache) {
				const data = cache[key];
				delete data.metadata;
				values.push(data);
			}
			return values;
		}
	}
	/**
	* Returns a new 3D object with copied values from this instance.
	*
	* @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
	* @return {Object3D} A clone of this instance.
	*/
	clone(recursive) {
		return new this.constructor().copy(this, recursive);
	}
	/**
	* Copies the values of the given 3D object to this instance.
	*
	* @param {Object3D} source - The 3D object to copy.
	* @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
	* @return {Object3D} A reference to this instance.
	*/
	copy(source, recursive = true) {
		this.name = source.name;
		this.up.copy(source.up);
		this.position.copy(source.position);
		this.rotation.order = source.rotation.order;
		this.quaternion.copy(source.quaternion);
		this.scale.copy(source.scale);
		this.pivot = source.pivot !== null ? source.pivot.clone() : null;
		this.matrix.copy(source.matrix);
		this.matrixWorld.copy(source.matrixWorld);
		this.matrixAutoUpdate = source.matrixAutoUpdate;
		this.matrixWorldAutoUpdate = source.matrixWorldAutoUpdate;
		this.matrixWorldNeedsUpdate = source.matrixWorldNeedsUpdate;
		this.layers.mask = source.layers.mask;
		this.visible = source.visible;
		this.castShadow = source.castShadow;
		this.receiveShadow = source.receiveShadow;
		this.frustumCulled = source.frustumCulled;
		this.renderOrder = source.renderOrder;
		this.static = source.static;
		this.animations = source.animations.slice();
		this.userData = JSON.parse(JSON.stringify(source.userData));
		if (recursive === true) for (let i = 0; i < source.children.length; i++) {
			const child = source.children[i];
			this.add(child.clone());
		}
		return this;
	}
};
/**
* The default up direction for objects, also used as the default
* position for {@link DirectionalLight} and {@link HemisphereLight}.
*
* @static
* @type {Vector3}
* @default (0,1,0)
*/
Object3D.DEFAULT_UP = /*@__PURE__*/ new Vector3(0, 1, 0);
/**
* The default setting for {@link Object3D#matrixAutoUpdate} for
* newly created 3D objects.
*
* @static
* @type {boolean}
* @default true
*/
Object3D.DEFAULT_MATRIX_AUTO_UPDATE = true;
/**
* The default setting for {@link Object3D#matrixWorldAutoUpdate} for
* newly created 3D objects.
*
* @static
* @type {boolean}
* @default true
*/
Object3D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var _colorKeywords = {
	"aliceblue": 15792383,
	"antiquewhite": 16444375,
	"aqua": 65535,
	"aquamarine": 8388564,
	"azure": 15794175,
	"beige": 16119260,
	"bisque": 16770244,
	"black": 0,
	"blanchedalmond": 16772045,
	"blue": 255,
	"blueviolet": 9055202,
	"brown": 10824234,
	"burlywood": 14596231,
	"cadetblue": 6266528,
	"chartreuse": 8388352,
	"chocolate": 13789470,
	"coral": 16744272,
	"cornflowerblue": 6591981,
	"cornsilk": 16775388,
	"crimson": 14423100,
	"cyan": 65535,
	"darkblue": 139,
	"darkcyan": 35723,
	"darkgoldenrod": 12092939,
	"darkgray": 11119017,
	"darkgreen": 25600,
	"darkgrey": 11119017,
	"darkkhaki": 12433259,
	"darkmagenta": 9109643,
	"darkolivegreen": 5597999,
	"darkorange": 16747520,
	"darkorchid": 10040012,
	"darkred": 9109504,
	"darksalmon": 15308410,
	"darkseagreen": 9419919,
	"darkslateblue": 4734347,
	"darkslategray": 3100495,
	"darkslategrey": 3100495,
	"darkturquoise": 52945,
	"darkviolet": 9699539,
	"deeppink": 16716947,
	"deepskyblue": 49151,
	"dimgray": 6908265,
	"dimgrey": 6908265,
	"dodgerblue": 2003199,
	"firebrick": 11674146,
	"floralwhite": 16775920,
	"forestgreen": 2263842,
	"fuchsia": 16711935,
	"gainsboro": 14474460,
	"ghostwhite": 16316671,
	"gold": 16766720,
	"goldenrod": 14329120,
	"gray": 8421504,
	"green": 32768,
	"greenyellow": 11403055,
	"grey": 8421504,
	"honeydew": 15794160,
	"hotpink": 16738740,
	"indianred": 13458524,
	"indigo": 4915330,
	"ivory": 16777200,
	"khaki": 15787660,
	"lavender": 15132410,
	"lavenderblush": 16773365,
	"lawngreen": 8190976,
	"lemonchiffon": 16775885,
	"lightblue": 11393254,
	"lightcoral": 15761536,
	"lightcyan": 14745599,
	"lightgoldenrodyellow": 16448210,
	"lightgray": 13882323,
	"lightgreen": 9498256,
	"lightgrey": 13882323,
	"lightpink": 16758465,
	"lightsalmon": 16752762,
	"lightseagreen": 2142890,
	"lightskyblue": 8900346,
	"lightslategray": 7833753,
	"lightslategrey": 7833753,
	"lightsteelblue": 11584734,
	"lightyellow": 16777184,
	"lime": 65280,
	"limegreen": 3329330,
	"linen": 16445670,
	"magenta": 16711935,
	"maroon": 8388608,
	"mediumaquamarine": 6737322,
	"mediumblue": 205,
	"mediumorchid": 12211667,
	"mediumpurple": 9662683,
	"mediumseagreen": 3978097,
	"mediumslateblue": 8087790,
	"mediumspringgreen": 64154,
	"mediumturquoise": 4772300,
	"mediumvioletred": 13047173,
	"midnightblue": 1644912,
	"mintcream": 16121850,
	"mistyrose": 16770273,
	"moccasin": 16770229,
	"navajowhite": 16768685,
	"navy": 128,
	"oldlace": 16643558,
	"olive": 8421376,
	"olivedrab": 7048739,
	"orange": 16753920,
	"orangered": 16729344,
	"orchid": 14315734,
	"palegoldenrod": 15657130,
	"palegreen": 10025880,
	"paleturquoise": 11529966,
	"palevioletred": 14381203,
	"papayawhip": 16773077,
	"peachpuff": 16767673,
	"peru": 13468991,
	"pink": 16761035,
	"plum": 14524637,
	"powderblue": 11591910,
	"purple": 8388736,
	"rebeccapurple": 6697881,
	"red": 16711680,
	"rosybrown": 12357519,
	"royalblue": 4286945,
	"saddlebrown": 9127187,
	"salmon": 16416882,
	"sandybrown": 16032864,
	"seagreen": 3050327,
	"seashell": 16774638,
	"sienna": 10506797,
	"silver": 12632256,
	"skyblue": 8900331,
	"slateblue": 6970061,
	"slategray": 7372944,
	"slategrey": 7372944,
	"snow": 16775930,
	"springgreen": 65407,
	"steelblue": 4620980,
	"tan": 13808780,
	"teal": 32896,
	"thistle": 14204888,
	"tomato": 16737095,
	"turquoise": 4251856,
	"violet": 15631086,
	"wheat": 16113331,
	"white": 16777215,
	"whitesmoke": 16119285,
	"yellow": 16776960,
	"yellowgreen": 10145074
};
var _hslA = {
	h: 0,
	s: 0,
	l: 0
};
var _hslB = {
	h: 0,
	s: 0,
	l: 0
};
function hue2rgb(p, q, t) {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	if (t < 1 / 6) return p + (q - p) * 6 * t;
	if (t < 1 / 2) return q;
	if (t < 2 / 3) return p + (q - p) * 6 * (2 / 3 - t);
	return p;
}
/**
* A Color instance is represented by RGB components in the linear <i>working
* color space</i>, which defaults to `LinearSRGBColorSpace`. Inputs
* conventionally using `SRGBColorSpace` (such as hexadecimals and CSS
* strings) are converted to the working color space automatically.
*
* ```js
* // converted automatically from SRGBColorSpace to LinearSRGBColorSpace
* const color = new THREE.Color().setHex( 0x112233 );
* ```
* Source color spaces may be specified explicitly, to ensure correct conversions.
* ```js
* // assumed already LinearSRGBColorSpace; no conversion
* const color = new THREE.Color().setRGB( 0.5, 0.5, 0.5 );
*
* // converted explicitly from SRGBColorSpace to LinearSRGBColorSpace
* const color = new THREE.Color().setRGB( 0.5, 0.5, 0.5, SRGBColorSpace );
* ```
* If THREE.ColorManagement is disabled, no conversions occur. For details,
* see <i>Color management</i>. Iterating through a Color instance will yield
* its components (r, g, b) in the corresponding order. A Color can be initialised
* in any of the following ways:
* ```js
* //empty constructor - will default white
* const color1 = new THREE.Color();
*
* //Hexadecimal color (recommended)
* const color2 = new THREE.Color( 0xff0000 );
*
* //RGB string
* const color3 = new THREE.Color("rgb(255, 0, 0)");
* const color4 = new THREE.Color("rgb(100%, 0%, 0%)");
*
* //X11 color name - all 140 color names are supported.
* //Note the lack of CamelCase in the name
* const color5 = new THREE.Color( 'skyblue' );
* //HSL string
* const color6 = new THREE.Color("hsl(0, 100%, 50%)");
*
* //Separate RGB values between 0 and 1
* const color7 = new THREE.Color( 1, 0, 0 );
* ```
*/
var Color = class {
	/**
	* Constructs a new color.
	*
	* Note that standard method of specifying color in three.js is with a hexadecimal triplet,
	* and that method is used throughout the rest of the documentation.
	*
	* @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
	* not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
	* @param {number} [g] - The green component.
	* @param {number} [b] - The blue component.
	*/
	constructor(r, g, b) {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isColor = true;
		/**
		* The red component.
		*
		* @type {number}
		* @default 1
		*/
		this.r = 1;
		/**
		* The green component.
		*
		* @type {number}
		* @default 1
		*/
		this.g = 1;
		/**
		* The blue component.
		*
		* @type {number}
		* @default 1
		*/
		this.b = 1;
		return this.set(r, g, b);
	}
	/**
	* Sets the colors's components from the given values.
	*
	* @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
	* not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
	* @param {number} [g] - The green component.
	* @param {number} [b] - The blue component.
	* @return {Color} A reference to this color.
	*/
	set(r, g, b) {
		if (g === void 0 && b === void 0) {
			const value = r;
			if (value && value.isColor) this.copy(value);
			else if (typeof value === "number") this.setHex(value);
			else if (typeof value === "string") this.setStyle(value);
		} else this.setRGB(r, g, b);
		return this;
	}
	/**
	* Sets the colors's components to the given scalar value.
	*
	* @param {number} scalar - The scalar value.
	* @return {Color} A reference to this color.
	*/
	setScalar(scalar) {
		this.r = scalar;
		this.g = scalar;
		this.b = scalar;
		return this;
	}
	/**
	* Sets this color from a hexadecimal value.
	*
	* @param {number} hex - The hexadecimal value.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setHex(hex, colorSpace = SRGBColorSpace) {
		hex = Math.floor(hex);
		this.r = (hex >> 16 & 255) / 255;
		this.g = (hex >> 8 & 255) / 255;
		this.b = (hex & 255) / 255;
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from RGB values.
	*
	* @param {number} r - Red channel value between `0.0` and `1.0`.
	* @param {number} g - Green channel value between `0.0` and `1.0`.
	* @param {number} b - Blue channel value between `0.0` and `1.0`.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setRGB(r, g, b, colorSpace = ColorManagement.workingColorSpace) {
		this.r = r;
		this.g = g;
		this.b = b;
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from RGB values.
	*
	* @param {number} h - Hue value between `0.0` and `1.0`.
	* @param {number} s - Saturation value between `0.0` and `1.0`.
	* @param {number} l - Lightness value between `0.0` and `1.0`.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setHSL(h, s, l, colorSpace = ColorManagement.workingColorSpace) {
		h = euclideanModulo(h, 1);
		s = clamp(s, 0, 1);
		l = clamp(l, 0, 1);
		if (s === 0) this.r = this.g = this.b = l;
		else {
			const p = l <= .5 ? l * (1 + s) : l + s - l * s;
			const q = 2 * l - p;
			this.r = hue2rgb(q, p, h + 1 / 3);
			this.g = hue2rgb(q, p, h);
			this.b = hue2rgb(q, p, h - 1 / 3);
		}
		ColorManagement.colorSpaceToWorking(this, colorSpace);
		return this;
	}
	/**
	* Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
	* `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
	* any [X11 color name](https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart) -
	* all 140 color names are supported).
	*
	* @param {string} style - Color as a CSS-style string.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setStyle(style, colorSpace = SRGBColorSpace) {
		function handleAlpha(string) {
			if (string === void 0) return;
			if (parseFloat(string) < 1) warn("Color: Alpha component of " + style + " will be ignored.");
		}
		let m;
		if (m = /^(\w+)\(([^\)]*)\)/.exec(style)) {
			let color;
			const name = m[1];
			const components = m[2];
			switch (name) {
				case "rgb":
				case "rgba":
					if (color = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setRGB(Math.min(255, parseInt(color[1], 10)) / 255, Math.min(255, parseInt(color[2], 10)) / 255, Math.min(255, parseInt(color[3], 10)) / 255, colorSpace);
					}
					if (color = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setRGB(Math.min(100, parseInt(color[1], 10)) / 100, Math.min(100, parseInt(color[2], 10)) / 100, Math.min(100, parseInt(color[3], 10)) / 100, colorSpace);
					}
					break;
				case "hsl":
				case "hsla":
					if (color = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(components)) {
						handleAlpha(color[4]);
						return this.setHSL(parseFloat(color[1]) / 360, parseFloat(color[2]) / 100, parseFloat(color[3]) / 100, colorSpace);
					}
					break;
				default: warn("Color: Unknown color model " + style);
			}
		} else if (m = /^\#([A-Fa-f\d]+)$/.exec(style)) {
			const hex = m[1];
			const size = hex.length;
			if (size === 3) return this.setRGB(parseInt(hex.charAt(0), 16) / 15, parseInt(hex.charAt(1), 16) / 15, parseInt(hex.charAt(2), 16) / 15, colorSpace);
			else if (size === 6) return this.setHex(parseInt(hex, 16), colorSpace);
			else warn("Color: Invalid hex color " + style);
		} else if (style && style.length > 0) return this.setColorName(style, colorSpace);
		return this;
	}
	/**
	* Sets this color from a color name. Faster than {@link Color#setStyle} if
	* you don't need the other CSS-style formats.
	*
	* For convenience, the list of names is exposed in `Color.NAMES` as a hash.
	* ```js
	* Color.NAMES.aliceblue // returns 0xF0F8FF
	* ```
	*
	* @param {string} style - The color name.
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {Color} A reference to this color.
	*/
	setColorName(style, colorSpace = SRGBColorSpace) {
		const hex = _colorKeywords[style.toLowerCase()];
		if (hex !== void 0) this.setHex(hex, colorSpace);
		else warn("Color: Unknown color " + style);
		return this;
	}
	/**
	* Returns a new color with copied values from this instance.
	*
	* @return {Color} A clone of this instance.
	*/
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	/**
	* Copies the values of the given color to this instance.
	*
	* @param {Color} color - The color to copy.
	* @return {Color} A reference to this color.
	*/
	copy(color) {
		this.r = color.r;
		this.g = color.g;
		this.b = color.b;
		return this;
	}
	/**
	* Copies the given color into this color, and then converts this color from
	* `SRGBColorSpace` to `LinearSRGBColorSpace`.
	*
	* @param {Color} color - The color to copy/convert.
	* @return {Color} A reference to this color.
	*/
	copySRGBToLinear(color) {
		this.r = SRGBToLinear(color.r);
		this.g = SRGBToLinear(color.g);
		this.b = SRGBToLinear(color.b);
		return this;
	}
	/**
	* Copies the given color into this color, and then converts this color from
	* `LinearSRGBColorSpace` to `SRGBColorSpace`.
	*
	* @param {Color} color - The color to copy/convert.
	* @return {Color} A reference to this color.
	*/
	copyLinearToSRGB(color) {
		this.r = LinearToSRGB(color.r);
		this.g = LinearToSRGB(color.g);
		this.b = LinearToSRGB(color.b);
		return this;
	}
	/**
	* Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
	*
	* @return {Color} A reference to this color.
	*/
	convertSRGBToLinear() {
		this.copySRGBToLinear(this);
		return this;
	}
	/**
	* Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
	*
	* @return {Color} A reference to this color.
	*/
	convertLinearToSRGB() {
		this.copyLinearToSRGB(this);
		return this;
	}
	/**
	* Returns the hexadecimal value of this color.
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {number} The hexadecimal value.
	*/
	getHex(colorSpace = SRGBColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		return Math.round(clamp(_color.r * 255, 0, 255)) * 65536 + Math.round(clamp(_color.g * 255, 0, 255)) * 256 + Math.round(clamp(_color.b * 255, 0, 255));
	}
	/**
	* Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {string} The hexadecimal value as a string.
	*/
	getHexString(colorSpace = SRGBColorSpace) {
		return ("000000" + this.getHex(colorSpace).toString(16)).slice(-6);
	}
	/**
	* Converts the colors RGB values into the HSL format and stores them into the
	* given target object.
	*
	* @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {{h:number,s:number,l:number}} The HSL representation of this color.
	*/
	getHSL(target, colorSpace = ColorManagement.workingColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		const r = _color.r, g = _color.g, b = _color.b;
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		let hue, saturation;
		const lightness = (min + max) / 2;
		if (min === max) {
			hue = 0;
			saturation = 0;
		} else {
			const delta = max - min;
			saturation = lightness <= .5 ? delta / (max + min) : delta / (2 - max - min);
			switch (max) {
				case r:
					hue = (g - b) / delta + (g < b ? 6 : 0);
					break;
				case g:
					hue = (b - r) / delta + 2;
					break;
				case b: hue = (r - g) / delta + 4;
			}
			hue /= 6;
		}
		target.h = hue;
		target.s = saturation;
		target.l = lightness;
		return target;
	}
	/**
	* Returns the RGB values of this color and stores them into the given target object.
	*
	* @param {Color} target - The target color that is used to store the method's result.
	* @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
	* @return {Color} The RGB representation of this color.
	*/
	getRGB(target, colorSpace = ColorManagement.workingColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		target.r = _color.r;
		target.g = _color.g;
		target.b = _color.b;
		return target;
	}
	/**
	* Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
	*
	* @param {string} [colorSpace=SRGBColorSpace] - The color space.
	* @return {string} The CSS representation of this color.
	*/
	getStyle(colorSpace = SRGBColorSpace) {
		ColorManagement.workingToColorSpace(_color.copy(this), colorSpace);
		const r = _color.r, g = _color.g, b = _color.b;
		if (colorSpace !== "srgb") return `color(${colorSpace} ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)})`;
		return `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
	}
	/**
	* Adds the given HSL values to this color's values.
	* Internally, this converts the color's RGB values to HSL, adds HSL
	* and then converts the color back to RGB.
	*
	* @param {number} h - Hue value between `0.0` and `1.0`.
	* @param {number} s - Saturation value between `0.0` and `1.0`.
	* @param {number} l - Lightness value between `0.0` and `1.0`.
	* @return {Color} A reference to this color.
	*/
	offsetHSL(h, s, l) {
		this.getHSL(_hslA);
		return this.setHSL(_hslA.h + h, _hslA.s + s, _hslA.l + l);
	}
	/**
	* Adds the RGB values of the given color to the RGB values of this color.
	*
	* @param {Color} color - The color to add.
	* @return {Color} A reference to this color.
	*/
	add(color) {
		this.r += color.r;
		this.g += color.g;
		this.b += color.b;
		return this;
	}
	/**
	* Adds the RGB values of the given colors and stores the result in this instance.
	*
	* @param {Color} color1 - The first color.
	* @param {Color} color2 - The second color.
	* @return {Color} A reference to this color.
	*/
	addColors(color1, color2) {
		this.r = color1.r + color2.r;
		this.g = color1.g + color2.g;
		this.b = color1.b + color2.b;
		return this;
	}
	/**
	* Adds the given scalar value to the RGB values of this color.
	*
	* @param {number} s - The scalar to add.
	* @return {Color} A reference to this color.
	*/
	addScalar(s) {
		this.r += s;
		this.g += s;
		this.b += s;
		return this;
	}
	/**
	* Subtracts the RGB values of the given color from the RGB values of this color.
	*
	* @param {Color} color - The color to subtract.
	* @return {Color} A reference to this color.
	*/
	sub(color) {
		this.r = Math.max(0, this.r - color.r);
		this.g = Math.max(0, this.g - color.g);
		this.b = Math.max(0, this.b - color.b);
		return this;
	}
	/**
	* Multiplies the RGB values of the given color with the RGB values of this color.
	*
	* @param {Color} color - The color to multiply.
	* @return {Color} A reference to this color.
	*/
	multiply(color) {
		this.r *= color.r;
		this.g *= color.g;
		this.b *= color.b;
		return this;
	}
	/**
	* Multiplies the given scalar value with the RGB values of this color.
	*
	* @param {number} s - The scalar to multiply.
	* @return {Color} A reference to this color.
	*/
	multiplyScalar(s) {
		this.r *= s;
		this.g *= s;
		this.b *= s;
		return this;
	}
	/**
	* Linearly interpolates this color's RGB values toward the RGB values of the
	* given color. The alpha argument can be thought of as the ratio between
	* the two colors, where `0.0` is this color and `1.0` is the first argument.
	*
	* @param {Color} color - The color to converge on.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerp(color, alpha) {
		this.r += (color.r - this.r) * alpha;
		this.g += (color.g - this.g) * alpha;
		this.b += (color.b - this.b) * alpha;
		return this;
	}
	/**
	* Linearly interpolates between the given colors and stores the result in this instance.
	* The alpha argument can be thought of as the ratio between the two colors, where `0.0`
	* is the first and `1.0` is the second color.
	*
	* @param {Color} color1 - The first color.
	* @param {Color} color2 - The second color.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerpColors(color1, color2, alpha) {
		this.r = color1.r + (color2.r - color1.r) * alpha;
		this.g = color1.g + (color2.g - color1.g) * alpha;
		this.b = color1.b + (color2.b - color1.b) * alpha;
		return this;
	}
	/**
	* Linearly interpolates this color's HSL values toward the HSL values of the
	* given color. It differs from {@link Color#lerp} by not interpolating straight
	* from one color to the other, but instead going through all the hues in between
	* those two colors. The alpha argument can be thought of as the ratio between
	* the two colors, where 0.0 is this color and 1.0 is the first argument.
	*
	* @param {Color} color - The color to converge on.
	* @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
	* @return {Color} A reference to this color.
	*/
	lerpHSL(color, alpha) {
		this.getHSL(_hslA);
		color.getHSL(_hslB);
		const h = lerp(_hslA.h, _hslB.h, alpha);
		const s = lerp(_hslA.s, _hslB.s, alpha);
		const l = lerp(_hslA.l, _hslB.l, alpha);
		this.setHSL(h, s, l);
		return this;
	}
	/**
	* Sets the color's RGB components from the given 3D vector.
	*
	* @param {Vector3} v - The vector to set.
	* @return {Color} A reference to this color.
	*/
	setFromVector3(v) {
		this.r = v.x;
		this.g = v.y;
		this.b = v.z;
		return this;
	}
	/**
	* Transforms this color with the given 3x3 matrix.
	*
	* @param {Matrix3} m - The matrix.
	* @return {Color} A reference to this color.
	*/
	applyMatrix3(m) {
		const r = this.r, g = this.g, b = this.b;
		const e = m.elements;
		this.r = e[0] * r + e[3] * g + e[6] * b;
		this.g = e[1] * r + e[4] * g + e[7] * b;
		this.b = e[2] * r + e[5] * g + e[8] * b;
		return this;
	}
	/**
	* Returns `true` if this color is equal with the given one.
	*
	* @param {Color} c - The color to test for equality.
	* @return {boolean} Whether this bounding color is equal with the given one.
	*/
	equals(c) {
		return c.r === this.r && c.g === this.g && c.b === this.b;
	}
	/**
	* Sets this color's RGB components from the given array.
	*
	* @param {Array<number>} array - An array holding the RGB values.
	* @param {number} [offset=0] - The offset into the array.
	* @return {Color} A reference to this color.
	*/
	fromArray(array, offset = 0) {
		this.r = array[offset];
		this.g = array[offset + 1];
		this.b = array[offset + 2];
		return this;
	}
	/**
	* Writes the RGB components of this color to the given array. If no array is provided,
	* the method returns a new instance.
	*
	* @param {Array<number>} [array=[]] - The target array holding the color components.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Array<number>} The color components.
	*/
	toArray(array = [], offset = 0) {
		array[offset] = this.r;
		array[offset + 1] = this.g;
		array[offset + 2] = this.b;
		return array;
	}
	/**
	* Sets the components of this color from the given buffer attribute.
	*
	* @param {BufferAttribute} attribute - The buffer attribute holding color data.
	* @param {number} index - The index into the attribute.
	* @return {Color} A reference to this color.
	*/
	fromBufferAttribute(attribute, index) {
		this.r = attribute.getX(index);
		this.g = attribute.getY(index);
		this.b = attribute.getZ(index);
		return this;
	}
	/**
	* This methods defines the serialization result of this class. Returns the color
	* as a hexadecimal value.
	*
	* @return {number} The hexadecimal value.
	*/
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r;
		yield this.g;
		yield this.b;
	}
};
var _color = /*@__PURE__*/ new Color();
/**
* A dictionary with X11 color names.
*
* Note that multiple words such as Dark Orange become the string 'darkorange'.
*
* @static
* @type {Object}
*/
Color.NAMES = _colorKeywords;
var _tables = /*@__PURE__*/ _generateTables();
function _generateTables() {
	const buffer = /* @__PURE__ */ new ArrayBuffer(4);
	const floatView = new Float32Array(buffer);
	const uint32View = new Uint32Array(buffer);
	const baseTable = /* @__PURE__ */ new Uint32Array(512);
	const shiftTable = /* @__PURE__ */ new Uint32Array(512);
	for (let i = 0; i < 256; ++i) {
		const e = i - 127;
		if (e < -27) {
			baseTable[i] = 0;
			baseTable[i | 256] = 32768;
			shiftTable[i] = 24;
			shiftTable[i | 256] = 24;
		} else if (e < -14) {
			baseTable[i] = 1024 >> -e - 14;
			baseTable[i | 256] = 1024 >> -e - 14 | 32768;
			shiftTable[i] = -e - 1;
			shiftTable[i | 256] = -e - 1;
		} else if (e <= 15) {
			baseTable[i] = e + 15 << 10;
			baseTable[i | 256] = e + 15 << 10 | 32768;
			shiftTable[i] = 13;
			shiftTable[i | 256] = 13;
		} else if (e < 128) {
			baseTable[i] = 31744;
			baseTable[i | 256] = 64512;
			shiftTable[i] = 24;
			shiftTable[i | 256] = 24;
		} else {
			baseTable[i] = 31744;
			baseTable[i | 256] = 64512;
			shiftTable[i] = 13;
			shiftTable[i | 256] = 13;
		}
	}
	const mantissaTable = /* @__PURE__ */ new Uint32Array(2048);
	const exponentTable = /* @__PURE__ */ new Uint32Array(64);
	const offsetTable = /* @__PURE__ */ new Uint32Array(64);
	for (let i = 1; i < 1024; ++i) {
		let m = i << 13;
		let e = 0;
		while ((m & 8388608) === 0) {
			m <<= 1;
			e -= 8388608;
		}
		m &= -8388609;
		e += 947912704;
		mantissaTable[i] = m | e;
	}
	for (let i = 1024; i < 2048; ++i) mantissaTable[i] = 939524096 + (i - 1024 << 13);
	for (let i = 1; i < 31; ++i) exponentTable[i] = i << 23;
	exponentTable[31] = 1199570944;
	exponentTable[32] = 2147483648;
	for (let i = 33; i < 63; ++i) exponentTable[i] = 2147483648 + (i - 32 << 23);
	exponentTable[63] = 3347054592;
	for (let i = 1; i < 64; ++i) if (i !== 32) offsetTable[i] = 1024;
	return {
		floatView,
		uint32View,
		baseTable,
		shiftTable,
		mantissaTable,
		exponentTable,
		offsetTable
	};
}
/**
* Returns a half precision floating point value (FP16) from the given single
* precision floating point value (FP32).
*
* @param {number} val - A single precision floating point value.
* @return {number} The FP16 value.
*/
function toHalfFloat(val) {
	if (Math.abs(val) > 65504) warn("DataUtils.toHalfFloat(): Value out of range.");
	val = clamp(val, -65504, 65504);
	_tables.floatView[0] = val;
	const f = _tables.uint32View[0];
	const e = f >> 23 & 511;
	return _tables.baseTable[e] + ((f & 8388607) >> _tables.shiftTable[e]);
}
/**
* Returns a single precision floating point value (FP32) from the given half
* precision floating point value (FP16).
*
* @param {number} val - A half precision floating point value.
* @return {number} The FP32 value.
*/
function fromHalfFloat(val) {
	const m = val >> 10;
	_tables.uint32View[0] = _tables.mantissaTable[_tables.offsetTable[m] + (val & 1023)] + _tables.exponentTable[m];
	return _tables.floatView[0];
}
/**
* A class containing utility functions for data.
*
* @hideconstructor
*/
var DataUtils = class {
	/**
	* Returns a half precision floating point value (FP16) from the given single
	* precision floating point value (FP32).
	*
	* @param {number} val - A single precision floating point value.
	* @return {number} The FP16 value.
	*/
	static toHalfFloat(val) {
		return toHalfFloat(val);
	}
	/**
	* Returns a single precision floating point value (FP32) from the given half
	* precision floating point value (FP16).
	*
	* @param {number} val - A half precision floating point value.
	* @return {number} The FP32 value.
	*/
	static fromHalfFloat(val) {
		return fromHalfFloat(val);
	}
};
/**
* Creates a texture directly from raw buffer data.
*
* The interpretation of the data depends on type and format: If the type is
* `UnsignedByteType`, a `Uint8Array` will be useful for addressing the
* texel data. If the format is `RGBAFormat`, data needs four values for
* one texel; Red, Green, Blue and Alpha (typically the opacity).
*
* @augments Texture
*/
var DataTexture = class extends Texture {
	/**
	* Constructs a new data texture.
	*
	* @param {?TypedArray} [data=null] - The buffer data.
	* @param {number} [width=1] - The width of the texture.
	* @param {number} [height=1] - The height of the texture.
	* @param {number} [format=RGBAFormat] - The texture format.
	* @param {number} [type=UnsignedByteType] - The texture type.
	* @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
	* @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
	* @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
	* @param {number} [magFilter=NearestFilter] - The mag filter value.
	* @param {number} [minFilter=NearestFilter] - The min filter value.
	* @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
	* @param {string} [colorSpace=NoColorSpace] - The color space.
	*/
	constructor(data = null, width = 1, height = 1, format, type, mapping, wrapS, wrapT, magFilter = NearestFilter, minFilter = NearestFilter, anisotropy, colorSpace) {
		super(null, mapping, wrapS, wrapT, magFilter, minFilter, format, type, anisotropy, colorSpace);
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		this.isDataTexture = true;
		/**
		* The image definition of a data texture.
		*
		* @type {{data:TypedArray,width:number,height:number}}
		*/
		this.image = {
			data,
			width,
			height
		};
		/**
		* Whether to generate mipmaps (if possible) for a texture.
		*
		* Overwritten and set to `false` by default.
		*
		* @type {boolean}
		* @default false
		*/
		this.generateMipmaps = false;
		/**
		* If set to `true`, the texture is flipped along the vertical axis when
		* uploaded to the GPU.
		*
		* Overwritten and set to `false` by default.
		*
		* @type {boolean}
		* @default false
		*/
		this.flipY = false;
		/**
		* Specifies the alignment requirements for the start of each pixel row in memory.
		*
		* Overwritten and set to `1` by default.
		*
		* @type {boolean}
		* @default 1
		*/
		this.unpackAlignment = 1;
	}
};
/**
* Converts an array to a specific type.
*
* @param {TypedArray|Array} array - The array to convert.
* @param {TypedArray.constructor} type - The constructor of a typed array that defines the new type.
* @return {TypedArray} The converted array.
*/
function convertArray(array, type) {
	if (!array || array.constructor === type) return array;
	if (typeof type.BYTES_PER_ELEMENT === "number") return new type(array);
	return Array.prototype.slice.call(array);
}
/**
* Abstract base class of interpolants over parametric samples.
*
* The parameter domain is one dimensional, typically the time or a path
* along a curve defined by the data.
*
* The sample values can have any dimensionality and derived classes may
* apply special interpretations to the data.
*
* This class provides the interval seek in a Template Method, deferring
* the actual interpolation to derived classes.
*
* Time complexity is O(1) for linear access crossing at most two points
* and O(log N) for random access, where N is the number of positions.
*
* References: {@link http://www.oodesign.com/template-method-pattern.html}
*
* @abstract
*/
var Interpolant = class {
	/**
	* Constructs a new interpolant.
	*
	* @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		/**
		* The parameter positions.
		*
		* @type {TypedArray}
		*/
		this.parameterPositions = parameterPositions;
		/**
		* A cache index.
		*
		* @private
		* @type {number}
		* @default 0
		*/
		this._cachedIndex = 0;
		/**
		* The result buffer.
		*
		* @type {TypedArray}
		*/
		this.resultBuffer = resultBuffer !== void 0 ? resultBuffer : new sampleValues.constructor(sampleSize);
		/**
		* The sample values.
		*
		* @type {TypedArray}
		*/
		this.sampleValues = sampleValues;
		/**
		* The value size.
		*
		* @type {TypedArray}
		*/
		this.valueSize = sampleSize;
		/**
		* The interpolation settings.
		*
		* @type {?Object}
		* @default null
		*/
		this.settings = null;
		/**
		* The default settings object.
		*
		* @type {Object}
		*/
		this.DefaultSettings_ = {};
	}
	/**
	* Evaluate the interpolant at position `t`.
	*
	* @param {number} t - The interpolation factor.
	* @return {TypedArray} The result buffer.
	*/
	evaluate(t) {
		const pp = this.parameterPositions;
		let i1 = this._cachedIndex, t1 = pp[i1], t0 = pp[i1 - 1];
		validate_interval: {
			seek: {
				let right;
				linear_scan: {
					forward_scan: if (!(t < t1)) {
						for (let giveUpAt = i1 + 2;;) {
							if (t1 === void 0) {
								if (t < t0) break forward_scan;
								i1 = pp.length;
								this._cachedIndex = i1;
								return this.copySampleValue_(i1 - 1);
							}
							if (i1 === giveUpAt) break;
							t0 = t1;
							t1 = pp[++i1];
							if (t < t1) break seek;
						}
						right = pp.length;
						break linear_scan;
					}
					if (!(t >= t0)) {
						const t1global = pp[1];
						if (t < t1global) {
							i1 = 2;
							t0 = t1global;
						}
						for (let giveUpAt = i1 - 2;;) {
							if (t0 === void 0) {
								this._cachedIndex = 0;
								return this.copySampleValue_(0);
							}
							if (i1 === giveUpAt) break;
							t1 = t0;
							t0 = pp[--i1 - 1];
							if (t >= t0) break seek;
						}
						right = i1;
						i1 = 0;
						break linear_scan;
					}
					break validate_interval;
				}
				while (i1 < right) {
					const mid = i1 + right >>> 1;
					if (t < pp[mid]) right = mid;
					else i1 = mid + 1;
				}
				t1 = pp[i1];
				t0 = pp[i1 - 1];
				if (t0 === void 0) {
					this._cachedIndex = 0;
					return this.copySampleValue_(0);
				}
				if (t1 === void 0) {
					i1 = pp.length;
					this._cachedIndex = i1;
					return this.copySampleValue_(i1 - 1);
				}
			}
			this._cachedIndex = i1;
			this.intervalChanged_(i1, t0, t1);
		}
		return this.interpolate_(i1, t0, t, t1);
	}
	/**
	* Returns the interpolation settings.
	*
	* @return {Object} The interpolation settings.
	*/
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	/**
	* Copies a sample value to the result buffer.
	*
	* @param {number} index - An index into the sample value buffer.
	* @return {TypedArray} The result buffer.
	*/
	copySampleValue_(index) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset = index * stride;
		for (let i = 0; i !== stride; ++i) result[i] = values[offset + i];
		return result;
	}
	/**
	* Copies a sample value to the result buffer.
	*
	* @abstract
	* @param {number} i1 - An index into the sample value buffer.
	* @param {number} t0 - The previous interpolation factor.
	* @param {number} t - The current interpolation factor.
	* @param {number} t1 - The next interpolation factor.
	* @return {TypedArray} The result buffer.
	*/
	interpolate_() {
		throw new Error("call to abstract method");
	}
	/**
	* Optional method that is executed when the interval has changed.
	*
	* @param {number} i1 - An index into the sample value buffer.
	* @param {number} t0 - The previous interpolation factor.
	* @param {number} t - The current interpolation factor.
	*/
	intervalChanged_() {}
};
/**
* Fast and simple cubic spline interpolant.
*
* It was derived from a Hermitian construction setting the first derivative
* at each sample position to the linear slope between neighboring positions
* over their parameter interval.
*
* @augments Interpolant
*/
var CubicInterpolant = class extends Interpolant {
	/**
	* Constructs a new cubic interpolant.
	*
	* @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
		this._weightPrev = -0;
		this._offsetPrev = -0;
		this._weightNext = -0;
		this._offsetNext = -0;
		this.DefaultSettings_ = {
			endingStart: ZeroCurvatureEnding,
			endingEnd: ZeroCurvatureEnding
		};
	}
	intervalChanged_(i1, t0, t1) {
		const pp = this.parameterPositions;
		let iPrev = i1 - 2, iNext = i1 + 1, tPrev = pp[iPrev], tNext = pp[iNext];
		if (tPrev === void 0) switch (this.getSettings_().endingStart) {
			case ZeroSlopeEnding:
				iPrev = i1;
				tPrev = 2 * t0 - t1;
				break;
			case WrapAroundEnding:
				iPrev = pp.length - 2;
				tPrev = t0 + pp[iPrev] - pp[iPrev + 1];
				break;
			default:
				iPrev = i1;
				tPrev = t1;
		}
		if (tNext === void 0) switch (this.getSettings_().endingEnd) {
			case ZeroSlopeEnding:
				iNext = i1;
				tNext = 2 * t1 - t0;
				break;
			case WrapAroundEnding:
				iNext = 1;
				tNext = t1 + pp[1] - pp[0];
				break;
			default:
				iNext = i1 - 1;
				tNext = t0;
		}
		const halfDt = (t1 - t0) * .5, stride = this.valueSize;
		this._weightPrev = halfDt / (t0 - tPrev);
		this._weightNext = halfDt / (tNext - t1);
		this._offsetPrev = iPrev * stride;
		this._offsetNext = iNext * stride;
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, o1 = i1 * stride, o0 = o1 - stride, oP = this._offsetPrev, oN = this._offsetNext, wP = this._weightPrev, wN = this._weightNext, p = (t - t0) / (t1 - t0), pp = p * p, ppp = pp * p;
		const sP = -wP * ppp + 2 * wP * pp - wP * p;
		const s0 = (1 + wP) * ppp + (-1.5 - 2 * wP) * pp + (-.5 + wP) * p + 1;
		const s1 = (-1 - wN) * ppp + (1.5 + wN) * pp + .5 * p;
		const sN = wN * ppp - wN * pp;
		for (let i = 0; i !== stride; ++i) result[i] = sP * values[oP + i] + s0 * values[o0 + i] + s1 * values[o1 + i] + sN * values[oN + i];
		return result;
	}
};
/**
* A basic linear interpolant.
*
* @augments Interpolant
*/
var LinearInterpolant = class extends Interpolant {
	/**
	* Constructs a new linear interpolant.
	*
	* @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, offset1 = i1 * stride, offset0 = offset1 - stride, weight1 = (t - t0) / (t1 - t0), weight0 = 1 - weight1;
		for (let i = 0; i !== stride; ++i) result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
		return result;
	}
};
/**
* Interpolant that evaluates to the sample value at the position preceding
* the parameter.
*
* @augments Interpolant
*/
var DiscreteInterpolant = class extends Interpolant {
	/**
	* Constructs a new discrete interpolant.
	*
	* @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1) {
		return this.copySampleValue_(i1 - 1);
	}
};
/**
* A Bezier interpolant using cubic Bezier curves with 2D control points.
*
* This interpolant supports the COLLADA/Maya style of Bezier animation where
* each keyframe has explicit in/out tangent control points specified as
* 2D coordinates (time, value).
*
* The tangent data must be provided via the `settings` object:
* - `settings.inTangents`: Float32Array with [time, value] pairs per keyframe per component
* - `settings.outTangents`: Float32Array with [time, value] pairs per keyframe per component
*
* For a track with N keyframes and stride S:
* - Each tangent array has N * S * 2 values
* - Layout: [k0_c0_time, k0_c0_value, k0_c1_time, k0_c1_value, ..., k0_cS_time, k0_cS_value,
*            k1_c0_time, k1_c0_value, ...]
*
* @augments Interpolant
*/
var BezierInterpolant = class extends Interpolant {
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;
		const offset1 = i1 * stride;
		const offset0 = offset1 - stride;
		const settings = this.settings || this.DefaultSettings_;
		const inTangents = settings.inTangents;
		const outTangents = settings.outTangents;
		if (!inTangents || !outTangents) {
			const weight1 = (t - t0) / (t1 - t0);
			const weight0 = 1 - weight1;
			for (let i = 0; i !== stride; ++i) result[i] = values[offset0 + i] * weight0 + values[offset1 + i] * weight1;
			return result;
		}
		const tangentStride = stride * 2;
		const i0 = i1 - 1;
		for (let i = 0; i !== stride; ++i) {
			const v0 = values[offset0 + i];
			const v1 = values[offset1 + i];
			const outTangentOffset = i0 * tangentStride + i * 2;
			const c0x = outTangents[outTangentOffset];
			const c0y = outTangents[outTangentOffset + 1];
			const inTangentOffset = i1 * tangentStride + i * 2;
			const c1x = inTangents[inTangentOffset];
			const c1y = inTangents[inTangentOffset + 1];
			let s = (t - t0) / (t1 - t0);
			let s2, s3, oneMinusS, oneMinusS2, oneMinusS3;
			for (let iter = 0; iter < 8; iter++) {
				s2 = s * s;
				s3 = s2 * s;
				oneMinusS = 1 - s;
				oneMinusS2 = oneMinusS * oneMinusS;
				oneMinusS3 = oneMinusS2 * oneMinusS;
				const error = oneMinusS3 * t0 + 3 * oneMinusS2 * s * c0x + 3 * oneMinusS * s2 * c1x + s3 * t1 - t;
				if (Math.abs(error) < 1e-10) break;
				const dbx = 3 * oneMinusS2 * (c0x - t0) + 6 * oneMinusS * s * (c1x - c0x) + 3 * s2 * (t1 - c1x);
				if (Math.abs(dbx) < 1e-10) break;
				s = s - error / dbx;
				s = Math.max(0, Math.min(1, s));
			}
			result[i] = oneMinusS3 * v0 + 3 * oneMinusS2 * s * c0y + 3 * oneMinusS * s2 * c1y + s3 * v1;
		}
		return result;
	}
};
/**
* Represents a timed sequence of keyframes, which are composed of lists of
* times and related values, and which are used to animate a specific property
* of an object.
*/
var KeyframeTrack = class {
	/**
	* Constructs a new keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number|string|boolean>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		if (name === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
		if (times === void 0 || times.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + name);
		/**
		* The track's name can refer to morph targets or bones or
		* possibly other values within an animated object. See {@link PropertyBinding#parseTrackName}
		* for the forms of strings that can be parsed for property binding.
		*
		* @type {string}
		*/
		this.name = name;
		/**
		* The keyframe times.
		*
		* @type {Float32Array}
		*/
		this.times = convertArray(times, this.TimeBufferType);
		/**
		* The keyframe values.
		*
		* @type {Float32Array}
		*/
		this.values = convertArray(values, this.ValueBufferType);
		this.setInterpolation(interpolation || this.DefaultInterpolation);
	}
	/**
	* Converts the keyframe track to JSON.
	*
	* @static
	* @param {KeyframeTrack} track - The keyframe track to serialize.
	* @return {Object} The serialized keyframe track as JSON.
	*/
	static toJSON(track) {
		const trackType = track.constructor;
		let json;
		if (trackType.toJSON !== this.toJSON) json = trackType.toJSON(track);
		else {
			json = {
				"name": track.name,
				"times": convertArray(track.times, Array),
				"values": convertArray(track.values, Array)
			};
			const interpolation = track.getInterpolation();
			if (interpolation !== track.DefaultInterpolation) json.interpolation = interpolation;
		}
		json.type = track.ValueTypeName;
		return json;
	}
	/**
	* Factory method for creating a new discrete interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {DiscreteInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodDiscrete(result) {
		return new DiscreteInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new linear interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {LinearInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodLinear(result) {
		return new LinearInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new smooth interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {CubicInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodSmooth(result) {
		return new CubicInterpolant(this.times, this.values, this.getValueSize(), result);
	}
	/**
	* Factory method for creating a new Bezier interpolant.
	*
	* The Bezier interpolant requires tangent data to be set via the `settings` property
	* on the track before creating the interpolant. The settings should contain:
	* - `inTangents`: Float32Array with [time, value] pairs per keyframe per component
	* - `outTangents`: Float32Array with [time, value] pairs per keyframe per component
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {BezierInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodBezier(result) {
		const interpolant = new BezierInterpolant(this.times, this.values, this.getValueSize(), result);
		if (this.settings) interpolant.settings = this.settings;
		return interpolant;
	}
	/**
	* Defines the interpolation factor method for this keyframe track.
	*
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} interpolation - The interpolation type.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	setInterpolation(interpolation) {
		let factoryMethod;
		switch (interpolation) {
			case InterpolateDiscrete:
				factoryMethod = this.InterpolantFactoryMethodDiscrete;
				break;
			case InterpolateLinear:
				factoryMethod = this.InterpolantFactoryMethodLinear;
				break;
			case InterpolateSmooth:
				factoryMethod = this.InterpolantFactoryMethodSmooth;
				break;
			case InterpolateBezier: factoryMethod = this.InterpolantFactoryMethodBezier;
		}
		if (factoryMethod === void 0) {
			const message = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (interpolation !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw new Error(message);
			}
			warn("KeyframeTrack:", message);
			return this;
		}
		this.createInterpolant = factoryMethod;
		return this;
	}
	/**
	* Returns the current interpolation type.
	*
	* @return {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)} The interpolation type.
	*/
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return InterpolateDiscrete;
			case this.InterpolantFactoryMethodLinear: return InterpolateLinear;
			case this.InterpolantFactoryMethodSmooth: return InterpolateSmooth;
			case this.InterpolantFactoryMethodBezier: return InterpolateBezier;
		}
	}
	/**
	* Returns the value size.
	*
	* @return {number} The value size.
	*/
	getValueSize() {
		return this.values.length / this.times.length;
	}
	/**
	* Moves all keyframes either forward or backward in time.
	*
	* @param {number} timeOffset - The offset to move the time values.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	shift(timeOffset) {
		if (timeOffset !== 0) {
			const times = this.times;
			for (let i = 0, n = times.length; i !== n; ++i) times[i] += timeOffset;
		}
		return this;
	}
	/**
	* Scale all keyframe times by a factor (useful for frame - seconds conversions).
	*
	* @param {number} timeScale - The time scale.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	scale(timeScale) {
		if (timeScale !== 1) {
			const times = this.times;
			for (let i = 0, n = times.length; i !== n; ++i) times[i] *= timeScale;
		}
		return this;
	}
	/**
	* Removes keyframes before and after animation without changing any values within the defined time range.
	*
	* Note: The method does not shift around keys to the start of the track time, because for interpolated
	* keys this will change their values
	*
	* @param {number} startTime - The start time.
	* @param {number} endTime - The end time.
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	trim(startTime, endTime) {
		const times = this.times, nKeys = times.length;
		let from = 0, to = nKeys - 1;
		while (from !== nKeys && times[from] < startTime) ++from;
		while (to !== -1 && times[to] > endTime) --to;
		++to;
		if (from !== 0 || to !== nKeys) {
			if (from >= to) {
				to = Math.max(to, 1);
				from = to - 1;
			}
			const stride = this.getValueSize();
			this.times = times.slice(from, to);
			this.values = this.values.slice(from * stride, to * stride);
		}
		return this;
	}
	/**
	* Performs minimal validation on the keyframe track. Returns `true` if the values
	* are valid.
	*
	* @return {boolean} Whether the keyframes are valid or not.
	*/
	validate() {
		let valid = true;
		const valueSize = this.getValueSize();
		if (valueSize - Math.floor(valueSize) !== 0) {
			error("KeyframeTrack: Invalid value size in track.", this);
			valid = false;
		}
		const times = this.times, values = this.values, nKeys = times.length;
		if (nKeys === 0) {
			error("KeyframeTrack: Track is empty.", this);
			valid = false;
		}
		let prevTime = null;
		for (let i = 0; i !== nKeys; i++) {
			const currTime = times[i];
			if (typeof currTime === "number" && isNaN(currTime)) {
				error("KeyframeTrack: Time is not a valid number.", this, i, currTime);
				valid = false;
				break;
			}
			if (prevTime !== null && prevTime > currTime) {
				error("KeyframeTrack: Out of order keys.", this, i, currTime, prevTime);
				valid = false;
				break;
			}
			prevTime = currTime;
		}
		if (values !== void 0) {
			if (isTypedArray(values)) for (let i = 0, n = values.length; i !== n; ++i) {
				const value = values[i];
				if (isNaN(value)) {
					error("KeyframeTrack: Value is not a valid number.", this, i, value);
					valid = false;
					break;
				}
			}
		}
		return valid;
	}
	/**
	* Optimizes this keyframe track by removing equivalent sequential keys (which are
	* common in morph target sequences).
	*
	* @return {KeyframeTrack} A reference to this keyframe track.
	*/
	optimize() {
		const times = this.times.slice(), values = this.values.slice(), stride = this.getValueSize(), smoothInterpolation = this.getInterpolation() === InterpolateSmooth, lastIndex = times.length - 1;
		let writeIndex = 1;
		for (let i = 1; i < lastIndex; ++i) {
			let keep = false;
			const time = times[i];
			if (time !== times[i + 1] && (i !== 1 || time !== times[0])) {
				if (!smoothInterpolation) {
					const offset = i * stride, offsetP = offset - stride, offsetN = offset + stride;
					for (let j = 0; j !== stride; ++j) {
						const value = values[offset + j];
						if (value !== values[offsetP + j] || value !== values[offsetN + j]) {
							keep = true;
							break;
						}
					}
				} else keep = true;
			}
			if (keep) {
				if (i !== writeIndex) {
					times[writeIndex] = times[i];
					const readOffset = i * stride, writeOffset = writeIndex * stride;
					for (let j = 0; j !== stride; ++j) values[writeOffset + j] = values[readOffset + j];
				}
				++writeIndex;
			}
		}
		if (lastIndex > 0) {
			times[writeIndex] = times[lastIndex];
			for (let readOffset = lastIndex * stride, writeOffset = writeIndex * stride, j = 0; j !== stride; ++j) values[writeOffset + j] = values[readOffset + j];
			++writeIndex;
		}
		if (writeIndex !== times.length) {
			this.times = times.slice(0, writeIndex);
			this.values = values.slice(0, writeIndex * stride);
		} else {
			this.times = times;
			this.values = values;
		}
		return this;
	}
	/**
	* Returns a new keyframe track with copied values from this instance.
	*
	* @return {KeyframeTrack} A clone of this instance.
	*/
	clone() {
		const times = this.times.slice();
		const values = this.values.slice();
		const TypedKeyframeTrack = this.constructor;
		const track = new TypedKeyframeTrack(this.name, times, values);
		track.createInterpolant = this.createInterpolant;
		return track;
	}
};
/**
* The value type name.
*
* @type {string}
* @default ''
*/
KeyframeTrack.prototype.ValueTypeName = "";
/**
* The time buffer type of this keyframe track.
*
* @type {TypedArray|Array}
* @default Float32Array.constructor
*/
KeyframeTrack.prototype.TimeBufferType = Float32Array;
/**
* The value buffer type of this keyframe track.
*
* @type {TypedArray|Array}
* @default Float32Array.constructor
*/
KeyframeTrack.prototype.ValueBufferType = Float32Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth|InterpolateBezier)}
* @default InterpolateLinear
*/
KeyframeTrack.prototype.DefaultInterpolation = InterpolateLinear;
/**
* A track for boolean keyframe values.
*
* @augments KeyframeTrack
*/
var BooleanKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new boolean keyframe track.
	*
	* This keyframe track type has no `interpolation` parameter because the
	* interpolation is always discrete.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<boolean>} values - A list of keyframe values.
	*/
	constructor(name, times, values) {
		super(name, times, values);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'bool'
*/
BooleanKeyframeTrack.prototype.ValueTypeName = "bool";
/**
* The value buffer type of this keyframe track.
*
* @type {TypedArray|Array}
* @default Array.constructor
*/
BooleanKeyframeTrack.prototype.ValueBufferType = Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)}
* @default InterpolateDiscrete
*/
BooleanKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
BooleanKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for color keyframe values.
*
* @augments KeyframeTrack
*/
var ColorKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new color keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'color'
*/
ColorKeyframeTrack.prototype.ValueTypeName = "color";
/**
* A track for numeric keyframe values.
*
* @augments KeyframeTrack
*/
var NumberKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new number keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'number'
*/
NumberKeyframeTrack.prototype.ValueTypeName = "number";
/**
* Spherical linear unit quaternion interpolant.
*
* @augments Interpolant
*/
var QuaternionLinearInterpolant = class extends Interpolant {
	/**
	* Constructs a new SLERP interpolant.
	*
	* @param {TypedArray} parameterPositions - The parameter positions hold the interpolation factors.
	* @param {TypedArray} sampleValues - The sample values.
	* @param {number} sampleSize - The sample size
	* @param {TypedArray} [resultBuffer] - The result buffer.
	*/
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer, values = this.sampleValues, stride = this.valueSize, alpha = (t - t0) / (t1 - t0);
		let offset = i1 * stride;
		for (let end = offset + stride; offset !== end; offset += 4) Quaternion.slerpFlat(result, 0, values, offset - stride, values, offset, alpha);
		return result;
	}
};
/**
* A track for Quaternion keyframe values.
*
* @augments KeyframeTrack
*/
var QuaternionKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new Quaternion keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
	/**
	* Overwritten so the method returns Quaternion based interpolant.
	*
	* @static
	* @param {TypedArray} [result] - The result buffer.
	* @return {QuaternionLinearInterpolant} The new interpolant.
	*/
	InterpolantFactoryMethodLinear(result) {
		return new QuaternionLinearInterpolant(this.times, this.values, this.getValueSize(), result);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'quaternion'
*/
QuaternionKeyframeTrack.prototype.ValueTypeName = "quaternion";
QuaternionKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for string keyframe values.
*
* @augments KeyframeTrack
*/
var StringKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new string keyframe track.
	*
	* This keyframe track type has no `interpolation` parameter because the
	* interpolation is always discrete.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<string>} values - A list of keyframe values.
	*/
	constructor(name, times, values) {
		super(name, times, values);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'string'
*/
StringKeyframeTrack.prototype.ValueTypeName = "string";
/**
* The value buffer type of this keyframe track.
*
* @type {TypedArray|Array}
* @default Array.constructor
*/
StringKeyframeTrack.prototype.ValueBufferType = Array;
/**
* The default interpolation type of this keyframe track.
*
* @type {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)}
* @default InterpolateDiscrete
*/
StringKeyframeTrack.prototype.DefaultInterpolation = InterpolateDiscrete;
StringKeyframeTrack.prototype.InterpolantFactoryMethodLinear = void 0;
StringKeyframeTrack.prototype.InterpolantFactoryMethodSmooth = void 0;
/**
* A track for vector keyframe values.
*
* @augments KeyframeTrack
*/
var VectorKeyframeTrack = class extends KeyframeTrack {
	/**
	* Constructs a new vector keyframe track.
	*
	* @param {string} name - The keyframe track's name.
	* @param {Array<number>} times - A list of keyframe times.
	* @param {Array<number>} values - A list of keyframe values.
	* @param {(InterpolateLinear|InterpolateDiscrete|InterpolateSmooth)} [interpolation] - The interpolation type.
	*/
	constructor(name, times, values, interpolation) {
		super(name, times, values, interpolation);
	}
};
/**
* The value type name.
*
* @type {string}
* @default 'vector'
*/
VectorKeyframeTrack.prototype.ValueTypeName = "vector";
/**
* @class
* @classdesc A simple caching system, used internally by {@link FileLoader}.
* To enable caching across all loaders that use {@link FileLoader}, add `THREE.Cache.enabled = true.` once in your app.
* @hideconstructor
*/
var Cache = {
	/**
	* Whether caching is enabled or not.
	*
	* @static
	* @type {boolean}
	* @default false
	*/
	enabled: false,
	/**
	* A dictionary that holds cached files.
	*
	* @static
	* @type {Object<string,Object>}
	*/
	files: {},
	/**
	* Adds a cache entry with a key to reference the file. If this key already
	* holds a file, it is overwritten.
	*
	* @static
	* @param {string} key - The key to reference the cached file.
	* @param {Object} file -  The file to be cached.
	*/
	add: function(key, file) {
		if (this.enabled === false) return;
		if (isBlobURL(key)) return;
		this.files[key] = file;
	},
	/**
	* Gets the cached value for the given key.
	*
	* @static
	* @param {string} key - The key to reference the cached file.
	* @return {Object|undefined} The cached file. If the key does not exist `undefined` is returned.
	*/
	get: function(key) {
		if (this.enabled === false) return;
		if (isBlobURL(key)) return;
		return this.files[key];
	},
	/**
	* Removes the cached file associated with the given key.
	*
	* @static
	* @param {string} key - The key to reference the cached file.
	*/
	remove: function(key) {
		delete this.files[key];
	},
	/**
	* Remove all values from the cache.
	*
	* @static
	*/
	clear: function() {
		this.files = {};
	}
};
/**
* Returns true if the given cache key contains the blob: scheme.
*
* @private
* @param {string} key - The cache key.
* @return {boolean} Whether the given cache key contains the blob: scheme or not.
*/
function isBlobURL(key) {
	try {
		const urlString = key.slice(key.indexOf(":") + 1);
		return new URL(urlString).protocol === "blob:";
	} catch (e) {
		return false;
	}
}
/**
* Handles and keeps track of loaded and pending data. A default global
* instance of this class is created and used by loaders if not supplied
* manually.
*
* In general that should be sufficient, however there are times when it can
* be useful to have separate loaders - for example if you want to show
* separate loading bars for objects and textures.
*
* ```js
* const manager = new THREE.LoadingManager();
* manager.onLoad = () => console.log( 'Loading complete!' );
*
* const loader1 = new OBJLoader( manager );
* const loader2 = new ColladaLoader( manager );
* ```
*/
var LoadingManager = class {
	/**
	* Constructs a new loading manager.
	*
	* @param {Function} [onLoad] - Executes when all items have been loaded.
	* @param {Function} [onProgress] - Executes when single items have been loaded.
	* @param {Function} [onError] - Executes when an error occurs.
	*/
	constructor(onLoad, onProgress, onError) {
		const scope = this;
		let isLoading = false;
		let itemsLoaded = 0;
		let itemsTotal = 0;
		let urlModifier = void 0;
		const handlers = [];
		/**
		* Executes when an item starts loading.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onStart = void 0;
		/**
		* Executes when all items have been loaded.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onLoad = onLoad;
		/**
		* Executes when single items have been loaded.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onProgress = onProgress;
		/**
		* Executes when an error occurs.
		*
		* @type {Function|undefined}
		* @default undefined
		*/
		this.onError = onError;
		/**
		* Used for aborting ongoing requests in loaders using this manager.
		*
		* @private
		* @type {AbortController | null}
		*/
		this._abortController = null;
		/**
		* This should be called by any loader using the manager when the loader
		* starts loading an item.
		*
		* @param {string} url - The URL to load.
		*/
		this.itemStart = function(url) {
			itemsTotal++;
			if (isLoading === false) {
				if (scope.onStart !== void 0) scope.onStart(url, itemsLoaded, itemsTotal);
			}
			isLoading = true;
		};
		/**
		* This should be called by any loader using the manager when the loader
		* ended loading an item.
		*
		* @param {string} url - The URL of the loaded item.
		*/
		this.itemEnd = function(url) {
			itemsLoaded++;
			if (scope.onProgress !== void 0) scope.onProgress(url, itemsLoaded, itemsTotal);
			if (itemsLoaded === itemsTotal) {
				isLoading = false;
				if (scope.onLoad !== void 0) scope.onLoad();
			}
		};
		/**
		* This should be called by any loader using the manager when the loader
		* encounters an error when loading an item.
		*
		* @param {string} url - The URL of the item that produces an error.
		*/
		this.itemError = function(url) {
			if (scope.onError !== void 0) scope.onError(url);
		};
		/**
		* Given a URL, uses the URL modifier callback (if any) and returns a
		* resolved URL. If no URL modifier is set, returns the original URL.
		*
		* @param {string} url - The URL to load.
		* @return {string} The resolved URL.
		*/
		this.resolveURL = function(url) {
			if (urlModifier) return urlModifier(url);
			return url;
		};
		/**
		* If provided, the callback will be passed each resource URL before a
		* request is sent. The callback may return the original URL, or a new URL to
		* override loading behavior. This behavior can be used to load assets from
		* .ZIP files, drag-and-drop APIs, and Data URIs.
		*
		* ```js
		* const blobs = {'fish.gltf': blob1, 'diffuse.png': blob2, 'normal.png': blob3};
		*
		* const manager = new THREE.LoadingManager();
		*
		* // Initialize loading manager with URL callback.
		* const objectURLs = [];
		* manager.setURLModifier( ( url ) => {
		*
		* 	url = URL.createObjectURL( blobs[ url ] );
		* 	objectURLs.push( url );
		* 	return url;
		*
		* } );
		*
		* // Load as usual, then revoke the blob URLs.
		* const loader = new GLTFLoader( manager );
		* loader.load( 'fish.gltf', (gltf) => {
		*
		* 	scene.add( gltf.scene );
		* 	objectURLs.forEach( ( url ) => URL.revokeObjectURL( url ) );
		*
		* } );
		* ```
		*
		* @param {function(string):string} transform - URL modifier callback. Called with an URL and must return a resolved URL.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.setURLModifier = function(transform) {
			urlModifier = transform;
			return this;
		};
		/**
		* Registers a loader with the given regular expression. Can be used to
		* define what loader should be used in order to load specific files. A
		* typical use case is to overwrite the default loader for textures.
		*
		* ```js
		* // add handler for TGA textures
		* manager.addHandler( /\.tga$/i, new TGALoader() );
		* ```
		*
		* @param {string} regex - A regular expression.
		* @param {Loader} loader - A loader that should handle matched cases.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.addHandler = function(regex, loader) {
			handlers.push(regex, loader);
			return this;
		};
		/**
		* Removes the loader for the given regular expression.
		*
		* @param {string} regex - A regular expression.
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.removeHandler = function(regex) {
			const index = handlers.indexOf(regex);
			if (index !== -1) handlers.splice(index, 2);
			return this;
		};
		/**
		* Can be used to retrieve the registered loader for the given file path.
		*
		* @param {string} file - The file path.
		* @return {?Loader} The registered loader. Returns `null` if no loader was found.
		*/
		this.getHandler = function(file) {
			for (let i = 0, l = handlers.length; i < l; i += 2) {
				const regex = handlers[i];
				const loader = handlers[i + 1];
				if (regex.global) regex.lastIndex = 0;
				if (regex.test(file)) return loader;
			}
			return null;
		};
		/**
		* Can be used to abort ongoing loading requests in loaders using this manager.
		* The abort only works if the loaders implement {@link Loader#abort} and `AbortSignal.any()`
		* is supported in the browser.
		*
		* @return {LoadingManager} A reference to this loading manager.
		*/
		this.abort = function() {
			this.abortController.abort();
			this._abortController = null;
			return this;
		};
	}
	/**
	* Used for aborting ongoing requests in loaders using this manager.
	*
	* @type {AbortController}
	*/
	get abortController() {
		if (!this._abortController) this._abortController = new AbortController();
		return this._abortController;
	}
};
/**
* The global default loading manager.
*
* @constant
* @type {LoadingManager}
*/
var DefaultLoadingManager = /*@__PURE__*/ new LoadingManager();
/**
* Abstract base class for loaders.
*
* @abstract
*/
var Loader = class {
	/**
	* Constructs a new loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		/**
		* The loading manager.
		*
		* @type {LoadingManager}
		* @default DefaultLoadingManager
		*/
		this.manager = manager !== void 0 ? manager : DefaultLoadingManager;
		/**
		* The crossOrigin string to implement CORS for loading the url from a
		* different domain that allows CORS.
		*
		* @type {string}
		* @default 'anonymous'
		*/
		this.crossOrigin = "anonymous";
		/**
		* Whether the XMLHttpRequest uses credentials.
		*
		* @type {boolean}
		* @default false
		*/
		this.withCredentials = false;
		/**
		* The base path from which the asset will be loaded.
		*
		* @type {string}
		*/
		this.path = "";
		/**
		* The base path from which additional resources like textures will be loaded.
		*
		* @type {string}
		*/
		this.resourcePath = "";
		/**
		* The [request header](https://developer.mozilla.org/en-US/docs/Glossary/Request_header)
		* used in HTTP request.
		*
		* @type {Object<string, any>}
		*/
		this.requestHeader = {};
		if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	/**
	* This method needs to be implemented by all concrete loaders. It holds the
	* logic for loading assets from the backend.
	*
	* @abstract
	* @param {string} url - The path/URL of the file to be loaded.
	* @param {Function} onLoad - Executed when the loading process has been finished.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @param {onErrorCallback} [onError] - Executed when errors occur.
	*/
	load() {}
	/**
	* A async version of {@link Loader#load}.
	*
	* @param {string} url - The path/URL of the file to be loaded.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @return {Promise} A Promise that resolves when the asset has been loaded.
	*/
	loadAsync(url, onProgress) {
		const scope = this;
		return new Promise(function(resolve, reject) {
			scope.load(url, resolve, onProgress, reject);
		});
	}
	/**
	* This method needs to be implemented by all concrete loaders. It holds the
	* logic for parsing the asset into three.js entities.
	*
	* @abstract
	* @param {any} data - The data to parse.
	*/
	parse() {}
	/**
	* Sets the `crossOrigin` String to implement CORS for loading the URL
	* from a different domain that allows CORS.
	*
	* @param {string} crossOrigin - The `crossOrigin` value.
	* @return {Loader} A reference to this instance.
	*/
	setCrossOrigin(crossOrigin) {
		this.crossOrigin = crossOrigin;
		return this;
	}
	/**
	* Whether the XMLHttpRequest uses credentials such as cookies, authorization
	* headers or TLS client certificates, see [XMLHttpRequest.withCredentials](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/withCredentials).
	*
	* Note: This setting has no effect if you are loading files locally or from the same domain.
	*
	* @param {boolean} value - The `withCredentials` value.
	* @return {Loader} A reference to this instance.
	*/
	setWithCredentials(value) {
		this.withCredentials = value;
		return this;
	}
	/**
	* Sets the base path for the asset.
	*
	* @param {string} path - The base path.
	* @return {Loader} A reference to this instance.
	*/
	setPath(path) {
		this.path = path;
		return this;
	}
	/**
	* Sets the base path for dependent resources like textures.
	*
	* @param {string} resourcePath - The resource path.
	* @return {Loader} A reference to this instance.
	*/
	setResourcePath(resourcePath) {
		this.resourcePath = resourcePath;
		return this;
	}
	/**
	* Sets the given request header.
	*
	* @param {Object} requestHeader - A [request header](https://developer.mozilla.org/en-US/docs/Glossary/Request_header)
	* for configuring the HTTP request.
	* @return {Loader} A reference to this instance.
	*/
	setRequestHeader(requestHeader) {
		this.requestHeader = requestHeader;
		return this;
	}
	/**
	* This method can be implemented in loaders for aborting ongoing requests.
	*
	* @abstract
	* @return {Loader} A reference to this instance.
	*/
	abort() {
		return this;
	}
};
/**
* Callback for onProgress in loaders.
*
* @callback onProgressCallback
* @param {ProgressEvent} event - An instance of `ProgressEvent` that represents the current loading status.
*/
/**
* Callback for onError in loaders.
*
* @callback onErrorCallback
* @param {Error} error - The error which occurred during the loading process.
*/
/**
* The default material name that is used by loaders
* when creating materials for loaded 3D objects.
*
* Note: Not all loaders might honor this setting.
*
* @static
* @type {string}
* @default '__DEFAULT'
*/
Loader.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var loading = {};
var HttpError = class extends Error {
	constructor(message, response) {
		super(message);
		this.response = response;
	}
};
/**
* A low level class for loading resources with the Fetch API, used internally by
* most loaders. It can also be used directly to load any file type that does
* not have a loader.
*
* This loader supports caching. If you want to use it, add `THREE.Cache.enabled = true;`
* once to your application.
*
* ```js
* const loader = new THREE.FileLoader();
* const data = await loader.loadAsync( 'example.txt' );
* ```
*
* @augments Loader
*/
var FileLoader = class extends Loader {
	/**
	* Constructs a new file loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		super(manager);
		/**
		* The expected mime type. Valid values can be found
		* [here](https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString#mimetype)
		*
		* @type {string}
		*/
		this.mimeType = "";
		/**
		* The expected response type.
		*
		* @type {('arraybuffer'|'blob'|'document'|'json'|'')}
		* @default ''
		*/
		this.responseType = "";
		/**
		* Used for aborting requests.
		*
		* @private
		* @type {AbortController}
		*/
		this._abortController = new AbortController();
	}
	/**
	* Starts loading from the given URL and pass the loaded response to the `onLoad()` callback.
	*
	* @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
	* @param {function(any)} onLoad - Executed when the loading process has been finished.
	* @param {onProgressCallback} [onProgress] - Executed while the loading is in progress.
	* @param {onErrorCallback} [onError] - Executed when errors occur.
	*/
	load(url, onLoad, onProgress, onError) {
		if (url === void 0) url = "";
		if (this.path !== void 0) url = this.path + url;
		url = this.manager.resolveURL(url);
		const cached = Cache.get(`file:${url}`);
		if (cached !== void 0) {
			this.manager.itemStart(url);
			setTimeout(() => {
				if (onLoad) onLoad(cached);
				this.manager.itemEnd(url);
			}, 0);
			return;
		}
		if (loading[url] !== void 0) {
			loading[url].push({
				onLoad,
				onProgress,
				onError
			});
			return;
		}
		loading[url] = [];
		loading[url].push({
			onLoad,
			onProgress,
			onError
		});
		const req = new Request(url, {
			headers: new Headers(this.requestHeader),
			credentials: this.withCredentials ? "include" : "same-origin",
			signal: typeof AbortSignal.any === "function" ? AbortSignal.any([this._abortController.signal, this.manager.abortController.signal]) : this._abortController.signal
		});
		const mimeType = this.mimeType;
		const responseType = this.responseType;
		fetch(req).then((response) => {
			if (response.status === 200 || response.status === 0) {
				if (response.status === 0) warn("FileLoader: HTTP Status 0 received.");
				if (typeof ReadableStream === "undefined" || response.body === void 0 || response.body.getReader === void 0) return response;
				const callbacks = loading[url];
				const reader = response.body.getReader();
				const contentLength = response.headers.get("X-File-Size") || response.headers.get("Content-Length");
				const total = contentLength ? parseInt(contentLength) : 0;
				const lengthComputable = total !== 0;
				let loaded = 0;
				const stream = new ReadableStream({ start(controller) {
					readData();
					function readData() {
						reader.read().then(({ done, value }) => {
							if (done) controller.close();
							else {
								loaded += value.byteLength;
								const event = new ProgressEvent("progress", {
									lengthComputable,
									loaded,
									total
								});
								for (let i = 0, il = callbacks.length; i < il; i++) {
									const callback = callbacks[i];
									if (callback.onProgress) callback.onProgress(event);
								}
								controller.enqueue(value);
								readData();
							}
						}, (e) => {
							controller.error(e);
						});
					}
				} });
				return new Response(stream);
			} else throw new HttpError(`fetch for "${response.url}" responded with ${response.status}: ${response.statusText}`, response);
		}).then((response) => {
			switch (responseType) {
				case "arraybuffer": return response.arrayBuffer();
				case "blob": return response.blob();
				case "document": return response.text().then((text) => {
					return new DOMParser().parseFromString(text, mimeType);
				});
				case "json": return response.json();
				default: if (mimeType === "") return response.text();
				else {
					const exec = /charset="?([^;"\s]*)"?/i.exec(mimeType);
					const label = exec && exec[1] ? exec[1].toLowerCase() : void 0;
					const decoder = new TextDecoder(label);
					return response.arrayBuffer().then((ab) => decoder.decode(ab));
				}
			}
		}).then((data) => {
			Cache.add(`file:${url}`, data);
			const callbacks = loading[url];
			delete loading[url];
			for (let i = 0, il = callbacks.length; i < il; i++) {
				const callback = callbacks[i];
				if (callback.onLoad) callback.onLoad(data);
			}
		}).catch((err) => {
			const callbacks = loading[url];
			if (callbacks === void 0) {
				this.manager.itemError(url);
				throw err;
			}
			delete loading[url];
			for (let i = 0, il = callbacks.length; i < il; i++) {
				const callback = callbacks[i];
				if (callback.onError) callback.onError(err);
			}
			this.manager.itemError(url);
		}).finally(() => {
			this.manager.itemEnd(url);
		});
		this.manager.itemStart(url);
	}
	/**
	* Sets the expected response type.
	*
	* @param {('arraybuffer'|'blob'|'document'|'json'|'')} value - The response type.
	* @return {FileLoader} A reference to this file loader.
	*/
	setResponseType(value) {
		this.responseType = value;
		return this;
	}
	/**
	* Sets the expected mime type of the loaded file.
	*
	* @param {string} value - The mime type.
	* @return {FileLoader} A reference to this file loader.
	*/
	setMimeType(value) {
		this.mimeType = value;
		return this;
	}
	/**
	* Aborts ongoing fetch requests.
	*
	* @return {FileLoader} A reference to this instance.
	*/
	abort() {
		this._abortController.abort();
		this._abortController = new AbortController();
		return this;
	}
};
/**
* Abstract base class for loading binary texture formats RGBE, EXR or TGA.
* Textures are internally loaded via {@link FileLoader}.
*
* Derived classes have to implement the `parse()` method which holds the parsing
* for the respective format.
*
* @abstract
* @augments Loader
*/
var DataTextureLoader = class extends Loader {
	/**
	* Constructs a new data texture loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		super(manager);
	}
	/**
	* Starts loading from the given URL and passes the loaded data texture
	* to the `onLoad()` callback. The method also returns a new texture object which can
	* directly be used for material creation. If you do it this way, the texture
	* may pop up in your scene once the respective loading process is finished.
	*
	* @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
	* @param {function(DataTexture)} onLoad - Executed when the loading process has been finished.
	* @param {onProgressCallback} onProgress - Executed while the loading is in progress.
	* @param {onErrorCallback} onError - Executed when errors occur.
	* @return {DataTexture} The data texture.
	*/
	load(url, onLoad, onProgress, onError) {
		const scope = this;
		const texture = new DataTexture();
		const loader = new FileLoader(this.manager);
		loader.setResponseType("arraybuffer");
		loader.setRequestHeader(this.requestHeader);
		loader.setPath(this.path);
		loader.setWithCredentials(scope.withCredentials);
		loader.load(url, function(buffer) {
			let texData;
			try {
				texData = scope.parse(buffer);
			} catch (e) {
				if (onError !== void 0) onError(e);
				else error(e);
				return;
			}
			if (texData.image !== void 0) texture.image = texData.image;
			else if (texData.data !== void 0) {
				texture.image.width = texData.width;
				texture.image.height = texData.height;
				texture.image.data = texData.data;
			}
			texture.wrapS = texData.wrapS !== void 0 ? texData.wrapS : ClampToEdgeWrapping;
			texture.wrapT = texData.wrapT !== void 0 ? texData.wrapT : ClampToEdgeWrapping;
			texture.magFilter = texData.magFilter !== void 0 ? texData.magFilter : LinearFilter;
			texture.minFilter = texData.minFilter !== void 0 ? texData.minFilter : LinearFilter;
			texture.anisotropy = texData.anisotropy !== void 0 ? texData.anisotropy : 1;
			if (texData.colorSpace !== void 0) texture.colorSpace = texData.colorSpace;
			if (texData.flipY !== void 0) texture.flipY = texData.flipY;
			if (texData.format !== void 0) texture.format = texData.format;
			if (texData.type !== void 0) texture.type = texData.type;
			if (texData.mipmaps !== void 0) {
				texture.mipmaps = texData.mipmaps;
				texture.minFilter = LinearMipmapLinearFilter;
			}
			if (texData.mipmapCount === 1) texture.minFilter = LinearFilter;
			if (texData.generateMipmaps !== void 0) texture.generateMipmaps = texData.generateMipmaps;
			texture.needsUpdate = true;
			if (onLoad) onLoad(texture, texData);
		}, onProgress, onError);
		return texture;
	}
};
var _RESERVED_CHARS_RE = "\\[\\]\\.:\\/";
var _reservedRe = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g");
var _wordChar = "[^\\[\\]\\.:\\/]";
var _wordCharOrDot = "[^" + _RESERVED_CHARS_RE.replace("\\.", "") + "]";
var _directoryRe = /*@__PURE__*/ /((?:WC+[\/:])*)/.source.replace("WC", _wordChar);
var _nodeRe = /*@__PURE__*/ /(WCOD+)?/.source.replace("WCOD", _wordCharOrDot);
var _objectRe = /*@__PURE__*/ /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", _wordChar);
var _propertyRe = /*@__PURE__*/ /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", _wordChar);
var _trackRe = new RegExp("^" + _directoryRe + _nodeRe + _objectRe + _propertyRe + "$");
var _supportedObjectNames = [
	"material",
	"materials",
	"bones",
	"map"
];
var Composite = class {
	constructor(targetGroup, path, optionalParsedPath) {
		const parsedPath = optionalParsedPath || PropertyBinding.parseTrackName(path);
		this._targetGroup = targetGroup;
		this._bindings = targetGroup.subscribe_(path, parsedPath);
	}
	getValue(array, offset) {
		this.bind();
		const firstValidIndex = this._targetGroup.nCachedObjects_, binding = this._bindings[firstValidIndex];
		if (binding !== void 0) binding.getValue(array, offset);
	}
	setValue(array, offset) {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].setValue(array, offset);
	}
	bind() {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].bind();
	}
	unbind() {
		const bindings = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, n = bindings.length; i !== n; ++i) bindings[i].unbind();
	}
};
/**
* This holds a reference to a real property in the scene graph; used internally.
*/
var PropertyBinding = class PropertyBinding {
	/**
	* Constructs a new property binding.
	*
	* @param {Object} rootNode - The root node.
	* @param {string} path - The path.
	* @param {?Object} [parsedPath] - The parsed path.
	*/
	constructor(rootNode, path, parsedPath) {
		/**
		* The object path to the animated property.
		*
		* @type {string}
		*/
		this.path = path;
		/**
		* An object holding information about the path.
		*
		* @type {Object}
		*/
		this.parsedPath = parsedPath || PropertyBinding.parseTrackName(path);
		/**
		* The object owns the animated property.
		*
		* @type {?Object}
		*/
		this.node = PropertyBinding.findNode(rootNode, this.parsedPath.nodeName);
		/**
		* The root node.
		*
		* @type {Object3D|Skeleton}
		*/
		this.rootNode = rootNode;
		this.getValue = this._getValue_unbound;
		this.setValue = this._setValue_unbound;
	}
	/**
	* Factory method for creating a property binding from the given parameters.
	*
	* @static
	* @param {Object} root - The root node.
	* @param {string} path - The path.
	* @param {?Object} [parsedPath] - The parsed path.
	* @return {PropertyBinding|Composite} The created property binding or composite.
	*/
	static create(root, path, parsedPath) {
		if (!(root && root.isAnimationObjectGroup)) return new PropertyBinding(root, path, parsedPath);
		else return new PropertyBinding.Composite(root, path, parsedPath);
	}
	/**
	* Replaces spaces with underscores and removes unsupported characters from
	* node names, to ensure compatibility with parseTrackName().
	*
	* @param {string} name - Node name to be sanitized.
	* @return {string} The sanitized node name.
	*/
	static sanitizeNodeName(name) {
		return name.replace(/\s/g, "_").replace(_reservedRe, "");
	}
	/**
	* Parses the given track name (an object path to an animated property) and
	* returns an object with information about the path. Matches strings in the following forms:
	*
	* - nodeName.property
	* - nodeName.property[accessor]
	* - nodeName.material.property[accessor]
	* - uuid.property[accessor]
	* - uuid.objectName[objectIndex].propertyName[propertyIndex]
	* - parentName/nodeName.property
	* - parentName/parentName/nodeName.property[index]
	* - .bone[Armature.DEF_cog].position
	* - scene:helium_balloon_model:helium_balloon_model.position
	*
	* @static
	* @param {string} trackName - The track name to parse.
	* @return {Object} The parsed track name as an object.
	*/
	static parseTrackName(trackName) {
		const matches = _trackRe.exec(trackName);
		if (matches === null) throw new Error("PropertyBinding: Cannot parse trackName: " + trackName);
		const results = {
			nodeName: matches[2],
			objectName: matches[3],
			objectIndex: matches[4],
			propertyName: matches[5],
			propertyIndex: matches[6]
		};
		const lastDot = results.nodeName && results.nodeName.lastIndexOf(".");
		if (lastDot !== void 0 && lastDot !== -1) {
			const objectName = results.nodeName.substring(lastDot + 1);
			if (_supportedObjectNames.indexOf(objectName) !== -1) {
				results.nodeName = results.nodeName.substring(0, lastDot);
				results.objectName = objectName;
			}
		}
		if (results.propertyName === null || results.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + trackName);
		return results;
	}
	/**
	* Searches for a node in the hierarchy of the given root object by the given
	* node name.
	*
	* @static
	* @param {Object} root - The root object.
	* @param {string|number} nodeName - The name of the node.
	* @return {?Object} The found node. Returns `null` if no object was found.
	*/
	static findNode(root, nodeName) {
		if (nodeName === void 0 || nodeName === "" || nodeName === "." || nodeName === -1 || nodeName === root.name || nodeName === root.uuid) return root;
		if (root.skeleton) {
			const bone = root.skeleton.getBoneByName(nodeName);
			if (bone !== void 0) return bone;
		}
		if (root.children) {
			const searchNodeSubtree = function(children) {
				for (let i = 0; i < children.length; i++) {
					const childNode = children[i];
					if (childNode.name === nodeName || childNode.uuid === nodeName) return childNode;
					const result = searchNodeSubtree(childNode.children);
					if (result) return result;
				}
				return null;
			};
			const subTreeNode = searchNodeSubtree(root.children);
			if (subTreeNode) return subTreeNode;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(buffer, offset) {
		buffer[offset] = this.targetObject[this.propertyName];
	}
	_getValue_array(buffer, offset) {
		const source = this.resolvedProperty;
		for (let i = 0, n = source.length; i !== n; ++i) buffer[offset++] = source[i];
	}
	_getValue_arrayElement(buffer, offset) {
		buffer[offset] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(buffer, offset) {
		this.resolvedProperty.toArray(buffer, offset);
	}
	_setValue_direct(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
	}
	_setValue_direct_setNeedsUpdate(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
		this.targetObject.needsUpdate = true;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.targetObject[this.propertyName] = buffer[offset];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_array(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
	}
	_setValue_array_setNeedsUpdate(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
		this.targetObject.needsUpdate = true;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(buffer, offset) {
		const dest = this.resolvedProperty;
		for (let i = 0, n = dest.length; i !== n; ++i) dest[i] = buffer[offset++];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_arrayElement(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
	}
	_setValue_arrayElement_setNeedsUpdate(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
		this.targetObject.needsUpdate = true;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.resolvedProperty[this.propertyIndex] = buffer[offset];
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_setValue_fromArray(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
	}
	_setValue_fromArray_setNeedsUpdate(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
		this.targetObject.needsUpdate = true;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(buffer, offset) {
		this.resolvedProperty.fromArray(buffer, offset);
		this.targetObject.matrixWorldNeedsUpdate = true;
	}
	_getValue_unbound(targetArray, offset) {
		this.bind();
		this.getValue(targetArray, offset);
	}
	_setValue_unbound(sourceArray, offset) {
		this.bind();
		this.setValue(sourceArray, offset);
	}
	/**
	* Creates a getter / setter pair for the property tracked by this binding.
	*/
	bind() {
		let targetObject = this.node;
		const parsedPath = this.parsedPath;
		const objectName = parsedPath.objectName;
		const propertyName = parsedPath.propertyName;
		let propertyIndex = parsedPath.propertyIndex;
		if (!targetObject) {
			targetObject = PropertyBinding.findNode(this.rootNode, parsedPath.nodeName);
			this.node = targetObject;
		}
		this.getValue = this._getValue_unavailable;
		this.setValue = this._setValue_unavailable;
		if (!targetObject) {
			warn("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (objectName) {
			let objectIndex = parsedPath.objectIndex;
			switch (objectName) {
				case "materials":
					if (!targetObject.material) {
						error("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!targetObject.material.materials) {
						error("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					targetObject = targetObject.material.materials;
					break;
				case "bones":
					if (!targetObject.skeleton) {
						error("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					targetObject = targetObject.skeleton.bones;
					for (let i = 0; i < targetObject.length; i++) if (targetObject[i].name === objectIndex) {
						objectIndex = i;
						break;
					}
					break;
				case "map":
					if ("map" in targetObject) {
						targetObject = targetObject.map;
						break;
					}
					if (!targetObject.material) {
						error("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!targetObject.material.map) {
						error("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					targetObject = targetObject.material.map;
					break;
				default:
					if (targetObject[objectName] === void 0) {
						error("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					targetObject = targetObject[objectName];
			}
			if (objectIndex !== void 0) {
				if (targetObject[objectIndex] === void 0) {
					error("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, targetObject);
					return;
				}
				targetObject = targetObject[objectIndex];
			}
		}
		const nodeProperty = targetObject[propertyName];
		if (nodeProperty === void 0) {
			const nodeName = parsedPath.nodeName;
			error("PropertyBinding: Trying to update property for track: " + nodeName + "." + propertyName + " but it wasn't found.", targetObject);
			return;
		}
		let versioning = this.Versioning.None;
		this.targetObject = targetObject;
		if (targetObject.isMaterial === true) versioning = this.Versioning.NeedsUpdate;
		else if (targetObject.isObject3D === true) versioning = this.Versioning.MatrixWorldNeedsUpdate;
		let bindingType = this.BindingType.Direct;
		if (propertyIndex !== void 0) {
			if (propertyName === "morphTargetInfluences") {
				if (!targetObject.geometry) {
					error("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!targetObject.geometry.morphAttributes) {
					error("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				if (targetObject.morphTargetDictionary[propertyIndex] !== void 0) propertyIndex = targetObject.morphTargetDictionary[propertyIndex];
			}
			bindingType = this.BindingType.ArrayElement;
			this.resolvedProperty = nodeProperty;
			this.propertyIndex = propertyIndex;
		} else if (nodeProperty.fromArray !== void 0 && nodeProperty.toArray !== void 0) {
			bindingType = this.BindingType.HasFromToArray;
			this.resolvedProperty = nodeProperty;
		} else if (Array.isArray(nodeProperty)) {
			bindingType = this.BindingType.EntireArray;
			this.resolvedProperty = nodeProperty;
		} else this.propertyName = propertyName;
		this.getValue = this.GetterByBindingType[bindingType];
		this.setValue = this.SetterByBindingTypeAndVersioning[bindingType][versioning];
	}
	/**
	* Unbinds the property.
	*/
	unbind() {
		this.node = null;
		this.getValue = this._getValue_unbound;
		this.setValue = this._setValue_unbound;
	}
};
PropertyBinding.Composite = Composite;
PropertyBinding.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
};
PropertyBinding.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
};
PropertyBinding.prototype.GetterByBindingType = [
	PropertyBinding.prototype._getValue_direct,
	PropertyBinding.prototype._getValue_array,
	PropertyBinding.prototype._getValue_arrayElement,
	PropertyBinding.prototype._getValue_toArray
];
PropertyBinding.prototype.SetterByBindingTypeAndVersioning = [
	[
		PropertyBinding.prototype._setValue_direct,
		PropertyBinding.prototype._setValue_direct_setNeedsUpdate,
		PropertyBinding.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_array,
		PropertyBinding.prototype._setValue_array_setNeedsUpdate,
		PropertyBinding.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_arrayElement,
		PropertyBinding.prototype._setValue_arrayElement_setNeedsUpdate,
		PropertyBinding.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		PropertyBinding.prototype._setValue_fromArray,
		PropertyBinding.prototype._setValue_fromArray_setNeedsUpdate,
		PropertyBinding.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
(class Matrix2 {
	static {
		/**
		* This flag can be used for type testing.
		*
		* @type {boolean}
		* @readonly
		* @default true
		*/
		Matrix2.prototype.isMatrix2 = true;
	}
	/**
	* Constructs a new 2x2 matrix. The arguments are supposed to be
	* in row-major order. If no arguments are provided, the constructor
	* initializes the matrix as an identity matrix.
	*
	* @param {number} [n11] - 1-1 matrix element.
	* @param {number} [n12] - 1-2 matrix element.
	* @param {number} [n21] - 2-1 matrix element.
	* @param {number} [n22] - 2-2 matrix element.
	*/
	constructor(n11, n12, n21, n22) {
		/**
		* A column-major list of matrix values.
		*
		* @type {Array<number>}
		*/
		this.elements = [
			1,
			0,
			0,
			1
		];
		if (n11 !== void 0) this.set(n11, n12, n21, n22);
	}
	/**
	* Sets this matrix to the 2x2 identity matrix.
	*
	* @return {Matrix2} A reference to this matrix.
	*/
	identity() {
		this.set(1, 0, 0, 1);
		return this;
	}
	/**
	* Sets the elements of the matrix from the given array.
	*
	* @param {Array<number>} array - The matrix elements in column-major order.
	* @param {number} [offset=0] - Index of the first element in the array.
	* @return {Matrix2} A reference to this matrix.
	*/
	fromArray(array, offset = 0) {
		for (let i = 0; i < 4; i++) this.elements[i] = array[i + offset];
		return this;
	}
	/**
	* Sets the elements of the matrix.The arguments are supposed to be
	* in row-major order.
	*
	* @param {number} n11 - 1-1 matrix element.
	* @param {number} n12 - 1-2 matrix element.
	* @param {number} n21 - 2-1 matrix element.
	* @param {number} n22 - 2-2 matrix element.
	* @return {Matrix2} A reference to this matrix.
	*/
	set(n11, n12, n21, n22) {
		const te = this.elements;
		te[0] = n11;
		te[2] = n12;
		te[1] = n21;
		te[3] = n22;
		return this;
	}
});
if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "184" } }));
if (typeof window !== "undefined") {
	if (window.__THREE__) warn("WARNING: Multiple instances of Three.js being imported.");
	else window.__THREE__ = "184";
}
//#endregion
//#region node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/loaders/HDRLoader.js
/**
* A loader for the RGBE HDR texture format.
*
* ```js
* const loader = new HDRLoader();
* const envMap = await loader.loadAsync( 'textures/equirectangular/blouberg_sunrise_2_1k.hdr' );
* envMap.mapping = THREE.EquirectangularReflectionMapping;
*
* scene.environment = envMap;
* ```
*
* @augments DataTextureLoader
* @three_import import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
*/
var HDRLoader = class extends DataTextureLoader {
	/**
	* Constructs a new RGBE/HDR loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		super(manager);
		/**
		* The texture type.
		*
		* @type {(HalfFloatType|FloatType)}
		* @default HalfFloatType
		*/
		this.type = HalfFloatType;
	}
	/**
	* Parses the given RGBE texture data.
	*
	* @param {ArrayBuffer} buffer - The raw texture data.
	* @return {DataTextureLoader~TexData} An object representing the parsed texture data.
	*/
	parse(buffer) {
		const rgbe_read_error = 1, rgbe_write_error = 2, rgbe_format_error = 3, rgbe_memory_error = 4, rgbe_error = function(rgbe_error_code, msg) {
			switch (rgbe_error_code) {
				case rgbe_read_error: throw new Error("THREE.HDRLoader: Read Error: " + (msg || ""));
				case rgbe_write_error: throw new Error("THREE.HDRLoader: Write Error: " + (msg || ""));
				case rgbe_format_error: throw new Error("THREE.HDRLoader: Bad File Format: " + (msg || ""));
				default:
				case rgbe_memory_error: throw new Error("THREE.HDRLoader: Memory Error: " + (msg || ""));
			}
		}, RGBE_VALID_PROGRAMTYPE = 1, RGBE_VALID_FORMAT = 2, RGBE_VALID_DIMENSIONS = 4, NEWLINE = "\n", fgets = function(buffer, lineLimit, consume) {
			const chunkSize = 128;
			lineLimit = !lineLimit ? 1024 : lineLimit;
			let p = buffer.pos, i = -1, len = 0, s = "", chunk = String.fromCharCode.apply(null, new Uint16Array(buffer.subarray(p, p + chunkSize)));
			while (0 > (i = chunk.indexOf(NEWLINE)) && len < lineLimit && p < buffer.byteLength) {
				s += chunk;
				len += chunk.length;
				p += chunkSize;
				chunk = String.fromCharCode.apply(null, new Uint16Array(buffer.subarray(p, p + chunkSize)));
			}
			if (-1 < i) {
				if (false !== consume) buffer.pos += len + i + 1;
				return s + chunk.slice(0, i);
			}
			return false;
		}, RGBE_ReadHeader = function(buffer) {
			const magic_token_re = /^#\?(\S+)/, gamma_re = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/, exposure_re = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/, format_re = /^\s*FORMAT=(\S+)\s*$/, dimensions_re = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/, header = {
				valid: 0,
				string: "",
				comments: "",
				programtype: "RGBE",
				format: "",
				gamma: 1,
				exposure: 1,
				width: 0,
				height: 0
			};
			let line, match;
			if (buffer.pos >= buffer.byteLength || !(line = fgets(buffer))) rgbe_error(rgbe_read_error, "no header found");
			if (!(match = line.match(magic_token_re))) rgbe_error(rgbe_format_error, "bad initial token");
			header.valid |= RGBE_VALID_PROGRAMTYPE;
			header.programtype = match[1];
			header.string += line + "\n";
			while (true) {
				line = fgets(buffer);
				if (false === line) break;
				header.string += line + "\n";
				if ("#" === line.charAt(0)) {
					header.comments += line + "\n";
					continue;
				}
				if (match = line.match(gamma_re)) header.gamma = parseFloat(match[1]);
				if (match = line.match(exposure_re)) header.exposure = parseFloat(match[1]);
				if (match = line.match(format_re)) {
					header.valid |= RGBE_VALID_FORMAT;
					header.format = match[1];
				}
				if (match = line.match(dimensions_re)) {
					header.valid |= RGBE_VALID_DIMENSIONS;
					header.height = parseInt(match[1], 10);
					header.width = parseInt(match[2], 10);
				}
				if (header.valid & RGBE_VALID_FORMAT && header.valid & RGBE_VALID_DIMENSIONS) break;
			}
			if (!(header.valid & RGBE_VALID_FORMAT)) rgbe_error(rgbe_format_error, "missing format specifier");
			if (!(header.valid & RGBE_VALID_DIMENSIONS)) rgbe_error(rgbe_format_error, "missing image size specifier");
			return header;
		}, RGBE_ReadPixels_RLE = function(buffer, w, h) {
			const scanline_width = w;
			if (scanline_width < 8 || scanline_width > 32767 || 2 !== buffer[0] || 2 !== buffer[1] || buffer[2] & 128) return new Uint8Array(buffer);
			if (scanline_width !== (buffer[2] << 8 | buffer[3])) rgbe_error(rgbe_format_error, "wrong scanline width");
			const data_rgba = new Uint8Array(4 * w * h);
			if (!data_rgba.length) rgbe_error(rgbe_memory_error, "unable to allocate buffer space");
			let offset = 0, pos = 0;
			const ptr_end = 4 * scanline_width;
			const rgbeStart = /* @__PURE__ */ new Uint8Array(4);
			const scanline_buffer = new Uint8Array(ptr_end);
			let num_scanlines = h;
			while (num_scanlines > 0 && pos < buffer.byteLength) {
				if (pos + 4 > buffer.byteLength) rgbe_error(rgbe_read_error);
				rgbeStart[0] = buffer[pos++];
				rgbeStart[1] = buffer[pos++];
				rgbeStart[2] = buffer[pos++];
				rgbeStart[3] = buffer[pos++];
				if (2 != rgbeStart[0] || 2 != rgbeStart[1] || (rgbeStart[2] << 8 | rgbeStart[3]) != scanline_width) rgbe_error(rgbe_format_error, "bad rgbe scanline format");
				let ptr = 0, count;
				while (ptr < ptr_end && pos < buffer.byteLength) {
					count = buffer[pos++];
					const isEncodedRun = count > 128;
					if (isEncodedRun) count -= 128;
					if (0 === count || ptr + count > ptr_end) rgbe_error(rgbe_format_error, "bad scanline data");
					if (isEncodedRun) {
						const byteValue = buffer[pos++];
						for (let i = 0; i < count; i++) scanline_buffer[ptr++] = byteValue;
					} else {
						scanline_buffer.set(buffer.subarray(pos, pos + count), ptr);
						ptr += count;
						pos += count;
					}
				}
				const l = scanline_width;
				for (let i = 0; i < l; i++) {
					let off = 0;
					data_rgba[offset] = scanline_buffer[i + off];
					off += scanline_width;
					data_rgba[offset + 1] = scanline_buffer[i + off];
					off += scanline_width;
					data_rgba[offset + 2] = scanline_buffer[i + off];
					off += scanline_width;
					data_rgba[offset + 3] = scanline_buffer[i + off];
					offset += 4;
				}
				num_scanlines--;
			}
			return data_rgba;
		};
		const RGBEByteToRGBFloat = function(sourceArray, sourceOffset, destArray, destOffset) {
			const e = sourceArray[sourceOffset + 3];
			const scale = Math.pow(2, e - 128) / 255;
			destArray[destOffset + 0] = sourceArray[sourceOffset + 0] * scale;
			destArray[destOffset + 1] = sourceArray[sourceOffset + 1] * scale;
			destArray[destOffset + 2] = sourceArray[sourceOffset + 2] * scale;
			destArray[destOffset + 3] = 1;
		};
		const RGBEByteToRGBHalf = function(sourceArray, sourceOffset, destArray, destOffset) {
			const e = sourceArray[sourceOffset + 3];
			const scale = Math.pow(2, e - 128) / 255;
			destArray[destOffset + 0] = DataUtils.toHalfFloat(Math.min(sourceArray[sourceOffset + 0] * scale, 65504));
			destArray[destOffset + 1] = DataUtils.toHalfFloat(Math.min(sourceArray[sourceOffset + 1] * scale, 65504));
			destArray[destOffset + 2] = DataUtils.toHalfFloat(Math.min(sourceArray[sourceOffset + 2] * scale, 65504));
			destArray[destOffset + 3] = DataUtils.toHalfFloat(1);
		};
		const byteArray = new Uint8Array(buffer);
		byteArray.pos = 0;
		const rgbe_header_info = RGBE_ReadHeader(byteArray);
		const w = rgbe_header_info.width, h = rgbe_header_info.height, image_rgba_data = RGBE_ReadPixels_RLE(byteArray.subarray(byteArray.pos), w, h);
		let data, type;
		let numElements;
		switch (this.type) {
			case FloatType:
				numElements = image_rgba_data.length / 4;
				const floatArray = new Float32Array(numElements * 4);
				for (let j = 0; j < numElements; j++) RGBEByteToRGBFloat(image_rgba_data, j * 4, floatArray, j * 4);
				data = floatArray;
				type = FloatType;
				break;
			case HalfFloatType:
				numElements = image_rgba_data.length / 4;
				const halfArray = new Uint16Array(numElements * 4);
				for (let j = 0; j < numElements; j++) RGBEByteToRGBHalf(image_rgba_data, j * 4, halfArray, j * 4);
				data = halfArray;
				type = HalfFloatType;
				break;
			default: throw new Error("THREE.HDRLoader: Unsupported type: " + this.type);
		}
		return {
			width: w,
			height: h,
			data,
			header: rgbe_header_info.string,
			gamma: rgbe_header_info.gamma,
			exposure: rgbe_header_info.exposure,
			type
		};
	}
	/**
	* Sets the texture type.
	*
	* @param {(HalfFloatType|FloatType)} value - The texture type to set.
	* @return {HDRLoader} A reference to this loader.
	*/
	setDataType(value) {
		this.type = value;
		return this;
	}
	load(url, onLoad, onProgress, onError) {
		function onLoadCallback(texture, texData) {
			switch (texture.type) {
				case FloatType:
				case HalfFloatType:
					texture.colorSpace = LinearSRGBColorSpace;
					texture.minFilter = LinearFilter;
					texture.magFilter = LinearFilter;
					texture.generateMipmaps = false;
					texture.flipY = true;
			}
			if (onLoad) onLoad(texture, texData);
		}
		return super.load(url, onLoadCallback, onProgress, onError);
	}
};
//#endregion
//#region src/shaderlibrary/ShaderCanvas.ts
var coreIncludes = /* #__PURE__ */ Object.assign({
	"./includes/common.frag": common_default,
	"./includes/fragcoord.frag": fragcoord_default,
	"./includes/noise.frag": noise_default,
	"./includes/sdf3D.frag": sdf3D_default,
	"./includes/utils.frag": utils_default
});
var includeFiles = {};
/**
* How the engine's own includes are addressed outside the shader compiler: by
* the code panel's tabs and by the dev server's load/save endpoints. They live
* in the library package rather than in any project, so a repo-relative path
* would resolve against the host app and miss — the prefix is what tells the
* dev plugin to resolve against its own root instead.
*/
var CORE_INCLUDE_PREFIX = "@shaderlibrary/src/includes/";
/** Engine include sources, keyed by {@link CORE_INCLUDE_PREFIX} path. The
*  bundled copy, and so the fallback when no dev server is there to read the
*  file that is actually on disk. */
var coreIncludeSources = {};
function loadIncludesFromGlob(globMap) {
	for (const [path, content] of Object.entries(globMap)) {
		const filename = path.split("/").pop();
		includeFiles[`./includes/${filename}`] = content;
	}
}
/**
* Include files that belong to one sketch, as sketch id → basename → source.
* Looked up before {@link includeFiles}, so a sketch's own file wins over a
* shared include of the same name — and, more to the point, two sketches can
* hold files of the same name without one clobbering the other. That is what
* makes duplicating a multi-file sketch a matter of copying its folder.
*/
var sketchIncludeFiles = {};
loadIncludesFromGlob(coreIncludes);
for (const [path, content] of Object.entries(coreIncludes)) coreIncludeSources[`${CORE_INCLUDE_PREFIX}${path.split("/").pop()}`] = content;
/**
* Register additional include files from a project's includes folder.
* Called by main.ts for each discovered project.
*/
async function registerProjectIncludes(globLoaders) {
	const loadedIncludes = {};
	for (const [path, loader] of Object.entries(globLoaders)) loadedIncludes[path] = await loader();
	loadIncludesFromGlob(loadedIncludes);
}
/** Register a project's sketch-local includes, keyed by sketch id. */
async function registerSketchIncludes(bySketch) {
	for (const [sketchId, files] of Object.entries(bySketch)) {
		const target = sketchIncludeFiles[sketchId] ??= {};
		for (const [basename, loader] of Object.entries(files)) target[basename] = await loader();
	}
}
/**
* Rendering mode for a registered pass.
*   Single   — main() renders straight to the screen.
*   TwoPass  — main() renders into the pass FBO (u_pass_1 / u_pass_1_data),
*              then main_pass_two() composes the final output to the screen.
*/
var PassMode = /* @__PURE__ */ function(PassMode) {
	PassMode["Single"] = "single";
	PassMode["TwoPass"] = "two-pass";
	return PassMode;
}({});
/**
* ShaderCanvas — WebGL2 fullscreen quad renderer.
*
* Standard uniforms automatically provided every frame:
*   uniform float u_time;          // seconds since experiment start
*   uniform vec2  u_resolution;    // canvas size in pixels
*   uniform vec2  u_mouse;         // mouse/touch position, 0..1 normalized, origin bottom-left
*   uniform float u_aspect;        // width / height
*
* Add extra uniforms via setUniform(). Supported types: float, vec2, vec3, vec4, int.
*/
var ShaderCanvas = class {
	canvas;
	_gl;
	program = null;
	/** True once the shader program has been compiled and linked. */
	get isShaderReady() {
		return this.program !== null;
	}
	vao = null;
	/**
	* Uniform locations cached per program. `gl.getUniformLocation()` is a slow
	* synchronous driver round-trip, so we query each name once per program and
	* reuse it across frames. Keyed by program (locations are program-specific)
	* and stores `null` too, so missing uniforms aren't re-queried every draw.
	*/
	uniformCache = /* @__PURE__ */ new Map();
	pendingUniforms = /* @__PURE__ */ new Map();
	/** Expose the pending-uniforms map for read-only iteration (used by Tweaks
	*  to auto-discover runtime uniforms). */
	/** The value a uniform was last given, built-ins included. */
	getUniformValue(name) {
		return this.lastUniformValues.get(name);
	}
	getPendingUniforms() {
		return this.pendingUniforms;
	}
	/** The raw fragment shader source currently loaded, if any. */
	fragSource = "";
	/** Last value applied for each uniform — see applyUniform. */
	lastUniformValues = /* @__PURE__ */ new Map();
	/** The fragment source with all #include directives resolved. */
	resolvedSource = "";
	audioPlaying = true;
	followVideoClock = false;
	audioTransport = new AudioTransport();
	audioTextures = /* @__PURE__ */ new Map();
	combinedAudio = /* @__PURE__ */ new Map();
	demoMutedAudio = /* @__PURE__ */ new Set();
	demoAudioOverrides;
	demoAudioMix;
	additionalTextures = /* @__PURE__ */ new Map();
	/** In-flight setTexture() loads: sampler name → the url currently loading.
	*  Backs setTexture()'s dedup + last-request-wins supersession. */
	_pendingTextureLoads = /* @__PURE__ */ new Map();
	/** URLs whose image load failed. Never retried — see guard 4 in setTexture(). */
	_failedTextureUrls = /* @__PURE__ */ new Set();
	_textureSources = /* @__PURE__ */ new Map();
	_urlMedia = /* @__PURE__ */ new Map();
	_urlMediaAbort = /* @__PURE__ */ new Map();
	_urlMediaLoads = /* @__PURE__ */ new Map();
	_urlMediaGeneration = /* @__PURE__ */ new Map();
	_urlMediaSerial = 0;
	mediaPlaybackGeneration = 0;
	_urlMediaRefresh = /* @__PURE__ */ new Map();
	webcam;
	/** Cube map textures loaded from a URL and bound as samplerCube uniforms. */
	additionalCubeTextures = /* @__PURE__ */ new Map();
	cubeTexturePromise = Promise.resolve();
	/**
	* Builds a cubemap WebGLTexture from an equirectangular image URL. Injected by
	* a renderer extension. Until one is supplied, cube requests are deferred.
	*/
	equirectConverter = null;
	pendingCubeTextures = [];
	nextTextureUnit = 2;
	/**
	* Two 1×1 placeholder textures (one 2D, one cube) parked on two reserved,
	* never-otherwise-used texture units. Before every draw, EVERY sampler in the
	* program is first pointed at the placeholder unit matching its type; the real
	* binding loops then override the samplers we actually have. This makes any
	* sampler that hasn't been given a texture yet — a sketch's `u_texture*` while
	* its image is still loading, or `u_sky1` before the cubemap finishes building
	* — resolve to a valid, correctly-typed unit instead of falling back to the
	* default unit 0. Without it two failure modes appear on the first few frames:
	*   • unit 0 still holds a first-pass FBO attachment → the first-pass draw
	*     samples the target it renders into (WebGL "feedback loop" error), and
	*   • an unbound samplerCube and an unbound sampler2D both default to unit 0
	*     ("GL_INVALID_OPERATION: two textures of different types use the same
	*     sampler location").
	*/
	_dummyTexture = null;
	_dummyCubeTexture = null;
	_dummyUnits = null;
	/** Sampler uniforms per program: their location + whether they're a cube. */
	_samplerUniformCache = /* @__PURE__ */ new Map();
	getDummyTexture() {
		if (this._dummyTexture) return this._dummyTexture;
		const gl = this._gl;
		const tex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, tex);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([
			0,
			0,
			0,
			255
		]));
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		this._dummyTexture = tex;
		return tex;
	}
	getDummyCubeTexture() {
		if (this._dummyCubeTexture) return this._dummyCubeTexture;
		const gl = this._gl;
		const tex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_CUBE_MAP, tex);
		const px = new Uint8Array([
			0,
			0,
			0,
			255
		]);
		for (let f = 0; f < 6; f++) gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + f, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
		gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		this._dummyCubeTexture = tex;
		return tex;
	}
	/** The two reserved units for the placeholder textures: the top two fragment
	*  texture units, which the sketch/first-pass texture units (starting at 2,
	*  plus 10/11 for the first pass) never reach in practice. */
	getDummyUnits() {
		if (this._dummyUnits) return this._dummyUnits;
		const max = this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS);
		this._dummyUnits = {
			tex2D: max - 1,
			cube: max - 2
		};
		return this._dummyUnits;
	}
	/** Active sampler uniforms of a program (cached; cleared on shader reload). */
	getSamplerUniforms(program) {
		const cached = this._samplerUniformCache.get(program);
		if (cached) return cached;
		const gl = this._gl;
		const list = [];
		const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
		for (let i = 0; i < n; i++) {
			const info = gl.getActiveUniform(program, i);
			if (!info) continue;
			const isCube = info.type === gl.SAMPLER_CUBE || info.type === gl.SAMPLER_CUBE_SHADOW;
			const is2D = info.type === gl.SAMPLER_2D || info.type === gl.SAMPLER_2D_SHADOW;
			if (!isCube && !is2D) continue;
			const baseName = info.name.replace(/\[0\]$/, "");
			const loc = gl.getUniformLocation(program, baseName);
			if (!loc) continue;
			list.push({
				loc,
				isCube,
				size: info.size
			});
		}
		this._samplerUniformCache.set(program, list);
		return list;
	}
	/** Expose the WebGL2 context for advanced renderer extensions. */
	get webglContext() {
		return this._gl;
	}
	/**
	* Externally-managed textures bound as sampler2D uniforms during every draw call.
	* Added via setTextureGL(). The caller owns the texture lifecycle.
	*/
	externalTextures = /* @__PURE__ */ new Map();
	/**
	* Externally-managed CUBE map textures bound as samplerCube uniforms.
	* Same lifecycle as externalTextures, but bound as TEXTURE_CUBE_MAP.
	*/
	externalCubeTextures = /* @__PURE__ */ new Map();
	_resizeObserver = null;
	time = 0;
	playbackSettings = normalizeSketchPlayback();
	playbackFadeOverride = null;
	get playbackFade() {
		return this.playbackFadeOverride ?? sketchPlaybackFade(this.time, this.playbackSettings);
	}
	mouseX = .5;
	mouseY = .5;
	/** 1 while a pointer/mouse button is held down, 0 otherwise (uniform u_mouseButton). */
	mouseButton = 0;
	interaction = null;
	/** Cumulative drag offset in aspect-correct sketch coordinates, fed into u_drag. */
	dragX = 0;
	dragY = 0;
	scrollX = 0;
	scrollY = 0;
	zoomTowardsMouseX = 0;
	zoomTowardsMouseY = 0;
	zoomTowardsMouseScale = 1;
	fps = 0;
	simulateTilt = false;
	fixedPassResolution = null;
	maxResolution = 1920;
	/**
	* Per-pass render settings. Each pass has an `enabled` toggle (skip
	* processing entirely) and an absolute `downsample` factor (1 = full
	* resolution, 0.5 = half) applied to the base canvas size.
	*
	* Pass keys:
	*   main      — the main/first pass (renders main()).
	*   second    — the second pass (main_pass_two()), only in TwoPass mode.
	*   geoColor  — extension-provided geometry colour (+ normals).
	*   geoDepth  — extension-provided packed geometry depth.
	*   cubeColor — scene cubemap colour.
	*   cubeDepth — scene cubemap packed depth.
	*/
	passSettings = {
		main: {
			enabled: true,
			downsample: 1,
			mipmaps: false,
			capResolution: true
		},
		mainData: {
			enabled: true,
			downsample: 1,
			overrideResolution: false,
			mipmaps: false,
			capResolution: true
		},
		second: {
			enabled: true,
			downsample: 1,
			overrideResolution: false,
			mipmaps: false,
			capResolution: true
		},
		geoColor: {
			enabled: true,
			downsample: 1,
			overrideResolution: false,
			mipmaps: false
		},
		geoDepth: {
			enabled: true,
			downsample: 1,
			overrideResolution: false,
			mipmaps: false
		},
		geoNormals: {
			enabled: true,
			downsample: 1,
			overrideResolution: false,
			mipmaps: false
		},
		cubeColor: {
			enabled: true,
			downsample: 1,
			mipmaps: false
		},
		cubeDepth: {
			enabled: true,
			downsample: 1,
			overrideResolution: false,
			mipmaps: false
		}
	};
	/**
	* Effective downsample for a pass. Passes that don't override their
	* resolution inherit (recursively) the pass they follow: second→main,
	* geoColor→main, geoDepth→geoColor, cubeDepth→cubeColor.
	*/
	effectiveDownsample(key) {
		const s = this.passSettings[key];
		if (!s.overrideResolution) {
			if (key === "mainData") return this.effectiveDownsample("main");
			if (key === "second") return this.effectiveDownsample("main");
			if (key === "geoDepth") return this.effectiveDownsample("geoColor");
			if (key === "geoNormals") return this.effectiveDownsample("geoColor");
			if (key === "cubeDepth") return this.effectiveDownsample("cubeColor");
		}
		return s.downsample;
	}
	/**
	* The configurable passes available for the current experiment, in display
	* order, each carrying its label. The dev panel builds its per-pass config
	* folders from this list, so it always matches what the experiment uses.
	*/
	getPasses() {
		const passes = [{
			key: "main",
			label: this._pass?.colorLabel || "Main",
			follows: false
		}];
		if (this.hasSecondPass) passes.push({
			key: "mainData",
			label: this._pass?.dataLabel || "Main (Depth+Data)",
			follows: true
		}, {
			key: "second",
			label: this._pass?.screenLabel || "Second",
			follows: true
		});
		if (this.hasGeoPass) {
			const geo = this._pass?.geoPasses ?? [
				{
					key: "geoColor",
					label: "Geo (Color)"
				},
				{
					key: "geoDepth",
					label: "Geo (Depth)"
				},
				{
					key: "geoNormals",
					label: "Geo (Normals)"
				}
			];
			for (const g of geo) passes.push({
				key: g.key,
				label: g.label,
				follows: g.key !== "geoColor"
			});
		}
		if (this.hasGeoPassCubemap) passes.push({
			key: "cubeColor",
			label: "Cubemap Color",
			follows: false
		}, {
			key: "cubeDepth",
			label: "Cubemap Depth",
			follows: true
		});
		return passes;
	}
	/**
	* The textures viewable in the debug-view selector for the current
	* experiment, using the same labels as the pass config folders so the two
	* lists stay 1:1. "None" (0) is always first.
	*/
	getDebugViews() {
		const views = [{
			label: "None",
			mode: 0
		}];
		const modeByKey = {
			main: 1,
			mainData: 2,
			second: 3,
			geoColor: 4,
			geoDepth: 5,
			geoNormals: 6,
			cubeColor: 7,
			cubeDepth: 8
		};
		for (const p of this.getPasses()) {
			const mode = modeByKey[p.key];
			if (mode !== void 0) views.push({
				label: p.label,
				mode
			});
		}
		return views;
	}
	/** The pass whose output reaches the screen (drives the canvas resolution). */
	get screenPassKey() {
		return this.hasSecondPass ? "second" : "main";
	}
	/**
	* Multiplier applied to the on-screen canvas resolution. Derived from the
	* downsample of whichever pass terminates at the screen. Kept as an accessor
	* for backward compatibility with existing call sites.
	*/
	get pixelScale() {
		return this.effectiveDownsample(this.screenPassKey);
	}
	set pixelScale(value) {
		this.passSettings[this.screenPassKey].downsample = value;
	}
	/** Base canvas pixel size (device pixels, before any downsample). */
	basePixelSize() {
		if (this.captureSize) {
			const v = this.captureViewport;
			return this.limitResolution(Math.max(1, Math.round(v ? v.w : this.captureSize.width)), Math.max(1, Math.round(v ? v.h : this.captureSize.height)));
		}
		const dpr = window.devicePixelRatio || 1;
		return this.limitResolution(Math.max(1, this.canvas.clientWidth ? Math.floor(this.canvas.clientWidth * dpr) : this.canvas.width), Math.max(1, this.canvas.clientHeight ? Math.floor(this.canvas.clientHeight * dpr) : this.canvas.height));
	}
	limitResolution(width, height) {
		const scale = this.captureFullRes || this.maxResolution === null ? 1 : Math.min(1, this.maxResolution / Math.max(width, height));
		return {
			width: Math.max(1, Math.floor(width * scale)),
			height: Math.max(1, Math.floor(height * scale))
		};
	}
	/** Absolute device-pixel size for a given pass (base × its downsample). */
	passPixelSize(key) {
		const base = this.basePixelSize();
		const s = this.captureFullRes ? 1 : this.effectiveDownsample(key);
		let width = Math.max(1, Math.floor(base.width * s));
		let height = Math.max(1, Math.floor(base.height * s));
		if (!this.captureFullRes && this.fixedPassResolution !== null) {
			const aspectRatio = width / height;
			width = this.fixedPassResolution;
			height = Math.max(1, Math.floor(width / aspectRatio));
		}
		if (!this.captureFullRes) return this.limitResolution(width, height);
		return {
			width,
			height
		};
	}
	/** Rendering mode of the registered pass, set via attachPass(pass, mode). */
	_passMode = "single";
	secondPassProgram = null;
	/** True when the registered pass uses the two-pass (composite) pipeline. */
	get hasSecondPass() {
		return this._passMode === "two-pass";
	}
	/** When true, externally-managed geo pass textures (u_pass_geo_*) are
	*  bound during every draw call. Independent of the pass mode.
	*  The pass is rendered only when the active extension requests it. */
	useGeoPass = true;
	/** True when a geo pass is actually in use — i.e. an attached pass has
	*  registered geo textures. Used to decide whether
	*  to surface geo pass controls/debug views. */
	get hasGeoPass() {
		return Boolean(this._pass?.geoPasses?.length);
	}
	/** True when the current pass was configured with a scene cubemap. Tracks the
	*  config (set in setPass) rather than the lazily-bound cube texture, so the
	*  dev panel's pass list is stable from the moment the experiment loads — the
	*  cube texture itself only registers on the first render. */
	_cubemapConfigured = false;
	get hasGeoPassCubemap() {
		return this._cubemapConfigured;
	}
	/**
	* Debug view mode — overrides the screen output with a raw texture.
	*   0 = off (normal rendering)
	*   1 = First Pass (Color)
	*   2 = First Pass (Data)
	*   3 = Second Pass (Color) — same as 0
	*   4 = Geo Pass (Color)
	*   5 = Geo Pass (Depth)
	*   6 = Geo Pass (Normals)
	*   7 = Geo Pass (Cubemap Color)
	*   8 = Geo Pass (Cubemap Depth)
	*/
	debugView = 0;
	_debugCubeProgram = null;
	_debugProgram = null;
	/**
	* ShaderPass managed by the experiment.  When set, the two‑pass pipeline
	* renders into this pass's FBO and samples its textures.
	*/
	_pass = null;
	frameFeedback = false;
	_prevColorMipmaps = false;
	_prevDataMipmaps = false;
	/** In single-pass mode, the downsampled color texture (if downsample < 1). */
	_singlePassColor;
	/** The render pass owned by the canvas (geo + FBO), or null if none. */
	get geoPass() {
		return this._pass;
	}
	/**
	* Create and register the render pass for this experiment, selecting its
	* rendering mode. The canvas owns the pass and disposes it on teardown.
	*   PassMode.Single  — main() renders straight to the screen.
	*   PassMode.TwoPass — main() renders into the pass FBO, then
	*                      main_pass_two() composes the final output.
	*
	* Returns the created pass (also reachable via `canvas.geoPass`). Call this
	* BEFORE loadShader() so the second-pass program is built for the mode and
	* the geo textures survive the shader's texture reset.
	*/
	attachPass(pass, mode, cubemapConfigured = false) {
		this._pass?.dispose();
		this._pass = pass;
		this._passMode = mode;
		pass.setTextureUnits(this.nextTextureUnit++, this.nextTextureUnit++, this.nextTextureUnit++);
		pass.setFeedbackEnabled(this.frameFeedback);
		this._cubemapConfigured = cubemapConfigured;
		pass.setLabels(mode === "two-pass" ? "Main (Color)" : "Main", "Main (Depth+Data)", "Second");
		return pass;
	}
	/** Dispose & detach the current pass (call when tearing down an experiment). */
	clearPass() {
		this._pass?.dispose();
		this._pass = null;
		this._passMode = "single";
		this.frameFeedback = false;
		this._cubemapConfigured = false;
	}
	setFrameFeedback(value) {
		this.frameFeedback = value;
		this._pass?.setFeedbackEnabled(value);
	}
	resetFrameFeedback() {
		this._pass?.resetFeedback();
	}
	extParallel = null;
	pendingRecompile = null;
	/**
	* Optional callback fired when an async recompile succeeds.
	* The dev-panel Debug module uses this to clear previous errors.
	*/
	onRecompileSuccess = null;
	/**
	* Optional callback fired when an async recompile fails (link error).
	* The dev-panel Debug module hooks into this to surface errors in-viewport.
	*/
	onRecompileError = null;
	onTextureLoadError = null;
	/**
	* When true (dev only — set by main.ts), {@link pollGlError} checks
	* `gl.getError()` after each frame and reports the first GL error loudly.
	* These errors (framebuffer feedback loops, bad binds) otherwise only appear
	* as easily-missed Chromium console spam. gl.getError() stalls the pipeline,
	* so this stays off in production.
	*/
	debugCheckGlError = false;
	/** Fired (once per sketch) when {@link pollGlError} sees a GL error. */
	onGlError = null;
	/** Report each sketch's first GL error only; reset on shader load. */
	_glErrorReported = false;
	/** Expose the underlying canvas element for drag-physics normalisation. */
	get canvasEl() {
		return this.canvas;
	}
	readPixels() {
		const pixels = new Uint8Array(this.canvas.width * this.canvas.height * 4);
		this._gl.readPixels(0, 0, this.canvas.width, this.canvas.height, this._gl.RGBA, this._gl.UNSIGNED_BYTE, pixels);
		const row = this.canvas.width * 4;
		for (let y = 0; y < this.canvas.height / 2; y++) {
			const other = this.canvas.height - 1 - y;
			const top = pixels.slice(y * row, (y + 1) * row);
			pixels.copyWithin(y * row, other * row, (other + 1) * row);
			pixels.set(top, other * row);
		}
		return pixels;
	}
	constructor(canvas, options = {}) {
		this.canvas = canvas;
		const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: options.preserveDrawingBuffer ?? false });
		if (!gl) throw new Error("WebGL2 not supported");
		this._gl = gl;
		this.webcam = new Webcam(gl, () => this.nextTextureUnit++);
		this.extParallel = gl.getExtension("KHR_parallel_shader_compile") ?? null;
		this.setupQuad();
		this.resize();
		if (options.observeResize !== false) {
			this._resizeObserver = new ResizeObserver(() => this.resize());
			this._resizeObserver.observe(canvas);
		}
	}
	/**
	* Inject an equirect→cubemap converter. Any cube texture requested before
	* this was available is built now.
	*/
	setEquirectConverter(fn) {
		this.equirectConverter = fn;
		if (!fn) {
			this.additionalCubeTextures.clear();
			this.cubeTexturePromise = Promise.resolve();
			return;
		}
		const pending = this.pendingCubeTextures;
		this.pendingCubeTextures = [];
		for (const { uniformName, url } of pending) this.setTextureCube(uniformName, url);
	}
	/** Load an equirectangular image, convert it to a cube map, and bind it as a
	*  samplerCube uniform (e.g. "u_sky1"). */
	async setTextureCube(uniformName, url) {
		const existing = this.additionalCubeTextures.get(uniformName);
		if (existing && existing.url === url) return;
		if (!this.equirectConverter) {
			this.pendingCubeTextures = this.pendingCubeTextures.filter((p) => p.uniformName !== uniformName);
			this.pendingCubeTextures.push({
				uniformName,
				url
			});
			return;
		}
		const converter = this.equirectConverter;
		this.cubeTexturePromise = (async () => {
			try {
				const tex = await converter(url);
				if (!tex || this.equirectConverter !== converter) return;
				const prev = this.additionalCubeTextures.get(uniformName);
				const unit = prev ? prev.unit : this.nextTextureUnit++;
				this.additionalCubeTextures.set(uniformName, {
					texture: tex,
					unit,
					url
				});
			} catch (err) {
				console.warn(`Cube texture failed to load for ${uniformName} (${url}) — sampler left unbound.`, err);
			}
		})();
		await this.cubeTexturePromise;
	}
	async prepareResources(signal, progress) {
		const started = performance.now();
		let totalResources = 0;
		let completedResources = 0;
		let previousPending = null;
		let reported = 0;
		const report = (fraction) => {
			reported = Math.max(reported, fraction);
			progress?.(reported);
		};
		for (;;) {
			signal?.throwIfAborted();
			this.finalizePendingRecompile();
			this.webcam.update();
			const pending = this._pendingTextureLoads.size + this._urlMediaLoads.size + Number(!this.webcam.ready) + Number(!this.isShaderReady || !!this.pendingRecompile);
			if (previousPending === null) totalResources = Math.max(1, pending);
			else if (pending < previousPending) completedResources += previousPending - pending;
			else totalResources += pending - previousPending;
			previousPending = pending;
			report(.85 * completedResources / totalResources);
			if (!this.pendingRecompile && !this.isShaderReady) throw new Error("Shader compilation failed");
			if (this.isShaderReady && !this.pendingRecompile && this._pendingTextureLoads.size === 0 && this._urlMediaLoads.size === 0 && this.webcam.ready) break;
			if (performance.now() - started > 6e4) throw new Error("Timed out loading shader assets");
			await new Promise((resolve) => requestAnimationFrame(() => resolve()));
		}
		report(.85);
		await this.cubeTexturePromise;
		report(.9);
		await this.prepareUrlMedia(0);
		report(.95);
		signal?.throwIfAborted();
		const missing = this.getUnloadedRequestedTextures().filter((name) => this._textureSources.get(name) !== WEBCAM_TEXTURE_KEY);
		if (missing.length) throw new Error(`Could not load textures: ${missing.join(", ")}`);
		this.render();
		this._gl.finish();
		report(1);
	}
	dispose() {
		this._resizeObserver?.disconnect();
		this._resizeObserver = null;
		this.resetForLoad("");
		this.audioTransport.dispose();
		this.webcam.dispose();
		if (this._presentProgram) this._gl.deleteProgram(this._presentProgram);
		this._presentProgram = null;
		this.clearPass();
		this._singlePassColor?.dispose();
		this._singlePassColor = void 0;
		for (const program of [
			this._debugProgram,
			this._debugCubeProgram,
			this._cropBlitProgram,
			...this._debugFuncPrograms.values(),
			...this._graphPrograms.values(),
			...this._previewPrograms
		]) if (program) this._gl.deleteProgram(program);
		if (this._graphTarget) {
			this._gl.deleteTexture(this._graphTarget.texture);
			this._gl.deleteFramebuffer(this._graphTarget.framebuffer);
		}
		for (const texture of [this._dummyTexture, this._dummyCubeTexture]) if (texture) this._gl.deleteTexture(texture);
		if (this.vao) this._gl.deleteVertexArray(this.vao);
		this.vao = null;
		this._debugFuncPrograms.clear();
		this._graphPrograms.clear();
		this._previewPrograms.clear();
	}
	getCubeTexturesPromise() {
		return this.cubeTexturePromise;
	}
	/**
	* Register an externally-managed WebGL texture as a sampler2D uniform.
	* The texture must be in this ShaderCanvas's GL context.
	* Pass `null` to unregister. The caller owns creation and deletion.
	*/
	setTextureGL(uniformName, texture) {
		if (texture === null) {
			this.externalTextures.delete(uniformName);
			return;
		}
		const existing = this.externalTextures.get(uniformName);
		if (existing) {
			existing.texture = texture;
			return;
		}
		const unit = this.nextTextureUnit++;
		this.externalTextures.set(uniformName, {
			texture,
			unit
		});
	}
	/**
	* Register an externally-managed CUBE MAP texture as a samplerCube uniform.
	* The texture must be in this ShaderCanvas's GL context.
	* Pass `null` to unregister. The caller owns creation and deletion.
	*/
	setTextureGLCube(uniformName, texture) {
		if (texture === null) {
			this.externalCubeTextures.delete(uniformName);
			return;
		}
		const existing = this.externalCubeTextures.get(uniformName);
		if (existing) {
			existing.texture = texture;
			return;
		}
		const unit = this.nextTextureUnit++;
		this.externalCubeTextures.set(uniformName, {
			texture,
			unit
		});
	}
	setAudioTextureSource(uniformName, key, settings) {
		const refresh = getTextureUrlRefresh(uniformName);
		const existing = this.audioTextures.get(uniformName);
		if (existing?.key === key && existing.refresh === refresh) {
			existing.settings = settings;
			return;
		}
		this.audioTextures.get(uniformName)?.dispose();
		const source = new AudioTextureSource(uniformName, key, refresh, settings, this.audioTransport);
		this.audioTextures.set(uniformName, source);
		source.setClipMuted(this.demoMutedAudio.has(uniformName));
		setTextureUrlFailure(uniformName);
		const gl = this._gl;
		let entry = this.additionalTextures.get(uniformName);
		if (!entry) {
			const texture = gl.createTexture();
			if (!texture) return;
			entry = {
				texture,
				unit: this.nextTextureUnit++,
				url: key
			};
			this.additionalTextures.set(uniformName, entry);
		}
		entry.url = key;
		gl.bindTexture(gl.TEXTURE_2D, entry.texture);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 512, 2, 0, gl.RGBA, gl.FLOAT, source.update(this.time, this.audioPlaying));
		if (key && key !== "microphone") source.start();
	}
	setTextureSource(uniformName, key, colorSpace) {
		if (MIXED_AUDIO_UNIFORMS.some((name) => name === uniformName)) return;
		if (uniformName.startsWith("u_audio_")) {
			this.setAudioTextureSource(uniformName, key, audioSettings(key));
			return;
		}
		const refresh = getTextureUrlRefresh(uniformName);
		const forceRefresh = this._urlMediaRefresh.has(uniformName) && this._urlMediaRefresh.get(uniformName) !== refresh;
		const isUrl = /^(https?:|data:|blob:)/i.test(key);
		if (this._textureSources.get(uniformName) === key && (!isUrl || this._urlMediaRefresh.get(uniformName) === refresh)) {
			if (key === "webcam") this.webcam.activate(uniformName);
			return;
		}
		this._urlMediaAbort.get(uniformName)?.abort();
		this._urlMediaAbort.delete(uniformName);
		this._urlMedia.get(uniformName)?.dispose();
		this._urlMedia.delete(uniformName);
		this._urlMediaLoads.delete(uniformName);
		const generation = ++this._urlMediaSerial;
		this._urlMediaGeneration.set(uniformName, generation);
		this._pendingTextureLoads.delete(uniformName);
		this._textureSources.set(uniformName, key);
		this._urlMediaRefresh.set(uniformName, refresh);
		setTextureUrlFailure(uniformName);
		if (isUrl && /\.hdr(?:$|[?#])/i.test(key)) {
			this.webcam.deactivate(uniformName);
			this.setTexture(uniformName, key, colorSpace);
			return;
		}
		if (isUrl) {
			this.webcam.deactivate(uniformName);
			const controller = new AbortController();
			this._urlMediaAbort.set(uniformName, controller);
			const pending = loadUrlMedia(key, forceRefresh, controller.signal).then((media) => {
				if (this._urlMediaGeneration.get(uniformName) !== generation || this._textureSources.get(uniformName) !== key) {
					media.dispose();
					return;
				}
				const gl = this._gl;
				if (gl.isContextLost()) {
					media.dispose();
					return;
				}
				const texture = gl.createTexture();
				if (!texture) {
					media.dispose();
					setTextureUrlFailure(uniformName, key);
					return;
				}
				const existing = this.additionalTextures.get(uniformName);
				media.update(this.time);
				const flipY = gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL);
				gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
				gl.bindTexture(gl.TEXTURE_2D, texture);
				try {
					gl.texImage2D(gl.TEXTURE_2D, 0, colorSpace === "srgb" ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, media.frame);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
					gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
					gl.generateMipmap(gl.TEXTURE_2D);
				} catch {
					gl.deleteTexture(texture);
					media.dispose();
					setTextureUrlFailure(uniformName, key);
					return;
				} finally {
					gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipY);
				}
				if (existing) gl.deleteTexture(existing.texture);
				this.additionalTextures.set(uniformName, {
					texture,
					unit: existing ? existing.unit : this.nextTextureUnit++,
					url: key,
					colorSpace
				});
				this._urlMedia.set(uniformName, media);
				rememberRecentTextureUrl(key);
				syncUrlMediaPreview(uniformName, media.frame, true);
			}).catch(() => {
				if (this._urlMediaGeneration.get(uniformName) === generation && this._textureSources.get(uniformName) === key) {
					setTextureUrlFailure(uniformName, key);
					this.onTextureLoadError?.(uniformName, key);
				}
			}).finally(() => {
				if (this._urlMediaLoads.get(uniformName) === pending) this._urlMediaLoads.delete(uniformName);
				if (this._urlMediaAbort.get(uniformName) === controller) this._urlMediaAbort.delete(uniformName);
			});
			this._urlMediaLoads.set(uniformName, pending);
			return;
		}
		if (key === "webcam") {
			this.webcam.activate(uniformName);
			this.setTexture(uniformName, NO_WEBCAM_URL);
			return;
		}
		this.webcam.deactivate(uniformName);
		splatSpriteUrl(key).then(async (url) => {
			if (this._textureSources.get(uniformName) !== key) return;
			const libraryColorSpace = textureColorSpace(key);
			const thumbnail = previewUrl(key);
			if (thumbnail !== url) {
				await this.setTexture(uniformName, thumbnail, libraryColorSpace);
				if (this._textureSources.get(uniformName) !== key) return;
			}
			await this.setTexture(uniformName, url, libraryColorSpace);
		});
	}
	updateUrlMedia(uniformName, media) {
		const entry = this.additionalTextures.get(uniformName);
		if (!entry || this._gl.isContextLost()) return;
		let changed;
		try {
			changed = media.update(this.time, this.followVideoClock ? this.audioPlaying : void 0);
			syncUrlMediaPreview(uniformName, media.frame, changed);
		} catch {
			media.dispose();
			this._urlMedia.delete(uniformName);
			setTextureUrlFailure(uniformName, entry.url);
			return;
		}
		if (!changed) return;
		const gl = this._gl;
		const flipY = gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
		gl.bindTexture(gl.TEXTURE_2D, entry.texture);
		try {
			gl.texImage2D(gl.TEXTURE_2D, 0, entry.colorSpace === "srgb" ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, media.frame);
			gl.generateMipmap(gl.TEXTURE_2D);
		} catch {
			media.dispose();
			this._urlMedia.delete(uniformName);
			setTextureUrlFailure(uniformName, entry.url);
		} finally {
			gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipY);
		}
	}
	setDemoAudioMuted(names) {
		this.demoMutedAudio = new Set(names);
		for (const [name, source] of this.audioTextures) source.setClipMuted(this.demoMutedAudio.has(name));
	}
	async prepareCaptureAudio(duration, signal) {
		const prepared = [];
		let failed = false;
		let failure;
		const preparation = { get cancelled() {
			return failed || !!signal?.cancelled;
		} };
		if ((await Promise.allSettled([...this.audioTextures].filter(([, source]) => source.key).map(async ([uniformName, source]) => {
			try {
				prepared.push({
					...await source.captureAudio(duration, preparation),
					uniformName
				});
			} catch (error) {
				if (!failed) failure = error;
				failed = true;
				throw error;
			}
		}))).find((result) => result.status === "rejected")?.status === "rejected") {
			for (const audio of prepared) audio.restore();
			throw failure;
		}
		return prepared;
	}
	audioPlaybackTime(time, playing, duration = this.playbackSettings.duration, followTime = false) {
		return this.audioTransport.tick(time, playing, duration, followTime);
	}
	get audioPlaybackStatus() {
		return this.audioTransport.status;
	}
	get demoAudioStalled() {
		return this.audioTransport.demoStalled;
	}
	get demoAudioNeedsInteraction() {
		return this.audioTransport.demoNeedsInteraction;
	}
	demoAudioReady(time, duration) {
		return this.audioTransport.demoReady(time, duration);
	}
	prepareDemoAudio(time, duration, signal) {
		return this.audioTransport.prepareDemoStart(time, duration, signal);
	}
	seekAudioPlayback(time) {
		this.audioTransport.seek(time);
	}
	async prepareUrlMedia(time) {
		const generation = ++this.mediaPlaybackGeneration;
		this.audioPlaying = false;
		this.audioTransport.pause();
		for (const source of this.audioTextures.values()) source.update(time, false);
		for (const media of this._urlMedia.values()) media.pause?.();
		await Promise.all(this._urlMediaLoads.values());
		if (generation !== this.mediaPlaybackGeneration) return;
		await Promise.all([...this._urlMedia.values()].map((media) => media.seek?.(time)));
		if (generation !== this.mediaPlaybackGeneration) return;
		await Promise.all([...this.audioTextures.values()].map((source) => source.preparePaused(time)));
	}
	pauseUrlMedia() {
		this.mediaPlaybackGeneration++;
		this.audioPlaying = false;
		this.audioTransport.pause();
		for (const source of this.audioTextures.values()) source.update(this.time, false);
		for (const media of this._urlMedia.values()) media.pause?.();
	}
	resumeUrlMedia(duration = this.playbackSettings.duration) {
		this.mediaPlaybackGeneration++;
		this.audioPlaying = true;
		this.audioTransport.seek(this.time);
		this.audioTransport.tick(this.time, true, duration);
		for (const source of this.audioTextures.values()) {
			source.setPlaybackGain(this.playbackFade);
			source.update(this.time, true);
			source.start();
		}
		for (const media of this._urlMedia.values()) media.resume?.();
	}
	/** Load a 2D image and bind it as a sampler2D uniform */
	async setTexture(uniformName, url, colorSpace = "data") {
		if (/\.hdr(?:$|[?#])/i.test(url)) {
			await this.setHdrTexture(uniformName, url);
			return;
		}
		if (this.additionalTextures.get(uniformName)?.url === url) return;
		if (this._pendingTextureLoads.get(uniformName) === url) return;
		if (this._failedTextureUrls.has(url)) {
			if (/^(https?:|data:|blob:)/i.test(url)) setTextureUrlFailure(uniformName, url);
			return;
		}
		this._pendingTextureLoads.set(uniformName, url);
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.src = url;
		try {
			await new Promise((resolve, reject) => {
				img.onload = () => resolve();
				img.onerror = () => reject(/* @__PURE__ */ new Error(`Failed to load image: ${url}`));
			});
		} catch {
			if (this._pendingTextureLoads.get(uniformName) === url) {
				this._pendingTextureLoads.delete(uniformName);
				this.onTextureLoadError?.(uniformName, url);
			}
			this._failedTextureUrls.add(url);
			if (this._textureSources.get(uniformName) === url) setTextureUrlFailure(uniformName, url);
			console.warn(`Texture failed to load for ${uniformName} (${url}) — sampler left unbound.`);
			return;
		}
		if (this._pendingTextureLoads.get(uniformName) !== url) return;
		const gl = this._gl;
		if (gl.isContextLost()) {
			this._pendingTextureLoads.delete(uniformName);
			return;
		}
		const tex = gl.createTexture();
		if (!tex) {
			this._pendingTextureLoads.delete(uniformName);
			return;
		}
		const flipY = gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL);
		gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
		gl.bindTexture(gl.TEXTURE_2D, tex);
		try {
			gl.texImage2D(gl.TEXTURE_2D, 0, colorSpace === "srgb" ? gl.SRGB8_ALPHA8 : gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
		} finally {
			gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipY);
		}
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
		gl.generateMipmap(gl.TEXTURE_2D);
		const existing = this.additionalTextures.get(uniformName);
		if (existing) gl.deleteTexture(existing.texture);
		const unit = existing ? existing.unit : this.nextTextureUnit++;
		this.additionalTextures.set(uniformName, {
			texture: tex,
			unit,
			url
		});
		this._pendingTextureLoads.delete(uniformName);
	}
	async setHdrTexture(uniformName, url) {
		if (this.additionalTextures.get(uniformName)?.url === url) return;
		if (this._pendingTextureLoads.get(uniformName) === url) return;
		if (this._failedTextureUrls.has(url)) return;
		this._pendingTextureLoads.set(uniformName, url);
		try {
			const response = await fetch(url);
			if (!response.ok) throw new Error(String(response.status));
			const image = new HDRLoader().parse(await response.arrayBuffer());
			if (this._pendingTextureLoads.get(uniformName) !== url) return;
			const gl = this._gl;
			if (gl.isContextLost()) {
				this._pendingTextureLoads.delete(uniformName);
				return;
			}
			const texture = gl.createTexture();
			if (!texture) throw new Error("texture");
			gl.bindTexture(gl.TEXTURE_2D, texture);
			const mipmaps = gl.getExtension("EXT_color_buffer_float") !== null;
			const rowLength = image.width * 4;
			const data = new Uint16Array(image.data.length);
			for (let y = 0; y < image.height; y++) {
				const sourceOffset = y * rowLength;
				const targetOffset = (image.height - 1 - y) * rowLength;
				data.set(image.data.subarray(sourceOffset, sourceOffset + rowLength), targetOffset);
			}
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, image.width, image.height, 0, gl.RGBA, gl.HALF_FLOAT, data);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
			if (mipmaps) gl.generateMipmap(gl.TEXTURE_2D);
			const existing = this.additionalTextures.get(uniformName);
			if (existing) gl.deleteTexture(existing.texture);
			this.additionalTextures.set(uniformName, {
				texture,
				unit: existing ? existing.unit : this.nextTextureUnit++,
				url
			});
			this._pendingTextureLoads.delete(uniformName);
		} catch {
			if (this._pendingTextureLoads.get(uniformName) === url) {
				this._pendingTextureLoads.delete(uniformName);
				this.onTextureLoadError?.(uniformName, url);
			}
			this._failedTextureUrls.add(url);
			console.warn(`Texture failed to load for ${uniformName} (${url}) — sampler left unbound.`);
		}
	}
	/** Tear down the previous sketch's shader state. Shared by {@link loadShader}
	*  and {@link loadShaderChain}: both replace the running program(s) wholesale,
	*  and everything keyed to a program (uniform locations, sampler units,
	*  textures) has to go with it. */
	resetForLoad(fragSource) {
		this.cancelPendingRecompile();
		this._pass?.resetFeedback();
		if (this._chain) this.disposeChain();
		else if (this.program) {
			this._gl.deleteProgram(this.program);
			this.program = null;
		}
		if (this.secondPassProgram) {
			this._gl.deleteProgram(this.secondPassProgram);
			this.secondPassProgram = null;
		}
		this.uniformCache.clear();
		this._samplerUniformCache.clear();
		this.pendingUniforms.clear();
		this._knownAutoUniforms.clear();
		this.fragSource = fragSource;
		for (const [, entry] of this.additionalTextures) this._gl.deleteTexture(entry.texture);
		this.additionalTextures.clear();
		for (const source of this.audioTextures.values()) source.dispose();
		this.audioTextures.clear();
		this.combinedAudio.clear();
		for (const controller of this._urlMediaAbort.values()) controller.abort();
		this._urlMediaAbort.clear();
		for (const media of this._urlMedia.values()) media.dispose();
		this._urlMedia.clear();
		this._urlMediaLoads.clear();
		this._urlMediaGeneration.clear();
		this._urlMediaRefresh.clear();
		this._pendingTextureLoads.clear();
		this._requestedTextures.clear();
		this._textureSources.clear();
		this._glErrorReported = false;
		this.externalTextures.clear();
		this.nextTextureUnit = 2;
		this.webcam.reset();
		for (const [, entry] of this.additionalCubeTextures) entry.unit = this.nextTextureUnit++;
		this._pass?.setTextureUnits(this.nextTextureUnit++, this.nextTextureUnit++, this.nextTextureUnit++);
		this._pass?.reattachTextures();
	}
	/** Compile and activate a new fragment shader. Call this in experiment init(). */
	loadShader(fragSource) {
		this.resetForLoad(fragSource);
		this.resolvedSource = this.preprocessShader(fragSource);
		this.queueShaderRecompile(fragSource, this.resolvedSource, () => {});
	}
	/**
	* Compile and activate a chain of fragment shaders. Each entry is its own
	* file and its own program, run in order once per frame; every pass but the
	* last renders into a texture the later ones can sample, and the last one
	* produces the picture.
	*
	* This is the shape a multi-pass Shadertoy already has (Buffer A → B → C →
	* Image), and porting one is meant to be mechanical: each tab stays a
	* separate file with its own `mainImage`, and names its inputs with its own
	* `#define iChannel0 u_pass_<name>` at the top.
	*
	* A pass is sampled by the ones after it as `u_pass_<name>` — the `u_pass_`
	* prefix is load-bearing, since UniformParser uses it to tell a pass texture
	* from a texture the panel should offer a picker for. Sampling a *later*
	* pass is not possible: only already-rendered targets are bound, which is
	* also what keeps a pass from reading the target it is drawing into.
	*
	* The whole chain renders at the `main` pass resolution, so the existing
	* downsample control scales all of it, and the final target is blitted to
	* the canvas exactly as the single-pass path does.
	*
	* Call this in `init()` instead of {@link loadShader} — the two are
	* alternatives, and whichever ran last is the one that renders.
	*/
	loadShaderChain(specs) {
		if (specs.length === 0) throw new Error("[ShaderCanvas] loadShaderChain() needs at least one pass");
		const seen = /* @__PURE__ */ new Set();
		for (const s of specs) {
			if (seen.has(s.name)) throw new Error(`[ShaderCanvas] Duplicate chain pass name "${s.name}" — each pass is bound to u_pass_${s.name}, so names must be unique.`);
			seen.add(s.name);
		}
		this.resetForLoad(specs.map((s) => s.source).join("\n"));
		this.resolvedSource = this.chainParseSource(specs);
		const chain = [];
		try {
			for (const spec of specs) chain.push({
				name: spec.name,
				source: spec.source,
				program: this.compileProgram(VERT_SOURCE, this.preprocessShader(spec.source)),
				target: new RenderTexture(this._gl, "color"),
				unit: this.nextTextureUnit++,
				hdr: spec.hdr ?? false,
				mipmaps: spec.mipmaps ?? false
			});
		} catch (err) {
			for (const p of chain) {
				if (p.program) this._gl.deleteProgram(p.program);
				p.target?.dispose();
			}
			this.onRecompileError?.(err instanceof Error ? err.message : String(err));
			throw err;
		}
		this._chain = chain;
		this.program = chain[chain.length - 1].program;
		this.onRecompileSuccess?.();
	}
	/** True while a pass chain (rather than a single shader) is driving the canvas. */
	get hasChain() {
		return this._chain !== null;
	}
	/**
	* The source UniformParser and the code panel see for a chain: every pass
	* expanded, concatenated, with repeat `uniform` declarations dropped.
	*
	* The dedupe is the point. Each pass includes common.frag, so a naive
	* concatenation declares `u_time` (and everything beside it) once per pass,
	* and UniformParser pushes a meta per occurrence — the panel would show four
	* copies of every control. Keeping the first declaration of each name gives
	* the union of the chain's uniforms, which is exactly what the panel should
	* drive: `applyUniform` is a no-op against a program that doesn't declare a
	* given name, so one control can feed whichever passes use it.
	*/
	chainParseSource(specs) {
		const declared = /* @__PURE__ */ new Set();
		return specs.map((spec) => {
			const source = this.preprocessShader(spec.source);
			const duplicates = scanUniformDeclarations(source).filter(({ name }) => {
				if (declared.has(name)) return true;
				declared.add(name);
				return false;
			});
			return removeUniformDeclarations(source, duplicates);
		}).join("\n");
	}
	/**
	* Recompile every pass of the running chain from its stored source. Used by
	* hot-reload: the sources are unchanged, but the include files they expand
	* may not be, so re-running preprocessShader picks up the edit.
	*
	* Programs are swapped only once all of them have compiled, so a syntax error
	* mid-edit leaves the previously running chain on screen rather than a
	* half-updated one.
	*/
	recompileChain() {
		if (!this._chain) return;
		const built = [];
		try {
			for (const pass of this._chain) built.push(this.compileProgram(VERT_SOURCE, this.preprocessShader(pass.source)));
		} catch (err) {
			for (const p of built) this._gl.deleteProgram(p);
			this.onRecompileError?.(err instanceof Error ? err.message : String(err));
			throw err;
		}
		this._chain.forEach((pass, i) => {
			if (pass.program) this._gl.deleteProgram(pass.program);
			pass.program = built[i];
		});
		this.uniformCache.clear();
		this._samplerUniformCache.clear();
		this.resolvedSource = this.chainParseSource(this._chain);
		this.program = this._chain[this._chain.length - 1].program;
		this.onRecompileSuccess?.();
	}
	_chain = null;
	disposeChain() {
		if (!this._chain) return;
		for (const p of this._chain) {
			if (p.program) this._gl.deleteProgram(p.program);
			p.target?.dispose();
		}
		this._chain = null;
		this.program = null;
	}
	/** Run the chain: every pass into its own target, then blit the last to the
	*  canvas. Mirrors the single-pass path's present logic so downsample and
	*  crop behave identically. */
	renderChain(crop, screenW, screenH) {
		const gl = this._gl;
		const chain = this._chain;
		const size = this.passPixelSize("main");
		for (let i = 0; i < chain.length; i++) {
			const pass = chain[i];
			const target = pass.target;
			target.hdr = pass.hdr;
			target.mipmaps = i < chain.length - 1 && pass.mipmaps;
			target.ensureSize(size.width, size.height);
			gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
			gl.viewport(0, 0, size.width, size.height);
			gl.clear(gl.COLOR_BUFFER_BIT);
			this.drawWithProgram(pass.program, () => {
				for (let j = 0; j < i; j++) {
					const src = chain[j];
					gl.activeTexture(gl.TEXTURE0 + src.unit);
					gl.bindTexture(gl.TEXTURE_2D, src.target.texture);
					const loc = this.getUniformLocation(`u_pass_${src.name}`);
					if (loc) gl.uniform1i(loc, src.unit);
				}
			}, size);
			target.generateMipmaps();
		}
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.viewport(0, 0, screenW, screenH);
		const out = chain[chain.length - 1].target.texture;
		if (crop) this._blitTextureCropped(out, crop);
		else this._blitTextureToScreen(out);
	}
	/** Start a non-blocking shader recompile using KHR_parallel_shader_compile.
	*  The onReady callback fires (inside render()) once the new program is linked.
	*  Falls back to synchronous compile when the extension is unavailable. */
	startShaderRecompile(fragSource, onReady, onError, onCancel) {
		const resolvedSource = this.preprocessShader(fragSource);
		if (this.setPointCoordinates(fragSource, resolvedSource)) {
			onReady();
			return;
		}
		this.queueShaderRecompile(fragSource, resolvedSource, onReady, onError, onCancel);
	}
	updatePointCoordinates(fragSource) {
		const previousMap = this.shaderLineMap;
		const resolvedSource = this.preprocessShader(fragSource);
		if (this.setPointCoordinates(fragSource, resolvedSource)) return true;
		this.shaderLineMap = previousMap;
		return false;
	}
	setPointCoordinates(fragSource, resolvedSource) {
		if (!this.program || this.pendingRecompile || this._pointProgramMode !== `${this.hasSecondPass}:${this.frameFeedback}` || resolvedSource === this.resolvedSource || pointCoordinateSource(resolvedSource) !== pointCoordinateSource(this.resolvedSource)) return false;
		this.fragSource = fragSource;
		this.resolvedSource = resolvedSource;
		return true;
	}
	cancelPendingRecompile() {
		const pending = this.pendingRecompile;
		if (!pending) return;
		this.pendingRecompile = null;
		this._gl.deleteShader(pending.vs);
		this._gl.deleteShader(pending.fs);
		this._gl.deleteProgram(pending.program);
		pending.onCancel?.();
	}
	queueShaderRecompile(fragSource, resolvedSource, onReady, onError, onCancel) {
		this.cancelPendingRecompile();
		const defines = [this.hasSecondPass ? "#define USE_SECOND_PASS 1" : "", this.frameFeedback ? "#define USE_FRAME_FEEDBACK 1" : ""].filter(Boolean).join("\n");
		const firstPassSource = defines ? resolvedSource.replace(/(#version[^\n]+\n)/, `$1${defines}\n`) : resolvedSource;
		const { program, vs, fs } = this.createProgramAsync(VERT_SOURCE, firstPassSource);
		this.pendingRecompile = {
			program,
			vs,
			fs,
			fragSource,
			resolvedSource,
			pointMode: `${this.hasSecondPass}:${this.frameFeedback}`,
			onReady,
			onError,
			onCancel
		};
		if (!this.extParallel) this.finalizePendingRecompile();
	}
	/** Compile the second-pass program from the same resolved source.
	*  Renames the original main() to main_first_pass() and appends a
	*  wrapper main() that calls main_pass_two(). */
	setupSecondPass() {
		const defines = ["#define USE_SECOND_PASS 1", this.frameFeedback ? "#define USE_FRAME_FEEDBACK 1" : ""].filter(Boolean).join("\n");
		const source = this.resolvedSource.replace(/(#version[^\n]+\n)/, `$1${defines}\n`);
		const searchStr = "void main(";
		const replaceStr = "void main_first_pass(";
		const idx = source.indexOf(searchStr);
		if (idx === -1) return "Could not find main() for second pass.";
		const secondSource = source.slice(0, idx) + replaceStr + source.slice(idx + 10) + "\n\nvoid main() { main_pass_two(); }\n";
		if (this.secondPassProgram) {
			this._gl.deleteProgram(this.secondPassProgram);
			this.secondPassProgram = null;
		}
		try {
			this.secondPassProgram = this.compileProgram(VERT_SOURCE, secondSource);
			console.log("[ShaderCanvas] Second-pass program compiled OK (", secondSource.length, "chars )");
			return null;
		} catch (e) {
			console.error("[ShaderCanvas] Second-pass compile FAILED:", e);
			console.error("[ShaderCanvas] Second-pass source head:", secondSource.slice(0, 200));
			return e instanceof Error ? e.message : String(e);
		}
	}
	/** Full-screen draw with the given program.
	*  Applies all standard + pending uniforms, then calls extraBindings
	*  (used to bind the pass-1 texture for the second pass). */
	drawWithProgram(program, extraBindings, renderSize) {
		const gl = this._gl;
		this.program = program;
		gl.useProgram(program);
		const resW = renderSize?.width ?? this.canvas.width;
		const resH = renderSize?.height ?? this.canvas.height;
		const base = this.basePixelSize();
		const passScale = base.width > 0 ? resW / base.width : 1;
		this.applyInteractionUniforms();
		this.applyUniform("u_time", [this.time]);
		this.applyUniform("u_duration", [this.playbackSettings.duration]);
		this.applyUniform("u_resolution", [resW, resH]);
		this.applyUniform("u_pixelScale", [passScale]);
		this.applyUniform("u_mouse", [this.mouseX, this.mouseY]);
		this.applyUniform("u_mouseButton", [this.mouseButton]);
		this.applyUniform("u_drag", [this.dragX, this.dragY]);
		this.applyUniform("u_scroll", [this.scrollX, this.scrollY]);
		this.applyUniform("u_zoom_towards_mouse", [
			this.zoomTowardsMouseX,
			this.zoomTowardsMouseY,
			this.zoomTowardsMouseScale
		]);
		this.applyUniform("u_aspect", [resW / resH]);
		for (const [name, values] of this.pendingUniforms) this.applyUniform(name, values);
		this.bindSamplerPlaceholders(program);
		for (const [name, entry] of this.additionalCubeTextures) {
			gl.activeTexture(gl.TEXTURE0 + entry.unit);
			gl.bindTexture(gl.TEXTURE_CUBE_MAP, entry.texture);
			const loc = this.getUniformLocation(name);
			if (loc) gl.uniform1i(loc, entry.unit);
		}
		for (const [name, entry] of this.additionalTextures) {
			gl.activeTexture(gl.TEXTURE0 + entry.unit);
			gl.bindTexture(gl.TEXTURE_2D, entry.texture);
			const loc = this.getUniformLocation(name);
			if (loc) gl.uniform1i(loc, entry.unit);
		}
		this.webcam.bind((name) => this.getUniformLocation(name));
		if (this.useGeoPass) {
			for (const [name, entry] of this.externalTextures) {
				gl.activeTexture(gl.TEXTURE0 + entry.unit);
				gl.bindTexture(gl.TEXTURE_2D, entry.texture);
				const loc = this.getUniformLocation(name);
				if (loc) gl.uniform1i(loc, entry.unit);
			}
			for (const [name, entry] of this.externalCubeTextures) {
				gl.activeTexture(gl.TEXTURE0 + entry.unit);
				gl.bindTexture(gl.TEXTURE_CUBE_MAP, entry.texture);
				const loc = this.getUniformLocation(name);
				if (loc) gl.uniform1i(loc, entry.unit);
			}
		}
		extraBindings?.();
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
	}
	bindSamplerPlaceholders(program) {
		const gl = this._gl;
		const du = this.getDummyUnits();
		gl.activeTexture(gl.TEXTURE0 + du.tex2D);
		gl.bindTexture(gl.TEXTURE_2D, this.getDummyTexture());
		gl.activeTexture(gl.TEXTURE0 + du.cube);
		gl.bindTexture(gl.TEXTURE_CUBE_MAP, this.getDummyCubeTexture());
		for (const s of this.getSamplerUniforms(program)) {
			const unit = s.isCube ? du.cube : du.tex2D;
			if (s.size > 1) gl.uniform1iv(s.loc, new Array(s.size).fill(unit));
			else gl.uniform1i(s.loc, unit);
		}
	}
	/**
	* Expand #include directives and track which line came from which file.
	* This lets us map WebGL error line numbers back to source files.
	*/
	preprocessShader(source) {
		this.shaderLineMap = [];
		const addedCommonInclude = !/^\s*#include\s+["<]common\.frag[">]/m.test(source);
		if (addedCommonInclude) source = `#include "common.frag"\n${source}`;
		const expand = (content, fileName, depth, lineOffset = 0) => {
			const lines = content.split("\n");
			let result = "";
			for (let i = 0; i < lines.length; i++) {
				const m = lines[i].match(/^\s*#include\s+["<]([^">]+)[">]/);
				if (m) {
					const name = m[1];
					const included = (this._sketchScope ? sketchIncludeFiles[this._sketchScope]?.[name] : void 0) ?? includeFiles[`./includes/${name}`];
					if (included === void 0) {
						console.warn(`[ShaderCanvas] Include not found: ${name}`);
						this.shaderLineMap.push({
							file: fileName,
							originalLine: i + 1
						});
						result += `// #include "${name}" NOT FOUND`;
					} else if (depth >= 16) {
						console.warn(`[ShaderCanvas] Include nesting too deep at: ${name}`);
						this.shaderLineMap.push({
							file: fileName,
							originalLine: i + 1
						});
						result += `// #include "${name}" TOO DEEP`;
					} else result += expand(included, name, depth + 1);
				} else {
					this.shaderLineMap.push({
						file: fileName,
						originalLine: i + 1 + lineOffset
					});
					result += lines[i];
				}
				if (i < lines.length - 1) result += "\n";
			}
			return result;
		};
		return expand(source, "shader", 0, addedCommonInclude ? -1 : 0);
	}
	shaderLineMap = [];
	_sketchScope = null;
	/** Which sketch's local includes `#include` should consult first. Set by the
	*  app before an experiment's init(); null falls back to shared includes only. */
	setSketchScope(experimentId) {
		this._sketchScope = experimentId;
	}
	/**
	* Parse a WebGL shader error log and map compiled line numbers back to
	* original source files using the preprocessed line map.
	*/
	mapShaderError(infoLog) {
		const lines = infoLog.split("\n");
		const result = [];
		for (const line of lines) {
			const match = line.match(/0:(\d+):/);
			if (match) {
				const compiledLine = parseInt(match[1], 10) - 1;
				const mapping = this.shaderLineMap[compiledLine];
				if (mapping) result.push(line.replace(/0:\d+:/, `${mapping.file}:${mapping.originalLine}:`));
				else result.push(line);
			} else result.push(line);
		}
		return result.join("\n");
	}
	/** Tracks which auto-discovered uniform names have been reported. */
	_knownAutoUniforms = /* @__PURE__ */ new Set();
	_onNewUniform = null;
	/**
	* Set a custom uniform. Call this in update() or in input callbacks.
	* Supported value lengths: 1 (float/int), 2 (vec2), 3 (vec3), 4 (vec4)
	* The first time a previously unknown name is set, the `onNewUniform`
	* callback fires so Tweaks can auto-register it as a runtime uniform.
	*/
	setUniform(name, ...values) {
		this.pendingUniforms.set(name, values);
		if (this._onNewUniform && !this._knownAutoUniforms.has(name)) {
			this._knownAutoUniforms.add(name);
			this._onNewUniform(name, values);
		}
	}
	/**
	* Register a callback that fires the first time an unknown uniform name
	* is set via {@link setUniform}. If uniforms were already set before the
	* callback was installed they are replayed immediately.
	*/
	onNewUniform(cb) {
		this._onNewUniform = cb;
		for (const [name, values] of this.pendingUniforms) if (!this._knownAutoUniforms.has(name)) {
			this._knownAutoUniforms.add(name);
			cb(name, values);
		}
	}
	/** Clear the auto-uniform dedup set so recompiles/experiment switches
	*  can re-discover uniforms. */
	clearAutoUniforms() {
		this._knownAutoUniforms.clear();
	}
	/** Sampler names this sketch has requested a texture for (dev audit). */
	_requestedTextures = /* @__PURE__ */ new Set();
	/**
	* Apply tweak values from a {@link TweakGroup} to this canvas's uniforms and
	* textures, using metadata produced by {@link UniformParser}. The group is the
	* source of truth; this reads it (vec components, colour vec4) and pushes the
	* values to the shader. Textures only reload when their key changes.
	*/
	applyTweaks(group, parser) {
		for (const [name, source] of this.audioTextures) {
			if (parser.textures.some((texture) => texture.name === name)) continue;
			source.dispose();
			this.audioTextures.delete(name);
			const entry = this.additionalTextures.get(name);
			if (entry) this._gl.deleteTexture(entry.texture);
			this.additionalTextures.delete(name);
			this._requestedTextures.delete(name);
		}
		if (!group) return;
		for (const m of parser.metas) {
			if (!groupHasUniform(group, m)) continue;
			const { base, axes } = uniformKeys(m);
			const count = m.components;
			let arr = this.pendingUniforms.get(m.name);
			if (!arr || arr.length !== count) {
				arr = new Array(count);
				this.pendingUniforms.set(m.name, arr);
			}
			if (m.isColor) {
				const rgba = group[base];
				for (let i = 0; i < count; i++) arr[i] = rgba[i];
			} else if (count === 1) arr[0] = group[base];
			else for (let i = 0; i < count; i++) arr[i] = group[axes[i]];
		}
		for (const t of parser.textures) {
			const texKey = `${t.folder} / ${t.name}`;
			if (group.nameSpace[texKey] === void 0) continue;
			if (t.name.startsWith("u_audio_")) {
				const override = this.demoAudioOverrides?.[texKey];
				const settings = audioSettings(override ?? group[texKey]);
				this._requestedTextures.add(t.name);
				this.setAudioTextureSource(t.name, settings.source, settings);
				continue;
			}
			const key = getTexturePreviewOverride(t.name) ?? group[texKey];
			if (!key) continue;
			this._requestedTextures.add(t.name);
			this.setTextureSource(t.name, key);
		}
	}
	/**
	* Dev/test introspection: sampler2D uniforms that applyTweaks() requested a
	* texture for but which aren't yet bound. Should settle to empty shortly after
	* a sketch loads; anything left is a load failure or a stale-guard desync.
	*/
	getUnloadedRequestedTextures() {
		const missing = [];
		for (const name of this._requestedTextures) if (!this.additionalTextures.has(name)) missing.push(name);
		return missing;
	}
	/**
	* Schema for the render passes (the "Passes" tab): a folder per pass with
	* enable/downsample/mipmaps (+ override for passes that follow another).
	* {@link applyPasses} reads the group back. Folder names are pass labels
	* (mapped via getPasses()). The debug view + thumbnail overlay are NOT here —
	* they're transient (rendered as raw GUI.Ref controls), not preset state.
	*/
	passesSchema() {
		const out = {};
		for (const def of this.getPasses()) {
			const ps = this.passSettings[def.key];
			const f = {
				enabled: Bool(ps.enabled),
				downsample: Float(ps.downsample, .1, 1, .05)
			};
			if (!document.body.classList.contains("detailed-pass-settings-disabled")) f.mipmaps = Bool(ps.mipmaps ?? false);
			if (def.follows) f.overrideResolution = Bool(ps.overrideResolution ?? false);
			if (def.key === "main" || def.key === "mainData" || def.key === "second") {
				if (!document.body.classList.contains("detailed-pass-settings-disabled")) f.capResolution = Bool(ps.capResolution ?? true);
			}
			out[def.label] = f;
		}
		return out;
	}
	/** Apply the passes group to passSettings. Resizes only when a
	*  resolution-affecting setting actually changed. */
	applyPasses(group) {
		if (!group) return;
		let changed = false;
		const set = (ps, key, value) => {
			if (value !== void 0 && ps[key] !== value) {
				ps[key] = value;
				changed = true;
			}
		};
		for (const def of this.getPasses()) {
			const ps = this.passSettings[def.key];
			const base = def.label;
			set(ps, "enabled", group[`${base} / enabled`]);
			set(ps, "downsample", group[`${base} / downsample`]);
			set(ps, "mipmaps", group[`${base} / mipmaps`]);
			if (def.follows) set(ps, "overrideResolution", group[`${base} / overrideResolution`]);
			if (def.key === "main" || def.key === "mainData" || def.key === "second") set(ps, "capResolution", group[`${base} / capResolution`]);
		}
		if (changed) this.resize();
	}
	/** Returns a copy of all currently pending custom uniforms. */
	getEntryUniforms() {
		const out = {};
		for (const [name, vals] of this.pendingUniforms) out[name] = [...vals];
		return out;
	}
	_ensureDebugProgram() {
		if (this._debugProgram) return this._debugProgram;
		const fragSrc = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D u_debugTex;
uniform int u_debugMode;
out vec4 fragColor;

float unpackRGBAToDepth(vec4 v) {
  const vec4 s = vec4(1.0/256.0/256.0/256.0, 1.0/256.0/256.0, 1.0/256.0, 1.0);
  return dot(v, s);
}

void main() {
  vec4 t = texture(u_debugTex, vUV);
  if (u_debugMode == 2) {
    // First Pass Data — single-channel depth in R
    fragColor = vec4(vec3(t.r), 1.0);
  } else if (u_debugMode == 5) {
    // Geo Pass Depth — packed RGBA
    float d = unpackRGBAToDepth(t);
    fragColor = vec4(vec3(d), 1.0);
  } else {
    fragColor = vec4(t.rgb, 1.0);
  }
}`;
		this._debugProgram = this.compileProgram(VERT_SOURCE, fragSrc);
		return this._debugProgram;
	}
	/** Whether to render pass texture thumbnails on the canvas after the main render. */
	showDebugThumbnails = false;
	/**
	* Return the WebGL texture for a given debug-view mode id.
	*   1 = Main (Color)      2 = Main (Depth+Data)
	*   4 = Geo (Color)       5 = Geo (Depth)
	*   6 = Geo (Normals)
	*   7/8 = Cubemap (handled separately — returns null here).
	* Modes 0 (None) and 3 (Second Pass) also return null.
	*/
	getDebugTexture(mode) {
		if (mode === 1) return this._pass?.colorAttachment ?? null;
		if (mode === 2) return this._pass?.dataAttachment ?? null;
		const name = this._pass?.debugTextureNames?.[mode];
		if (!name) return null;
		const entry = this.externalTextures.get(name);
		return entry ? entry.texture : null;
	}
	/** Lazily create a program that renders a cubemap as an equirectangular panorama. */
	_ensureDebugCubeProgram() {
		if (this._debugCubeProgram) return this._debugCubeProgram;
		const fragSrc = `#version 300 es
precision highp float;
in vec2 vUV;
uniform samplerCube u_debugCube;
uniform int u_cubeMode;
out vec4 fragColor;

float unpackRGBAToDepth(vec4 v) {
  const vec4 s = vec4(1.0/256.0/256.0/256.0, 1.0/256.0/256.0, 1.0/256.0, 1.0);
  return dot(v, s);
}

void main() {
  float lon = (vUV.x - 0.5) * 6.283185307;
  float lat = (vUV.y - 0.5) * 3.141592654;
  vec3 dir = vec3(cos(lat) * sin(lon), sin(lat), cos(lat) * cos(lon));
  vec4 c = texture(u_debugCube, dir);
  if (u_cubeMode == 8) {
    float d = unpackRGBAToDepth(c);
    fragColor = vec4(vec3(d), 1.0);
  } else {
    fragColor = vec4(c.rgb, 1.0);
  }
}`;
		this._debugCubeProgram = this.compileProgram(VERT_SOURCE, fragSrc);
		return this._debugCubeProgram;
	}
	/** Draw the selected cubemap debug view as an equirectangular panorama. */
	_drawDebugCubeView() {
		const gl = this._gl;
		const prog = this._ensureDebugCubeProgram();
		if (!prog) return;
		const uniformName = this._pass?.debugCubeTextureNames?.[this.debugView];
		if (!uniformName) return;
		const entry = this.externalCubeTextures.get(uniformName);
		if (!entry) return;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.useProgram(prog);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_CUBE_MAP, entry.texture);
		const loc = gl.getUniformLocation(prog, "u_debugCube");
		if (loc) gl.uniform1i(loc, 0);
		const locMode = gl.getUniformLocation(prog, "u_cubeMode");
		if (locMode) gl.uniform1i(locMode, this.debugView);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
	}
	_presentProgram = null;
	_ensurePresentProgram() {
		if (this._presentProgram) return this._presentProgram;
		this._presentProgram = this.compileProgram(VERT_SOURCE, `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D u_srcTex;
uniform float u_presentFade;
out vec4 fragColor;
void main() {
    fragColor = vec4(texture(u_srcTex, vUV).rgb * u_presentFade, 1.0);
}`);
		return this._presentProgram;
	}
	/** Draw a 2D texture across the whole current framebuffer (linear upscale).
	*  Used to present the downsampled second-pass output without blitFramebuffer,
	*  which can't target a multisampled default framebuffer. */
	_blitTextureToScreen(tex) {
		if (!tex) return;
		const gl = this._gl;
		const prog = this._ensurePresentProgram();
		if (!prog) return;
		gl.useProgram(prog);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, tex);
		const locTex = gl.getUniformLocation(prog, "u_srcTex");
		if (locTex) gl.uniform1i(locTex, 0);
		const locFade = gl.getUniformLocation(prog, "u_presentFade");
		if (locFade) gl.uniform1f(locFade, this.playbackFade);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
	}
	/** Lazily create the program that presents a finished frame into a crop
	*  rectangle — see _blitTextureCropped. */
	_cropBlitProgram = null;
	_ensureCropBlitProgram() {
		if (this._cropBlitProgram) return this._cropBlitProgram;
		const fragSrc = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D u_srcTex;
uniform float u_presentFade;
// Maps a point in the destination buffer (0..1) onto the source texture.
uniform vec2 u_cropScale;
uniform vec2 u_cropOffset;
out vec4 fragColor;

void main() {
  vec2 uv = vUV * u_cropScale + u_cropOffset;
  // Outside the source is the letterbox "contain" leaves behind. Black rather
  // than clamped edge pixels, which would smear the border across the bars.
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) {
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
    return;
  }
  fragColor = vec4(texture(u_srcTex, uv).rgb * u_presentFade, 1.0);
}`;
		this._cropBlitProgram = this.compileProgram(VERT_SOURCE, fragSrc);
		return this._cropBlitProgram;
	}
	/**
	* Present a finished frame into a rectangle of the drawing buffer.
	*
	* This is the second stage of the crop modes. Cropping cannot be done while
	* the sketch draws: a shader normalises against `u_resolution` — the drawing
	* buffer's size — and reads `gl_FragCoord` from the buffer's origin, so
	* rendering it through a viewport of a different size squashes the whole
	* composition by the ratio between the two, and correcting `u_resolution`
	* alone would fix the scale but not the origin. So the sketch renders
	* undistorted into a texture sized to the *reference* aspect (basePixelSize()
	* already sizes the passes to the crop rectangle) and this scales and offsets
	* that texture into place, cropping what falls outside the buffer and
	* letterboxing what does not reach it.
	*
	* The rectangle is in drawing-buffer pixels with the origin at bottom-left,
	* matching both gl.viewport and vUV, and may extend past the buffer.
	*/
	_blitTextureCropped(tex, rect) {
		if (!tex) return;
		const gl = this._gl;
		const prog = this._ensureCropBlitProgram();
		if (!prog) {
			this._blitTextureToScreen(tex);
			return;
		}
		const W = Math.max(1, this.canvas.width);
		const H = Math.max(1, this.canvas.height);
		const w = Math.max(1, rect.w);
		const h = Math.max(1, rect.h);
		gl.useProgram(prog);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, tex);
		const locTex = gl.getUniformLocation(prog, "u_srcTex");
		if (locTex) gl.uniform1i(locTex, 0);
		const locFade = gl.getUniformLocation(prog, "u_presentFade");
		if (locFade) gl.uniform1f(locFade, this.playbackFade);
		const locScale = gl.getUniformLocation(prog, "u_cropScale");
		if (locScale) gl.uniform2f(locScale, W / w, H / h);
		const locOffset = gl.getUniformLocation(prog, "u_cropOffset");
		if (locOffset) gl.uniform2f(locOffset, -rect.x / w, -rect.y / h);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
	}
	/** Draw the selected debug texture fullscreen, bypassing the normal second pass. */
	_drawDebugView() {
		if (this.debugView === 7 || this.debugView === 8) {
			this._drawDebugCubeView();
			return;
		}
		const gl = this._gl;
		const prog = this._ensureDebugProgram();
		if (!prog) return;
		const tex = this.getDebugTexture(this.debugView);
		if (!tex) return;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.useProgram(prog);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, tex);
		const locTex = gl.getUniformLocation(prog, "u_debugTex");
		if (locTex) gl.uniform1i(locTex, 0);
		const locMode = gl.getUniformLocation(prog, "u_debugMode");
		if (locMode) gl.uniform1i(locMode, this.debugView);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
	}
	_debugFuncPrograms = /* @__PURE__ */ new Map();
	_graphPrograms = /* @__PURE__ */ new Map();
	_previewPrograms = /* @__PURE__ */ new Set();
	_graphTarget = null;
	_graphLastState = "";
	_graphLastProgram = null;
	_graphLastTextures = [];
	_graphUniformNames = /* @__PURE__ */ new Map();
	_debugFuncVersion = 0;
	_pointSamplers = [];
	_pointProgramMode = "";
	_pointReferences = /* @__PURE__ */ new Map();
	pointReferences(source) {
		const cached = this._pointReferences.get(source);
		if (cached) return cached;
		const lines = /* @__PURE__ */ new Map();
		source.split("\n").forEach((text, index) => {
			const location = this.shaderLineMap[index];
			if (!location || location.originalLine < 1) return;
			const fileLines = lines.get(location.file) ?? [];
			fileLines.push([location.originalLine, text.replace(/\r$/, "")]);
			lines.set(location.file, fileLines);
		});
		const references = pointMarkers(source).map((marker) => {
			const location = this.shaderLineMap[marker.line - 1];
			return {
				...marker,
				file: location?.file ?? "shader",
				line: location?.originalLine ?? marker.line,
				lines: lines.get(location?.file ?? "shader") ?? []
			};
		});
		if (this._pointReferences.size >= 8) this._pointReferences.clear();
		this._pointReferences.set(source, references);
		return references;
	}
	releasePointSample(key) {
		for (const sampler of this._pointSamplers) sampler.releaseSample(key);
	}
	samplePoints(x, y, request, key = "cursor") {
		const gl = this._gl;
		const previousProgram = this.program;
		const lineMap = this.shaderLineMap;
		const stages = [];
		try {
			if (this._chain) for (const [index, pass] of this._chain.entries()) {
				const source = this.preprocessShader(pass.source);
				stages.push({
					source,
					points: this.pointReferences(source),
					size: this.passPixelSize("main"),
					name: pass.name,
					bind: () => {
						for (let j = 0; j < index; j++) {
							const input = this._chain[j];
							gl.activeTexture(gl.TEXTURE0 + input.unit);
							gl.bindTexture(gl.TEXTURE_2D, input.target.texture);
							const location = this.getUniformLocation(`u_pass_${input.name}`);
							if (location) gl.uniform1i(location, input.unit);
						}
					}
				});
			}
			else {
				const defines = [this.hasSecondPass ? "#define USE_SECOND_PASS 1" : "", this.frameFeedback ? "#define USE_FRAME_FEEDBACK 1" : ""].join("\n");
				const source = this.resolvedSource.replace(/(#version[^\n]+\n)/, `$1${defines}\n`);
				const points = this.pointReferences(this.resolvedSource);
				stages.push({
					source,
					points,
					size: this.passPixelSize("main"),
					name: "main"
				});
				if (this.hasSecondPass) stages.push({
					source: source.replace(/\bvoid\s+main\s*\(/, "void rouPointFirstMain(") + "\nvoid main() { main_pass_two(); }\n",
					points,
					size: this.passPixelSize("second"),
					name: "second",
					bind: () => this._pass?.bindUniforms(true)
				});
			}
			while (this._pointSamplers.length > stages.length) this._pointSamplers.pop().reset();
			const results = stages.map((stage, index) => {
				let sampler = this._pointSamplers[index];
				if (!sampler) {
					sampler = new PointSampler(gl, (source) => {
						const pending = this.createProgramAsync(VERT_SOURCE, source);
						let active = true;
						const cancel = () => {
							if (!active) return;
							active = false;
							gl.deleteShader(pending.vs);
							gl.deleteShader(pending.fs);
							gl.deleteProgram(pending.program);
						};
						return {
							cancel,
							poll: () => {
								if (!active) return null;
								if (this.extParallel && !gl.getProgramParameter(pending.program, this.extParallel.COMPLETION_STATUS_KHR)) return null;
								if (!gl.getProgramParameter(pending.program, gl.LINK_STATUS)) {
									const message = [
										gl.getShaderInfoLog(pending.vs),
										gl.getShaderInfoLog(pending.fs),
										gl.getProgramInfoLog(pending.program)
									].filter(Boolean).join("\n");
									cancel();
									throw new Error(message || "Point shader compilation failed.");
								}
								active = false;
								gl.deleteShader(pending.vs);
								gl.deleteShader(pending.fs);
								this._previewPrograms.add(pending.program);
								return pending.program;
							}
						};
					}, (program) => {
						gl.deleteProgram(program);
						this.uniformCache.delete(program);
						this._samplerUniformCache.delete(program);
						this._previewPrograms.delete(program);
					}, (program, base, size) => this.drawWithProgram(program, () => {
						this.applyUniform("rouPointBase", base);
						this.applyUniform("rouPointResolution", [size.width, size.height]);
						stages[index].bind?.();
					}, size));
					this._pointSamplers[index] = sampler;
				}
				sampler.setDraw((program, base, size) => this.drawWithProgram(program, () => {
					this.applyUniform("rouPointBase", base);
					this.applyUniform("rouPointResolution", [size.width, size.height]);
					stage.bind?.();
				}, size));
				return sampler.sample(stage.source, x, y, stage.size, request, key);
			});
			const combinePasses = !this._chain && results.length === 2 && results[0].labels.length === results[1].labels.length;
			const labels = combinePasses ? results[0].labels : results.flatMap((result, index) => result.labels.map((label) => stages.length > 1 ? `${stages[index].name}: ${label}` : label));
			const points = combinePasses ? stages[0].points : stages.flatMap((stage) => stage.points);
			const error = results.find((result) => result.error)?.error;
			const errors = combinePasses ? labels.map((_, index) => results.map((result) => result.errors?.[index]).find(Boolean)) : results.flatMap((result) => result.labels.map((_, index) => result.errors?.[index] ?? result.error));
			const combine = (layers) => {
				const pixels = layers.some((result) => result?.pixels) ? new Uint32Array(labels.length * 160) : void 0;
				if (pixels) {
					let offset = 0;
					for (const [stage, layer] of layers.entries()) {
						const data = layer?.pixels;
						const count = results[stage].labels.length;
						if (data) for (let index = 0; index < count; index++) {
							const metadata = count * 16 + index * 8;
							const target = (combinePasses ? index : offset + index) * 8;
							if (combinePasses && !data[metadata + 2] && pixels[labels.length * 16 + target + 2]) continue;
							pixels.set(data.subarray(index * 8, index * 8 + 4), target);
							pixels.set(data.subarray(metadata, metadata + 4), labels.length * 16 + target);
							const positions = count * 32 + index * 64;
							pixels.set(data.subarray(positions, positions + 64), labels.length * 32 + target * 8);
						}
						offset += count;
					}
				}
				return pixels;
			};
			const pixels = combine(results);
			const count = Math.max(0, ...results.map((result) => result.instances?.length ?? 0));
			return {
				labels,
				pixels,
				error,
				errors,
				points,
				instances: count ? Array.from({ length: count }, (_, occurrence) => ({
					labels,
					points,
					errors,
					error,
					pixels: combine(results.map((result) => result.instances ? result.instances[occurrence] : occurrence === 0 ? result : void 0))
				})) : void 0,
				pending: results.some((result) => result.pending),
				warming: results.some((result) => result.warming)
			};
		} finally {
			this.program = previousProgram;
			this.shaderLineMap = lineMap;
		}
	}
	/** Increment when resolvedSource changes so cached programs rebuild. */
	clearDebugFunctionCache() {
		this._pointReferences.clear();
		for (const prog of this._debugFuncPrograms.values()) {
			this._gl.deleteProgram(prog);
			this.uniformCache.delete(prog);
			this._samplerUniformCache.delete(prog);
			this._previewPrograms.delete(prog);
		}
		this._debugFuncPrograms.clear();
		for (const program of this._graphPrograms.values()) {
			this._gl.deleteProgram(program);
			this.uniformCache.delete(program);
			this._samplerUniformCache.delete(program);
			this._previewPrograms.delete(program);
		}
		this._graphPrograms.clear();
		this._graphUniformNames.clear();
		if (this._graphTarget) {
			this._gl.deleteTexture(this._graphTarget.texture);
			this._gl.deleteFramebuffer(this._graphTarget.framebuffer);
			this._graphTarget = null;
		}
		this._graphLastProgram = null;
		this._debugFuncVersion++;
	}
	/** Generate a wrapper fragment shader that calls `funcName(uv)` at every pixel.
	*  Reuses everything before `void main()` from the resolved source so all
	*  uniform declarations, function definitions, and `#include` expansions
	*  are available. */
	_generateDebugFuncFS(funcName) {
		const idx = this.resolvedSource.indexOf("void main(");
		if (idx === -1) return null;
		return `${this.resolvedSource.slice(0, idx)}
void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    fragColor = ${funcName}(uv);
}`;
	}
	/** Render a `// debug` shader function (vec2→vec4) to an offscreen FBO and
	*  return RGBA pixel data. Returns null on compile or render failure.
	*  The returned Uint8Array is valid only until the next call (same buffer).
	*  Preview size should be modest (128×128 default). */
	renderDebugFunction(name, width, height) {
		const gl = this._gl;
		const prevFBO = gl.getParameter(gl.FRAMEBUFFER_BINDING);
		let program = this._debugFuncPrograms.get(name);
		if (!program) {
			const fs = this._generateDebugFuncFS(name);
			if (!fs) return null;
			try {
				program = this.compileProgram(VERT_SOURCE, fs);
				this._debugFuncPrograms.set(name, program);
				this._previewPrograms.add(program);
			} catch {
				return null;
			}
		}
		const tex = gl.createTexture();
		const fbo = gl.createFramebuffer();
		if (!tex || !fbo) return null;
		gl.bindTexture(gl.TEXTURE_2D, tex);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
		const prevProgram = this.program;
		const prevViewport = gl.getParameter(gl.VIEWPORT);
		gl.useProgram(program);
		this.program = program;
		this.bindSamplerPlaceholders(program);
		this.applyInteractionUniforms();
		this.applyUniform("u_time", [this.time]);
		this.applyUniform("u_duration", [this.playbackSettings.duration]);
		this.applyUniform("u_resolution", [width, height]);
		this.applyUniform("u_aspect", [width / height]);
		this.applyUniform("u_pixelScale", [1]);
		this.applyUniform("u_mouse", [this.mouseX, this.mouseY]);
		this.applyUniform("u_mouseButton", [this.mouseButton]);
		this.applyUniform("u_drag", [this.dragX, this.dragY]);
		this.applyUniform("u_scroll", [this.scrollX, this.scrollY]);
		this.applyUniform("u_zoom_towards_mouse", [
			this.zoomTowardsMouseX,
			this.zoomTowardsMouseY,
			this.zoomTowardsMouseScale
		]);
		for (const [n, vals] of this.pendingUniforms) this.applyUniform(n, vals);
		for (const [name, entry] of this.additionalCubeTextures) {
			gl.activeTexture(gl.TEXTURE0 + entry.unit);
			gl.bindTexture(gl.TEXTURE_CUBE_MAP, entry.texture);
			const loc = this.getUniformLocation(name);
			if (loc) gl.uniform1i(loc, entry.unit);
		}
		for (const [name, entry] of this.additionalTextures) {
			gl.activeTexture(gl.TEXTURE0 + entry.unit);
			gl.bindTexture(gl.TEXTURE_2D, entry.texture);
			const loc = this.getUniformLocation(name);
			if (loc) gl.uniform1i(loc, entry.unit);
		}
		this.webcam.bind((name) => this.getUniformLocation(name));
		gl.viewport(0, 0, width, height);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
		const pixels = new Uint8Array(width * height * 4);
		gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
		gl.bindFramebuffer(gl.FRAMEBUFFER, prevFBO);
		gl.viewport(prevViewport[0], prevViewport[1], prevViewport[2], prevViewport[3]);
		gl.deleteTexture(tex);
		gl.deleteFramebuffer(fbo);
		this.program = prevProgram;
		if (prevProgram) gl.useProgram(prevProgram);
		return pixels;
	}
	renderGraphSource(source, width, height, limits, spacing, sourceLineMap) {
		const gl = this._gl;
		let program = this._graphPrograms.get(source);
		if (!program) {
			const previousLineMap = this.shaderLineMap;
			try {
				program = this.compileProgram(VERT_SOURCE, this.preprocessShader(source));
				this._graphPrograms.set(source, program);
				this._previewPrograms.add(program);
			} catch (error) {
				return {
					pixels: null,
					error: (error instanceof Error ? error.message : String(error)).replace(/shader:(\d+):/g, (match, line) => {
						const sourceLine = sourceLineMap[Number(line) - 1];
						return sourceLine ? `shader:${sourceLine}:` : match;
					})
				};
			} finally {
				this.shaderLineMap = previousLineMap;
			}
		}
		if (!program) return {
			pixels: null,
			error: "Could not compile the graph shader"
		};
		const builtins = {
			u_time: [this.time],
			u_duration: [this.playbackSettings.duration],
			u_resolution: [width, height],
			u_aspect: [width / height],
			u_pixelScale: [1],
			u_mouse: [this.mouseX, this.mouseY],
			u_mouseButton: [this.mouseButton],
			u_drag: [this.dragX, this.dragY],
			u_scroll: [this.scrollX, this.scrollY],
			u_zoom_towards_mouse: [
				this.zoomTowardsMouseX,
				this.zoomTowardsMouseY,
				this.zoomTowardsMouseScale
			],
			graphPanelLimits: [
				limits.minX,
				limits.minY,
				limits.maxX,
				limits.maxY
			],
			graphPanelResolution: [width, height],
			graphPanelGridSpacing: spacing
		};
		const uniforms = [];
		let names = this._graphUniformNames.get(program);
		if (!names) {
			names = [];
			const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
			for (let i = 0; i < count; i++) names.push(gl.getActiveUniform(program, i).name.replace(/\[0\]$/, ""));
			this._graphUniformNames.set(program, names);
		}
		for (const name of names) uniforms.push([name, this.pendingUniforms.get(name) ?? builtins[name]]);
		const state = JSON.stringify([
			width,
			height,
			uniforms,
			this.interaction?.revision
		]);
		const textures = [...this.additionalTextures.values(), ...this.additionalCubeTextures.values()].map((entry) => entry.texture);
		if (!names.some((name) => this._urlMedia.has(name) || this._textureSources.get(name) === "webcam" || this.useGeoPass && (this.externalTextures.has(name) || this.externalCubeTextures.has(name))) && this._graphLastProgram === program && this._graphLastState === state && textures.length === this._graphLastTextures.length && textures.every((texture, index) => texture === this._graphLastTextures[index])) return {
			pixels: null,
			error: null,
			unchanged: true
		};
		if (!this._graphTarget) {
			const texture = gl.createTexture();
			const framebuffer = gl.createFramebuffer();
			if (!texture || !framebuffer) {
				if (texture) gl.deleteTexture(texture);
				if (framebuffer) gl.deleteFramebuffer(framebuffer);
				return {
					pixels: null,
					error: "Could not create the graph render target"
				};
			}
			this._graphTarget = {
				texture,
				framebuffer,
				width: 0,
				height: 0,
				pixels: /* @__PURE__ */ new Uint8Array(0)
			};
		}
		const target = this._graphTarget;
		const { texture, framebuffer } = target;
		const previousProgram = this.program;
		const previousFramebuffer = gl.getParameter(gl.FRAMEBUFFER_BINDING);
		const previousViewport = gl.getParameter(gl.VIEWPORT);
		gl.bindTexture(gl.TEXTURE_2D, texture);
		if (target.width !== width || target.height !== height) {
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
			target.width = width;
			target.height = height;
			target.pixels = new Uint8Array(width * height * 4);
		}
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
		gl.useProgram(program);
		this.program = program;
		this.bindSamplerPlaceholders(program);
		this.applyInteractionUniforms();
		this.applyUniform("u_time", [this.time]);
		this.applyUniform("u_duration", [this.playbackSettings.duration]);
		this.applyUniform("u_resolution", [width, height]);
		this.applyUniform("u_aspect", [width / height]);
		this.applyUniform("u_pixelScale", [1]);
		this.applyUniform("u_mouse", [this.mouseX, this.mouseY]);
		this.applyUniform("u_mouseButton", [this.mouseButton]);
		this.applyUniform("u_drag", [this.dragX, this.dragY]);
		this.applyUniform("u_scroll", [this.scrollX, this.scrollY]);
		this.applyUniform("u_zoom_towards_mouse", [
			this.zoomTowardsMouseX,
			this.zoomTowardsMouseY,
			this.zoomTowardsMouseScale
		]);
		this.applyUniform("graphPanelLimits", [
			limits.minX,
			limits.minY,
			limits.maxX,
			limits.maxY
		]);
		this.applyUniform("graphPanelResolution", [width, height]);
		this.applyUniform("graphPanelGridSpacing", spacing);
		for (const [name, values] of this.pendingUniforms) this.applyUniform(name, values);
		for (const [name, entry] of this.additionalCubeTextures) {
			gl.activeTexture(gl.TEXTURE0 + entry.unit);
			gl.bindTexture(gl.TEXTURE_CUBE_MAP, entry.texture);
			const location = this.getUniformLocation(name);
			if (location) gl.uniform1i(location, entry.unit);
		}
		for (const [name, entry] of this.additionalTextures) {
			gl.activeTexture(gl.TEXTURE0 + entry.unit);
			gl.bindTexture(gl.TEXTURE_2D, entry.texture);
			const location = this.getUniformLocation(name);
			if (location) gl.uniform1i(location, entry.unit);
		}
		this.webcam.bind((name) => this.getUniformLocation(name));
		gl.viewport(0, 0, width, height);
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.bindVertexArray(this.vao);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.bindVertexArray(null);
		const pixels = target.pixels;
		gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
		gl.bindFramebuffer(gl.FRAMEBUFFER, previousFramebuffer);
		gl.viewport(previousViewport[0], previousViewport[1], previousViewport[2], previousViewport[3]);
		this.program = previousProgram;
		if (previousProgram) gl.useProgram(previousProgram);
		this._graphLastProgram = program;
		this._graphLastState = state;
		this._graphLastTextures = textures;
		return {
			pixels,
			error: null
		};
	}
	hasMixedAudio() {
		return MIXED_AUDIO_UNIFORMS.some((name) => this.usesCombinedAudio(name));
	}
	usesCombinedAudio(name) {
		if (this._chain) return this._chain.some((pass) => this.getUniformLocation(name, pass.program) !== null);
		return this.getUniformLocation(name) !== null || this.hasSecondPass && this.secondPassProgram !== null && this.getUniformLocation(name, this.secondPassProgram) !== null;
	}
	updateCombinedAudio() {
		for (const [channel, name] of MIXED_AUDIO_UNIFORMS.entries()) {
			if (!this.usesCombinedAudio(name)) continue;
			this.updateMixedAudio(name, channel);
		}
	}
	updateMixedAudio(name, channel) {
		let combined = this.additionalTextures.get(name);
		if (!combined) {
			const gl = this._gl;
			const texture = gl.createTexture();
			if (texture) {
				combined = {
					texture,
					unit: this.nextTextureUnit++,
					url: ""
				};
				this.additionalTextures.set(name, combined);
				gl.bindTexture(gl.TEXTURE_2D, texture);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
				gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 512, 2, 0, gl.RGBA, gl.FLOAT, null);
			}
		}
		if (combined) {
			const gl = this._gl;
			gl.bindTexture(gl.TEXTURE_2D, combined.texture);
			gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
			let analysis = this.combinedAudio.get(name);
			if (!analysis) {
				analysis = new CombinedAudioTexture(channel === 0);
				this.combinedAudio.set(name, analysis);
			}
			const demo = this.demoAudioMix?.(channel);
			const sources = demo?.sources ?? (channel ? [...this.audioTextures.values()].filter((source) => source.settings.channel === channel) : this.audioTextures.values());
			const pixels = analysis.update(sources, demo?.time ?? this.time, demo?.playing ?? this.audioPlaying, demo?.sampleRate);
			gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 512, 2, gl.RGBA, gl.FLOAT, pixels);
		}
	}
	/** Called by the main loop every frame. Do not call manually.
	*  In TwoPass mode, this renders main() to an FBO texture
	*  first, then renders main_pass_two() (which may sample u_pass_1) to
	*  the screen. */
	render() {
		this.finalizePendingRecompile();
		this.webcam.update();
		for (const [name, source] of this.audioTextures) {
			const entry = this.additionalTextures.get(name);
			if (!entry) continue;
			source.setPlaybackGain(this.playbackFade);
			this._gl.bindTexture(this._gl.TEXTURE_2D, entry.texture);
			this._gl.texSubImage2D(this._gl.TEXTURE_2D, 0, 0, 0, 512, 2, this._gl.RGBA, this._gl.FLOAT, source.update(this.time, this.audioPlaying));
		}
		this.updateCombinedAudio();
		for (const [uniformName, media] of this._urlMedia) this.updateUrlMedia(uniformName, media);
		const gl = this._gl;
		if (!this.program || !this.vao) return;
		this.interaction?.beginFrame();
		const screenW = this.canvas.width;
		const screenH = this.canvas.height;
		const crop = this.presentRect;
		if (this._chain) this.renderChain(crop, screenW, screenH);
		else if (this.hasSecondPass && this.secondPassProgram && this._pass) {
			const colorSize = this.passPixelSize("main");
			const dataSize = this.passPixelSize("mainData");
			const colorMip = this.passSettings.main.mipmaps ?? false;
			const dataMip = this.passSettings.mainData.mipmaps ?? false;
			this._pass.setMipmaps(colorMip, dataMip);
			if (colorMip !== this._prevColorMipmaps || dataMip !== this._prevDataMipmaps) {
				this._prevColorMipmaps = colorMip;
				this._prevDataMipmaps = dataMip;
				this._pass.resize(colorSize.width, colorSize.height, dataSize.width, dataSize.height);
			} else this._pass.ensureSize(colorSize.width, colorSize.height, dataSize.width, dataSize.height);
			if (this.passSettings.main.enabled) {
				this._pass.bindColorFBO();
				gl.viewport(0, 0, colorSize.width, colorSize.height);
				gl.clear(gl.COLOR_BUFFER_BIT);
				this.drawWithProgram(this.program, void 0, colorSize);
				if (!this._pass.combined) {
					this._pass.bindDataFBO();
					gl.viewport(0, 0, dataSize.width, dataSize.height);
					gl.clear(gl.COLOR_BUFFER_BIT);
					this.drawWithProgram(this.program, void 0, dataSize);
				}
				this._pass.generateMipmaps();
			}
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, screenW, screenH);
			if (this.debugView > 0 && this.debugView !== 3) {
				this._drawDebugView();
				return;
			}
			if (this.passSettings.second.enabled) {
				const screenSize = this.passPixelSize("second");
				const useScreenFbo = this.playbackSettings.fadeInOut || this.playbackFade !== 1 || this.frameFeedback || crop !== null || screenSize.width < screenW || screenSize.height < screenH;
				const targetSize = useScreenFbo ? screenSize : {
					width: screenW,
					height: screenH
				};
				if (useScreenFbo) {
					this._pass.setScreenMipmaps(this.passSettings.second.mipmaps ?? false);
					this._pass.ensureScreenSize(screenSize.width, screenSize.height);
					this._pass.bindScreenFBO();
				} else gl.bindFramebuffer(gl.FRAMEBUFFER, null);
				gl.viewport(0, 0, targetSize.width, targetSize.height);
				gl.clear(gl.COLOR_BUFFER_BIT);
				const mainProgram = this.program;
				this.drawWithProgram(this.secondPassProgram, () => {
					this._pass.bindUniforms();
				}, targetSize);
				this.program = mainProgram;
				if (useScreenFbo) {
					this._pass.swapFeedback();
					gl.bindFramebuffer(gl.FRAMEBUFFER, null);
					gl.viewport(0, 0, screenW, screenH);
					if (crop) this._blitTextureCropped(this._pass.screenAttachment, crop);
					else this._blitTextureToScreen(this._pass.screenAttachment);
				}
			} else gl.clear(gl.COLOR_BUFFER_BIT);
		} else {
			const colorSize = this.passPixelSize("main");
			const mainMip = this.passSettings.main.mipmaps ?? false;
			if (!this._singlePassColor) this._singlePassColor = new RenderTexture(gl, "color");
			this._singlePassColor.mipmaps = mainMip;
			this._singlePassColor.ensureSize(colorSize.width, colorSize.height);
			gl.bindFramebuffer(gl.FRAMEBUFFER, null);
			gl.viewport(0, 0, screenW, screenH);
			if (this.debugView > 0 && this.debugView !== 3) this._drawDebugView();
			else if (this.passSettings.main.enabled) {
				gl.bindFramebuffer(gl.FRAMEBUFFER, this._singlePassColor.fbo);
				gl.viewport(0, 0, colorSize.width, colorSize.height);
				gl.clear(gl.COLOR_BUFFER_BIT);
				this.drawWithProgram(this.program, void 0, colorSize);
				this._singlePassColor.generateMipmaps();
				gl.bindFramebuffer(gl.FRAMEBUFFER, null);
				gl.viewport(0, 0, screenW, screenH);
				if (crop) this._blitTextureCropped(this._singlePassColor.texture, crop);
				else this._blitTextureToScreen(this._singlePassColor.texture);
			} else gl.clear(gl.COLOR_BUFFER_BIT);
		}
		if (this.showDebugThumbnails) {
			const gap = 2;
			const thumbModes = [
				1,
				2,
				3,
				4,
				5,
				6
			];
			const thumbW = 160;
			const thumbH = (screenH - gap) / thumbModes.length;
			const count = thumbModes.length;
			count * (thumbH + gap);
			const startX = screenW - thumbW - 0;
			const startY = gap;
			const prog = this._ensureDebugProgram();
			if (prog) {
				gl.useProgram(prog);
				gl.bindFramebuffer(gl.FRAMEBUFFER, null);
				for (let i = 0; i < count; i++) {
					const mode = thumbModes[i];
					const tex = this.getDebugTexture(mode);
					if (!tex) continue;
					const vy = screenH - thumbH - startY - i * (thumbH + gap);
					gl.viewport(startX, vy, thumbW, thumbH);
					gl.activeTexture(gl.TEXTURE0);
					gl.bindTexture(gl.TEXTURE_2D, tex);
					const locTex = gl.getUniformLocation(prog, "u_debugTex");
					if (locTex) gl.uniform1i(locTex, 0);
					const locMode = gl.getUniformLocation(prog, "u_debugMode");
					if (locMode) gl.uniform1i(locMode, mode);
					gl.bindVertexArray(this.vao);
					gl.drawArrays(gl.TRIANGLES, 0, 3);
					gl.bindVertexArray(null);
				}
				gl.viewport(0, 0, screenW, screenH);
			}
		}
	}
	/**
	* Dev-only: surface the frame's first GL error loudly instead of leaving it as
	* easily-missed Chromium console spam. Call once per frame after render().
	* Reports at most once per sketch (GL errors repeat every frame); re-armed on
	* the next shader load. No-op unless {@link debugCheckGlError} is set.
	*/
	pollGlError() {
		if (!this.debugCheckGlError || this._glErrorReported) return;
		const gl = this._gl;
		const err = gl.getError();
		if (err === gl.NO_ERROR) return;
		this._glErrorReported = true;
		const msg = `GL error ${{
			[gl.INVALID_ENUM]: "INVALID_ENUM",
			[gl.INVALID_VALUE]: "INVALID_VALUE",
			[gl.INVALID_OPERATION]: "INVALID_OPERATION",
			[gl.INVALID_FRAMEBUFFER_OPERATION]: "INVALID_FRAMEBUFFER_OPERATION",
			[gl.OUT_OF_MEMORY]: "OUT_OF_MEMORY",
			[gl.CONTEXT_LOST_WEBGL]: "CONTEXT_LOST_WEBGL"
		}[err] ?? `0x${err.toString(16)}`} during render — likely a framebuffer feedback loop or a stale texture/FBO bind. Reload the page.`;
		console.error("[ShaderCanvas] " + msg);
		this.onGlError?.(msg);
	}
	pointPresentation() {
		const bounds = this.canvas.getBoundingClientRect();
		let output = bounds;
		if (getComputedStyle(this.canvas).objectFit === "contain" && this.canvas.width && this.canvas.height) {
			const scale = Math.min(bounds.width / this.canvas.width, bounds.height / this.canvas.height);
			const width = this.canvas.width * scale;
			const height = this.canvas.height * scale;
			output = new DOMRect(bounds.left + (bounds.width - width) / 2, bounds.top + (bounds.height - height) / 2, width, height);
		}
		const crop = this.presentRect;
		if (!crop || !this.canvas.width || !this.canvas.height) return {
			image: output,
			visible: output
		};
		const scaleX = output.width / this.canvas.width;
		const scaleY = output.height / this.canvas.height;
		const image = new DOMRect(output.left + crop.x * scaleX, output.top + (this.canvas.height - crop.y - crop.h) * scaleY, crop.w * scaleX, crop.h * scaleY);
		const left = Math.max(output.left, image.left);
		const top = Math.max(output.top, image.top);
		const right = Math.min(output.right, image.right);
		const bottom = Math.min(output.bottom, image.bottom);
		return {
			image,
			visible: new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top))
		};
	}
	/** Resize the canvas to match its CSS display size × devicePixelRatio. */
	/**
	* Render at a fixed size instead of following the element.
	*
	* Capture needs the shader running at the output resolution — 1920x1080, 4K
	* — regardless of how big the panel happens to leave the viewport, and
	* everything downstream (u_resolution, the pass FBOs sized from it, the
	* aspect the sketch composes against) then follows for free, because they
	* are all derived from the drawing buffer rather than from the element.
	*
	* Pass null to go back to following the element.
	*/
	setCaptureSize(size) {
		this.captureSize = size;
		this.resize();
	}
	/** The size capture is forcing, if any. */
	getCaptureSize() {
		return this.captureSize;
	}
	captureSize = null;
	/** Viewport override driving the crop modes — see setCaptureViewport. */
	captureViewport = null;
	/** Render every pass at full resolution, ignoring their downsample. */
	captureFullRes = false;
	/**
	* Frame the composition inside the drawing buffer.
	*
	* The rectangle may be bigger than the buffer, in which case the overflow is
	* cropped, or smaller, in which case the remainder is letterboxed. It is not
	* a `gl.viewport`: the sketch renders undistorted into a texture of the
	* rectangle's shape (basePixelSize() takes its size from here) and render()
	* scales that texture into this rectangle at the end of the frame — see
	* _blitTextureCropped for why the viewport cannot do the job. Pass null to
	* fill the buffer.
	*/
	setCaptureViewport(rect) {
		this.captureViewport = rect;
		this.resize();
	}
	/**
	* The rectangle the finished frame is presented into, or null to fill the
	* drawing buffer.
	*
	* Null for a rectangle that already covers the buffer exactly — "stretch",
	* and any crop whose reference aspect matches the output — so those keep
	* presenting with the plain blit they always did. Crop framing only means
	* anything while a capture size is forced.
	*/
	get presentRect() {
		const v = this.captureViewport;
		if (!this.captureSize || !v) return null;
		return v.x === 0 && v.y === 0 && v.w === this.canvas.width && v.h === this.canvas.height ? null : v;
	}
	resize() {
		if (this.captureSize) {
			const { width, height } = this.captureSize;
			if (this.canvas.width !== width || this.canvas.height !== height) {
				this.canvas.width = width;
				this.canvas.height = height;
			}
			this._gl.viewport(0, 0, width, height);
			return;
		}
		const clientWidth = this.canvas.clientWidth;
		const clientHeight = this.canvas.clientHeight;
		if (clientWidth === 0 || clientHeight === 0) {
			this._gl.viewport(0, 0, this.canvas.width, this.canvas.height);
			return;
		}
		const dpr = window.devicePixelRatio || 1;
		const { width, height } = this.limitResolution(Math.floor(clientWidth * dpr), Math.floor(clientHeight * dpr));
		if (this.canvas.width === width && this.canvas.height === height) return;
		this.canvas.width = width;
		this.canvas.height = height;
		this._gl.viewport(0, 0, width, height);
		if (!this._pass && this.hasSecondPass) console.warn("[ShaderCanvas] TwoPass mode selected but no ShaderPass registered. Attach a pass with canvas.attachPass(pass, PassMode.TwoPass) before loading the shader.");
	}
	setupQuad() {
		const gl = this._gl;
		const verts = new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]);
		const buf = gl.createBuffer();
		if (!buf) throw new Error("Failed to create WebGL buffer");
		gl.bindBuffer(gl.ARRAY_BUFFER, buf);
		gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
		const vao = gl.createVertexArray();
		if (!vao) throw new Error("Failed to create WebGL vertex array");
		this.vao = vao;
		gl.bindVertexArray(this.vao);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		gl.bindVertexArray(null);
	}
	compileShaderAsync(type, source) {
		const gl = this._gl;
		const shader = gl.createShader(type);
		if (!shader) throw new Error("Failed to create WebGL shader");
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		return shader;
	}
	createProgramAsync(vert, frag) {
		const gl = this._gl;
		const program = gl.createProgram();
		const vs = this.compileShaderAsync(gl.VERTEX_SHADER, vert);
		const fs = this.compileShaderAsync(gl.FRAGMENT_SHADER, frag);
		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.bindAttribLocation(program, 0, "aPosition");
		gl.linkProgram(program);
		return {
			program,
			vs,
			fs
		};
	}
	compileProgram(vert, frag) {
		const gl = this._gl;
		const program = gl.createProgram();
		if (!program) throw new Error("Failed to create WebGL program");
		const vs = this.compileShader(gl.VERTEX_SHADER, vert);
		const fs = this.compileShader(gl.FRAGMENT_SHADER, frag);
		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.bindAttribLocation(program, 0, "aPosition");
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			const message = gl.getProgramInfoLog(program) ?? "Unknown shader link error";
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			gl.deleteProgram(program);
			throw new Error(`Shader link error: ${message}`);
		}
		gl.deleteShader(vs);
		gl.deleteShader(fs);
		return program;
	}
	compileShader(type, source) {
		const gl = this._gl;
		const shader = gl.createShader(type);
		if (!shader) throw new Error("Failed to create WebGL shader");
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
			const infoLog = gl.getShaderInfoLog(shader) ?? "Unknown shader compile error";
			const mappedErr = this.mapShaderError(infoLog);
			gl.deleteShader(shader);
			const kind = type === gl.VERTEX_SHADER ? "vert" : "frag";
			throw new Error(`Shader compile error (${kind}):\n${mappedErr}`);
		}
		return shader;
	}
	getUniformLocation(name, program = this.program) {
		if (!program) return null;
		let progCache = this.uniformCache.get(program);
		if (!progCache) {
			progCache = /* @__PURE__ */ new Map();
			this.uniformCache.set(program, progCache);
		}
		if (progCache.has(name)) return progCache.get(name);
		const loc = this._gl.getUniformLocation(program, name);
		progCache.set(name, loc);
		return loc;
	}
	applyInteractionUniforms() {
		if (!this.interaction) return;
		for (const [name, values] of this.interaction.frame) if (this.getUniformLocation(name)) this.applyUniform(name, values);
	}
	scalarUniformTypes = /* @__PURE__ */ new WeakMap();
	scalarUniformType(name) {
		const program = this.program;
		if (!program) return;
		let types = this.scalarUniformTypes.get(program);
		if (!types) {
			const gl = this._gl;
			types = /* @__PURE__ */ new Map();
			const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
			for (let i = 0; i < count; i++) {
				const uniform = gl.getActiveUniform(program, i);
				if (uniform) types.set(uniform.name, uniform.type);
			}
			this.scalarUniformTypes.set(program, types);
		}
		return types.get(name);
	}
	applyUniform(name, values) {
		if (!this.program || !this._previewPrograms.has(this.program)) this.lastUniformValues.set(name, values.slice());
		const loc = this.getUniformLocation(name);
		if (!loc) return;
		const gl = this._gl;
		switch (values.length) {
			case 1: {
				const type = this.scalarUniformType(name);
				if (type === gl.INT || type === gl.BOOL) gl.uniform1i(loc, values[0]);
				else if (type === gl.UNSIGNED_INT) gl.uniform1ui(loc, values[0]);
				else gl.uniform1f(loc, values[0]);
				break;
			}
			case 2:
				gl.uniform2f(loc, values[0], values[1]);
				break;
			case 3:
				gl.uniform3f(loc, values[0], values[1], values[2]);
				break;
			case 4:
				gl.uniform4f(loc, values[0], values[1], values[2], values[3]);
				break;
			default: throw new Error(`Unsupported uniform "${name}" with ${values.length} values`);
		}
	}
	finalizePendingRecompile() {
		if (!this.pendingRecompile) return;
		const gl = this._gl;
		const p = this.pendingRecompile;
		if (this.extParallel) {
			if (!gl.getProgramParameter(p.program, this.extParallel.COMPLETION_STATUS_KHR)) return;
		}
		this.pendingRecompile = null;
		const prevPending = new Map(this.pendingUniforms);
		const linked = gl.getProgramParameter(p.program, gl.LINK_STATUS);
		if (linked) {
			if (this.program) gl.deleteProgram(this.program);
			this.program = p.program;
			this.uniformCache.clear();
			this._samplerUniformCache.clear();
			this.pendingUniforms.clear();
			this.fragSource = p.fragSource;
			this.resolvedSource = p.resolvedSource;
			this._pointProgramMode = p.pointMode;
			gl.deleteShader(p.vs);
			gl.deleteShader(p.fs);
			console.log("[ShaderCanvas] Async recompile OK");
			this.clearDebugFunctionCache();
			this.onRecompileSuccess?.();
		} else {
			const fragLog = gl.getShaderInfoLog(p.fs)?.trim();
			const vertLog = gl.getShaderInfoLog(p.vs)?.trim();
			const linkLog = gl.getProgramInfoLog(p.program)?.trim() ?? "Link error";
			const rawMsg = fragLog && fragLog.length > 0 ? this.mapShaderError(fragLog) : vertLog && vertLog.length > 0 ? vertLog : linkLog;
			console.error("[ShaderCanvas] Async recompile FAILED:", rawMsg);
			this.onRecompileError?.(rawMsg);
			p.onError?.(rawMsg);
			gl.deleteShader(p.vs);
			gl.deleteShader(p.fs);
			gl.deleteProgram(p.program);
		}
		let secondPassError = null;
		if (linked && this.hasSecondPass) {
			secondPassError = this.setupSecondPass();
			if (secondPassError) {
				this.onRecompileError?.(secondPassError);
				p.onError?.(secondPassError);
			}
		}
		if (linked && !secondPassError) {
			this._pass?.resetFeedback();
			p.onReady();
		}
		for (const [name, vals] of prevPending) if (!this.pendingUniforms.has(name)) this.pendingUniforms.set(name, vals);
	}
};
var VERT_SOURCE = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPosition;
out vec2 vUV;

void main() {
  vUV = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;
//#endregion
//#region src/shaderlibrary/sketchRenderSession.ts
var SketchRenderSession = class {
	canvas;
	constructor(canvas) {
		this.canvas = canvas;
	}
	prepare(signal, progress) {
		return this.canvas.prepareResources(signal, progress);
	}
	async seek(time, signal) {
		signal?.throwIfAborted();
		await this.canvas.prepareUrlMedia(time);
		signal?.throwIfAborted();
	}
	renderAt(time) {
		this.canvas.time = time;
		this.canvas.render();
	}
	dispose() {
		this.canvas.dispose();
	}
};
//#endregion
export { includeFiles as a, sketchIncludeFiles as c, createInteraction as d, keyConstant as f, setupTimeControls as h, ShaderCanvas as i, ShaderPass as l, setupKioskIdle as m, CORE_INCLUDE_PREFIX as n, registerProjectIncludes as o, configureTimeControls as p, PassMode as r, registerSketchIncludes as s, SketchRenderSession as t, KEY_CODES as u };
