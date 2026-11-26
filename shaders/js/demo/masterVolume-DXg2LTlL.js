import { D as forgetRecentTextureUrl, E as categories, I as requestTextureUrlRefresh, L as setTexturePreviewOverride, N as previewUrl, O as getRecentTextureUrls, R as setTextureUrlFailure, T as allKeys, V as textureGroups, c as audioMuted, d as audioSourceLoaded, f as audioSourceStatus, g as recentAudioUrls, h as masterChanges, j as getTextureUrlFailure, k as getTextureCategory, l as audioSampleRate, m as audioVolume, s as activateAudioSource, t as audioSourceUrl, u as audioSettings, v as setAudioMuted, w as WEBCAM_TEXTURE_KEY, x as DEFAULT_TEXTURE_KEY, y as setAudioVolume } from "./audioSourceUrl-FhsBMQZU.js";
//#region src/publicLinks.ts
function sharePath(kind, id, token) {
	return `/${kind}/${encodeURIComponent(id)}${token ? `?public=${encodeURIComponent(token)}` : ""}`;
}
function isShowcasePlaybackSlug(slug) {
	return slug?.startsWith("showcase.") ?? false;
}
//#endregion
//#region src/shaderlibrary/thirdparty/tweaks/tweaks/styles.js
/**
* @param  {string} name
* @param  {string} firstCol
* @param  {string} secondCol
* @param  {number} steps
* @param  {number} start
* @param  {number} end
* @param  {number} [pow]
* @return {string}
*/
function generateColorValues(name, firstCol, secondCol, steps, start, end, pow = 1) {
	let str = ``;
	for (let i = 0; i < steps; i++) {
		const linear = steps > 1 ? i / (steps - 1) : 0;
		const t = start + (1 - Math.pow(1 - linear, pow)) * (end - start);
		str += `--gui-${name}-${i + 1}: color-mix(in oklch, ${secondCol} ${t}%, ${firstCol});\n`;
	}
	return str;
}
/**
* @param {string} gap
* @param {number} count
* @return {string}
*/
function generateWidthVars(gap, count) {
	let str = "";
	for (let i = 1; i <= count; i++) str += `--gui-width-${i}: calc(${i}lh + (var(${gap}) * ${i - 1}));\n`;
	return str;
}
/**
* @param {string} prefix
* @param {string} prop
* @param {number} count
* @param {string} [extra]
* @return {string}
*/
function generateSizeClasses(prefix, prop, count, extra) {
	let str = "";
	for (let i = 1; i <= count; i++) {
		str += `.gui_root .${prefix}_${i} { ${extra || ""}${prop}: var(--gui-width-${i}); }\n`;
		str += `.gui_root.${prefix}_${i} { ${extra || ""}${prop}: calc(var(--gui-width-${i}) - var(--gui-root-padding) * 2); }\n`;
	}
	return str;
}
/**
* @param {number} count
* @return {string}
*/
/**
* @param {number} count
* @return {string}
*/
function generateGridColsClasses(count) {
	let str = "";
	for (let i = 1; i <= count; i++) str += `.gui_root .grid_cols_${i} { --gui-grid-cols: ${i}; }\n`;
	return str;
}
/**
* @param {string} side - 'top', 'right', 'bottom', or 'left'
* @param {number} min
* @param {number} max
* @return {string}
*/
function generateMarginClasses(side, min, max) {
	let str = "";
	for (let i = min; i <= max; i++) {
		const v = i ? `calc(${i}px * var(--gui-scale))` : "0";
		str += `.gui_root.gui_panel.is_floating.is_anchored.margin_${side}_${i} { --gui-margin-${side}: ${v}; }\n`;
	}
	return str;
}
/**
* @param  {number} count
* @return {string}
*/
function generateFlexClasses(count) {
	let str = "";
	for (let i = 1; i <= count; i++) str += `.gui_root .flex_${i} { flex: none; width: calc(100% / ${count} * ${i}); }\n`;
	return str;
}
/**
* @param {number} maxDepth
* @return {string}
*/
function generateFolderOffsets(maxDepth) {
	let str = "";
	let selector = ".gui_root";
	for (let i = 1; i <= maxDepth; i++) {
		selector += " .folder_content";
		str += `${selector} { --gui-label-offset: calc(var(--gui-gap-x) * 2 * ${i}); }\n`;
	}
	return str;
}
/**
* @param {number} maxDepth
* @return {string}
*/
function generateTreeNodeOffsets(maxDepth) {
	let str = ".gui_root .tree_node > .folder_content { padding-left: calc(var(--gui-width-1) + var(--gui-gap-x)); }\n";
	let selector = ".gui_root";
	for (let i = 1; i <= maxDepth; i++) {
		selector += " .tree_node > .folder_content";
		str += `${selector} { --gui-label-offset: calc(var(--gui-width-1) * ${i} + var(--gui-gap-x)); }\n`;
	}
	return str;
}
/** @type {Record<string, string>} */
var colors = {
	"white": "#ffeedd",
	"black": "#252423",
	"red": "#FF4B4B",
	"corail": "#FF7D36",
	"orange": "#FFA828",
	"yellow": "#FFCC2A",
	"citrus": "#F9F640",
	"lime": "#B7FF54",
	"green": "#8DFF55",
	"turquoise": "#00FFAA",
	"cyan": "#26F2D5",
	"sky": "#05DBE9",
	"sega": "#33B3F1",
	"king": "#4D9CFF",
	"indigo": "#7C85FF",
	"lavender": "#A369FF",
	"purple": "#C06DDF",
	"magenta": "#E962BF",
	"pink": "#FF718B"
};
function generateColorVars() {
	let css = "", i = 1;
	for (const name in colors) css += `--gui-color-${i++}: ${colors[name]};\n`;
	return css;
}
function generateColorClasses() {
	let css = "", i = 1;
	for (const name in colors) {
		const hex = colors[name];
		css += `.gui_root .color_${name},\n`;
		css += `.gui_root .color_${i++} {\n`;
		css += `  --gui-color-fg: ${hex};\n`;
		css += `  --gui-color-bg: ${hex};\n`;
		css += `  --gui-folder-color: ${hex};\n`;
		css += ` }\n`;
	}
	return css;
}
var styles = document.createElement("style");
styles.setAttribute("id", "gui_styles");
styles.textContent = `

  :root { --gui-scale: 1; }

  /** Custom Properties */
  .gui_root {
    ${generateColorVars()}
    --gui-font-sans: system-ui, sans-serif;
    --gui-font-mono: monospace;
    --gui-font-size: calc(12px * var(--gui-scale));
    --gui-font-size-mono: calc(11px * var(--gui-scale));
    --gui-line-height: calc(21px * var(--gui-scale));
    --gui-fg: var(--gui-color-1);
    --gui-bg: var(--gui-color-2);
    --gui-color-fg: var(--gui-fg);
    --gui-color-bg: var(--gui-fg);
    --gui-contour-width: calc(1px * var(--gui-scale));
    --gui-gap-x: calc(2px * var(--gui-scale));
    --gui-gap-y: calc(2px * var(--gui-scale));
    --gui-border-radius: calc(3px * var(--gui-scale));
    --gui-root-padding: calc(6px * var(--gui-scale));
    --gui-panel-min-width: calc(14lh + (var(--gui-gap-x) * 13) + (var(--gui-root-padding) * 2));
    --gui-panel-min-height: calc(1lh + var(--gui-root-padding) * 2);
    --gui-panel-max-height: 100lvh;
    --gui-label-offset: 0px;
    --gui-label-width: var(--gui-width-5);
    --gui-input-padding: calc(6px * var(--gui-scale));
    ${generateWidthVars("--gui-gap-x", 20)}
  }

  .gui_root * {
    --gui-color-panel-header-fg: var(--gui-color-fg-1);
    --gui-color-panel-header-bg: var(--gui-color-bg-6);

    --gui-color-input-fg: var(--gui-color-fg-3);
    --gui-color-input-bg: var(--gui-color-bg-5);
    --gui-color-input-hover-fg: var(--gui-color-fg-1);
    --gui-color-input-hover-bg: var(--gui-color-bg-4);

    --gui-color-action-fg: var(--gui-color-fg-2);
    --gui-color-action-bg: var(--gui-color-bg-4);
    --gui-color-action-hover-fg: var(--gui-color-fg-1);
    --gui-color-action-hover-bg: var(--gui-color-bg-3);
    --gui-color-action-active-fg: var(--gui-color-fg-4);
    --gui-color-action-active-bg: var(--gui-color-bg-4);

    --gui-color-action-primary-fg: var(--gui-color-fg-2);
    --gui-color-action-primary-bg: var(--gui-color-bg-3);
    --gui-color-action-primary-hover-fg: var(--gui-color-fg-1);
    --gui-color-action-primary-hover-bg: var(--gui-color-bg-1);
    --gui-color-action-primary-active-fg: var(--gui-color-fg-1);
    --gui-color-action-primary-active-bg: var(--gui-color-fg-5);
    --gui-color-action-primary-active-hover-fg: var(--gui-color-fg-1);
    --gui-color-action-primary-active-hover-bg: var(--gui-color-fg-5);
    --gui-color-action-primary-active-focus-fg: var(--gui-color-fg-1);
    --gui-color-action-primary-active-focus-bg: var(--gui-color-fg-5);

    --gui-color-toggle-fg: var(--gui-color-bg-4);
    --gui-color-toggle-bg: var(--gui-color-fg-2);
    --gui-color-toggle-hover-fg: var(--gui-color-bg-3);
    --gui-color-toggle-hover-bg: var(--gui-color-fg-2);
    --gui-color-toggle-active-fg: var(--gui-color-fg-1);
    --gui-color-toggle-active-bg: var(--gui-color-bg-2);
    --gui-color-toggle-active-hover-fg: var(--gui-color-fg-1);
    --gui-color-toggle-active-hover-bg: var(--gui-color-bg-1);
    --gui-color-toggle-active-focus-fg: var(--gui-color-fg-1);
    --gui-color-toggle-active-focus-bg: var(--gui-color-bg-1);

    --gui-color-folder-fg: var(--gui-color-fg-3);
    --gui-color-folder-bg: var(--gui-color-bg-5);
    --gui-color-folder-hover-fg: var(--gui-color-fg-2);
    --gui-color-folder-hover-bg: var(--gui-color-bg-3);
    --gui-color-folder-active-fg: var(--gui-color-fg-1);
    --gui-color-folder-active-bg: var(--gui-color-bg-4);
    --gui-color-folder-active-hover-fg: var(--gui-color-fg-1);
    --gui-color-folder-active-hover-bg: var(--gui-color-bg-3);

    --gui-color-label-fg: var(--gui-color-fg-4);
    --gui-color-label-hover-fg: var(--gui-color-fg-1);
  }

  /** Color System */
  .gui_root, .gui_root * {
    ${generateColorValues("color-fg", "var(--gui-color-fg)", "var(--gui-bg)", 6, 0, 40, 1.5)}
    ${generateColorValues("color-bg", "var(--gui-color-bg)", "var(--gui-bg)", 6, 60, 100, 1.25)}
  }

  /** Global Reset */
  /** Ugly, and probably not the most performant css selector ever created, but it seems to work well to properly reset everything */
  .gui_root,
  .gui_root *:not(.html *):where(:not(svg):not(svg *)), /** Needed otherwise some SVG elements won't be rendered */
  .gui_root *:not(.html *)::before,
  .gui_root *:not(.html *)::after { all: revert }

  .gui_root,
  .gui_root *:not(.html *),
  .gui_root *:not(.html *)::before,
  .gui_root *:not(.html *)::after {
    -webkit-font-smoothing: antialiased;
    -webkit-text-stroke-width: 0;
    font-variation-settings: normal;
    letter-spacing: normal;
    word-spacing: normal;
    text-transform: none;
    text-indent: 0;
    font-style: normal;
    font-stretch: 100%;
    direction: ltr;
    writing-mode: horizontal-tb;
    text-shadow: none;
    user-select: none;
    display: block;
    position: relative;
    z-index: 1;
    box-sizing: border-box;
    border: none;
    margin: 0;
    padding: 0;
    font-size: var(--gui-font-size);
    line-height: var(--gui-line-height);
    font-family: var(--gui-font-sans);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    text-align: left;
    text-decoration: none;
    outline: none;
    inset: auto;
  }
  .gui_root *:not(.html *)::before,
  .gui_root *:not(.html *)::after {
    pointer-events: none;
    position: absolute;
    background-color: transparent;
  }
  .gui_root *::selection {
    background-color: var(--gui-color-fg);
    color: var(--gui-bg);
  }

  /** Layout */
  .gui_root.row,
  .gui_root.col,
  .gui_root .row,
  .gui_root .col {
    width: 100%;
    display: flex;
    align-items: flex-start;
  }
  .gui_root.row,
  .gui_root .row {
    flex-direction: row;
    min-height: 1lh;
    margin-bottom: var(--gui-gap-y);
    gap: var(--gui-gap-x);
    background-color: transparent;
  }
  .gui_root.col,
  .gui_root .col {
    flex-direction: column;
  }
  .gui_root .texture_picker {
    gap: var(--gui-gap-y);
  }
  .gui_root .texture_value > .texture_controls {
    flex: 1;
    width: auto;
  }
  .gui_root .texture_controls > .category_file_row {
    width: 100%;
    padding-inline: var(--gui-gap-x);
  }
  .gui_root .category_file_row > .ui_item {
    flex: 1;
    min-width: 0;
  }
  .gui_root .texture_controls > .tex_nav {
    padding-inline: var(--gui-gap-x);
  }
  .gui_root .texture_preview {
    flex: 0 0 calc(3lh + var(--gui-gap-y));
    width: calc(3lh + var(--gui-gap-y));
    height: calc(3lh + var(--gui-gap-y));
    max-height: 100%;
    aspect-ratio: 1;
    overflow: hidden;
    background: var(--gui-color-input-bg);
  }
  .gui_root .texture_preview img,
  .gui_root .texture_preview video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /** Popup */
  html:has(.gui_popup_window),
  .gui_popup_window {
    overflow: hidden;
    overscroll-behavior-y: none;
    background: var(--gui-bg);
  }
  .gui_popup_window {
    position: absolute;
    overflow-y: auto;
    width: calc(100%);
    height: calc(100%);
    top: 0;
    left: 0;
    padding: var(--gui-root-padding);
    margin: 0;
    overflow: auto;
    color: var(--gui-fg);
    background: var(--gui-bg);
  }
  .gui_popup_window .panel_content {
    padding-bottom: var(--gui-root-padding);
  }

  /** Base UI */
  .gui_root .label,
  .gui_root h2,
  .gui_root .ui_item {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .gui_root .label {
    display: inline-flex;
    position: relative;
    color: var(--gui-color-label-fg);
    flex-shrink: 0;
    width: calc(var(--gui-label-width) - var(--gui-label-offset));
    padding-left: var(--gui-input-padding);
    background-color: transparent;
  }
  .gui_root .label:empty {
    display: none;
  }
  .gui_root .label:hover,
  .gui_root .label:has(~ *:hover) {
    color: var(--gui-color-label-hover-fg);
  }
  .gui_root .label[disabled] {
    pointer-events: none;
  }
  .gui_root .ui_item {
    color: var(--gui-color-input-fg);
    flex-shrink: 1;
    width: 100%;
    min-height: 1lh;
    border: calc(var(--gui-gap-y) * .5) calc(var(--gui-gap-x) * .5);
    border-radius: var(--gui-border-radius);
    padding-left: var(--gui-input-padding);
    padding-right: var(--gui-input-padding);
    background-color: var(--gui-color-input-bg);
  }
  .gui_root .ui_item:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 var(--gui-contour-width) var(--gui-color-fg-1);
  }
  .gui_root .ui_input {
    font-family: var(--gui-font-mono);
    font-size: var(--gui-font-size-mono);
  }
  .gui_root .ui_input:hover,
  .gui_root .ui_input:focus-visible,
  .gui_root .select_input_wrapper:hover .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .label:hover ~ .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .label:hover ~ .fieldset_input .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .label:hover ~ .select_input_wrapper .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .label:hover ~ .scrubber_slider.is_clamped .scrubber_slider_progress,
  .gui_root .width_label:hover ~ .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .width_label:hover ~ .fieldset_input .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .width_label:hover ~ .select_input_wrapper .ui_input:not(.is_active):not([disabled]):not([inert]),
  .gui_root .width_label:hover ~ .scrubber_slider.is_clamped .scrubber_slider_progress {
    color: var(--gui-color-input-hover-fg);
    background-color: var(--gui-color-input-hover-bg);
  }
  .gui_root [disabled] {
    pointer-events: none;
    --gui-color-input-fg: var(--gui-color-bg-4);
    --gui-color-input-bg: var(--gui-color-bg-6);
    --gui-color-action-fg: var(--gui-color-bg-4);
    --gui-color-action-bg: var(--gui-color-bg-6);
    --gui-color-action-primary-fg: var(--gui-color-bg-4);
    --gui-color-action-primary-bg: var(--gui-color-bg-6);
    --gui-color-label-fg: var(--gui-color-bg-4);
    --gui-color-toggle-fg: var(--gui-color-bg-5);
    --gui-color-toggle-bg: var(--gui-color-bg-4);
    --gui-color-toggle-active-fg: var(--gui-color-bg-3);
    --gui-color-toggle-active-bg: var(--gui-color-bg-5);
  }
  .gui_root [readonly] {
    pointer-events: none;
  }
  .gui_root .ui_input::placeholder {
    color: var(--gui-color-fg-5);
  }
  .gui_root div.ui_input {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .gui_root .ui_action {
    color: var(--gui-color-action-fg);
    background-color: var(--gui-color-action-bg);
    font-family: var(--gui-font-sans);
  }
  .gui_root .ui_action:hover,
  .gui_root .ui_action:focus-visible,
  .gui_root .label:hover ~ .ui_action:not(.is_active):not([disabled]):not([inert]),
  .gui_root .label:hover ~ .fieldset_input .ui_action:not(.is_active):not([disabled]):not([inert]),
  .gui_root .width_label:hover ~ .ui_action:not(.is_active):not([disabled]):not([inert]),
  .gui_root .width_label:hover ~ .fieldset_input .ui_action:not(.is_active):not([disabled]):not([inert]) {
    color: var(--gui-color-action-hover-fg);
    background-color: var(--gui-color-action-hover-bg);
  }
  .gui_root .ui_button:not(:disabled):hover,
  .gui_root .ui_action:not(:disabled):hover {
    cursor: default;
  }
  .gui_root .ui_action:active {
    color: var(--gui-color-action-active-fg);
    background-color: var(--gui-color-action-active-bg);
  }
  .gui_root .ui_button {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    font-family: var(--gui-font-sans);
  }
  .gui_root .fieldset_input {
    display: flex;
    gap: var(--gui-gap-x);
  }

  /** Panel */
  .gui_root.gui_panel {
    overflow-y: auto;
    overscroll-behavior-y: none;
    width: 100%;
    color: var(--gui-color-fg);
    background-color: var(--gui-bg);
    border-radius: calc(var(--gui-border-radius) + var(--gui-root-padding));
  }
  .gui_root.gui_panel:not(:empty) {
    border: var(--gui-root-padding) solid var(--gui-bg);
  }
  .gui_root.gui_panel.is_floating {
    position: fixed;
    /*contain: layout style;*/
    z-index: 1000000;
    top: 0;
    right: 0;
    border-radius: calc(var(--gui-border-radius) + var(--gui-root-padding));
    /*background-clip: padding-box;*/
  }
  .gui_root.gui_panel.is_floating:not([class*="width_"]) {
    width: var(--gui-panel-min-width);
    min-width: var(--gui-panel-min-width);
  }
  .gui_root.gui_panel.is_floating:not([class*="height_"]) {
    min-height: var(--gui-panel-min-height);
  }
  .gui_root.gui_panel.is_floating:not([class*="height_"]):has(.panel_header),
  .gui_root.gui_panel.is_floating:not([class*="height_"]):has(.panel_footer) {
    min-height: calc(var(--gui-panel-min-height) + var(--gui-root-padding) + calc(1lh + (var(--gui-gap-y) * 1)));
  }
  .gui_root.gui_panel.is_floating:not([class*="height_"]):has(.panel_footer):has(.panel_header) {
    min-height: calc(var(--gui-panel-min-height) + var(--gui-root-padding) + calc(1lh + (var(--gui-gap-y) * 2)));
  }
  .gui_root.gui_panel.is_floating:not(:empty) {
    box-shadow: 0 0 0 var(--gui-contour-width) var(--gui-color-bg-4);
  }
  .gui_root.gui_panel.is_floating.top_left,
  .gui_root.gui_panel.is_floating.bottom_left { right: auto; left: 0; }
  .gui_root.gui_panel.is_floating.bottom_left,
  .gui_root.gui_panel.is_floating.bottom_right { top: auto; bottom: 0; }
  .gui_root.gui_panel.is_hidden {
    overflow: hidden;
    width: auto!important;
    height: auto!important;
    min-width: 0!important;
    min-height: 0!important;
    max-height: none!important;
  }
  .gui_root.gui_panel.is_hidden:not(:has(> :not(.gui_scroll_content:empty))) {
    border: 0!important;
  }
  .gui_root .gui_scroll_content {
    display: flex;
    flex-direction: column;
  }
 .gui_root .panel_bar {
    display: flex;
    justify-content: space-between;
    position: sticky;
    z-index: 10000;
    color: var(--gui-color-panel-header-fg);
    background: var(--gui-color-panel-header-bg);
    box-shadow: 0 0 0 var(--gui-gap-y) var(--gui-bg);
    border-radius: 0;
    box-shadow: 0 calc(var(--gui-root-padding) * 1) 0 0 var(--gui-bg), 0 calc(var(--gui-root-padding) * -1) 0 0 var(--gui-bg);
    margin-bottom: var(--gui-root-padding);
  }
  .gui_root .panel_header {
    top: 0px;
  }
  .gui_root .panel_footer {
    margin-top: calc(var(--gui-root-padding) - var(--gui-gap-y));
  }
  .gui_root .panel_bar .ui_button {
    z-index: 1;
  }
  .gui_root .panel_title {
    position: absolute;
    display: block;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    padding: 0 var(--gui-width-2);
    z-index: 0;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    color: var(--gui-color-fg-4);
    touch-action: none;
    flex-shrink: 1;
    width: 100%;
    text-align: center;
    font-weight: 700;
  }
  .gui_root.gui_panel.is_floating:not(.is_hidden) .panel_title {
    width: 100%;
    cursor: grab;
  }
  .gui_root.gui_panel.is_floating .panel_title:active {
    cursor: grabbing;
  }
  .gui_root.gui_panel.is_floating.is_anchored {
    --gui-margin-top: 0;
    --gui-margin-right: 0;
    --gui-margin-bottom: 0;
    --gui-margin-left: 0;
    margin: var(--gui-margin-top) var(--gui-margin-right) var(--gui-margin-bottom) var(--gui-margin-left);
    max-height: 100%;
    overflow: auto;
  }
  .gui_root.gui_panel.is_floating.is_anchored .panel_title {
    cursor: default;
  }
  .gui_root.gui_panel.is_floating.is_anchored .panel_title:active {
    cursor: default;
  }

  /** Toggle Button / tabs */
  .gui_root .toggle_group {
    gap: var(--gui-gap-x);
    display: flex;
    flex-shrink: 0;
  }
  .gui_root .toggle_group .ui_button {
    display: flex;
  }
  .gui_root .toggle_button_input.is_active {
    color: var(--gui-color-toggle-active-fg);
    background-color: var(--gui-color-toggle-active-bg);
  }
  .gui_root .toggle_button_input.is_active:hover {
    color: var(--gui-color-toggle-active-hover-fg);
    background-color: var(--gui-color-toggle-active-hover-bg);
  }
  .gui_root .toggle_button_input.is_active:focus-visible {
    color: var(--gui-color-toggle-active-focus-fg);
    background-color: var(--gui-color-toggle-active-focus-bg);
    /*box-shadow: inset 0 0 0 var(--gui-contour-width) var(--gui-color-toggle-active-focus-bg), inset 0 0 0 calc(2px * var(--gui-scale)) var(--gui-color-toggle-active-focus-fg);*/
  }

  .gui_root .button_primary {
    color: var(--gui-color-action-primary-fg);
    background-color: var(--gui-color-action-primary-bg);
  }
  .gui_root .button_primary:hover {
    color: var(--gui-color-action-primary-hover-fg);
    background-color: var(--gui-color-action-primary-hover-bg);
  }
  .gui_root .button_primary:focus-visible {
    color: var(--gui-color-action-primary-hover-fg);
    background-color: var(--gui-color-action-primary-hover-bg);
  }
  .gui_root .button_primary.is_active {
    color: var(--gui-color-action-primary-active-fg);
    background-color: var(--gui-color-action-primary-active-bg);
  }
  .gui_root .button_primary.is_active:hover {
    color: var(--gui-color-action-primary-active-hover-fg);
    background-color: var(--gui-color-action-primary-active-hover-bg);
  }
  .gui_root .button_primary.is_active:focus-visible {
    color: var(--gui-color-action-primary-active-focus-fg);
    background-color: var(--gui-color-action-primary-active-focus-bg);
  }

  /** Folders */
  .gui_root .folder,
  .gui_root .header,
  .gui_root .header_row .toggle_button_input {
    font-weight: 700;
  }
  .gui_root .folder {
    background-color: var(--gui-bg);
  }
  /** Prevents folders from shrinking when their parent have width utility classes set (like width_6) and only resize the actual folder button */
  .gui_root .folder.ui_heading,
  .gui_root .folder.ui_heading .header_row {
    width: 100%;
  }
  .gui_root .folder::before {
    content: "";
    z-index: 21; /* Sticky row have zIndex set to 20, this must be on top */
    top: 1lh;
    left: 0;
    bottom: var(--gui-gap-y);
    border-right: var(--gui-gap-x) solid var(--gui-color-folder-active-bg);
  }
  .gui_root .folder:has(> .header_row > h2)::before {
    display: none;
  }
  .gui_root .tree_node.folder::before {
    z-index: 20; /* Tree nodes lines must be go bellow the buttons */
    left: calc(.5lh - var(--gui-contour-width));
    border-right: var(--gui-contour-width) solid var(--gui-color-folder-active-bg);
  }
  .gui_root .tree_node > .header_row {
    position: sticky;
    z-index: 99999999;
    top: calc(1lh + var(--gui-root-padding));
    background-color: var(--gui-bg);
    box-shadow: 0 calc(var(--gui-gap-y) * -1) 0 0 var(--gui-bg), 0 calc(var(--gui-gap-y) * 1) 0 0 var(--gui-bg);
  }
  .gui_root > .folder::before,
  .gui_root > .panel_content > .folder:last-child::before {
    border-bottom-left-radius: var(--gui-border-radius);
  }
  .gui_root .folder:has( > .header_row:hover)::before {
    border-color: var(--gui-color-folder-active-hover-bg);
  }
  .gui_root .folder:has( > .header_row .ui_button:first-child:focus-visible)::before {
    border-color: var(--gui-color-folder-active-hover-fg);
  }
  .gui_root .folder > .folder_content {
    --gui-color-fg: var(--gui-fg);
    --gui-color-bg: var(--gui-fg);
    overflow: visible;
    padding-left: calc(var(--gui-gap-x) * 2);
  }
  :where(.gui_root .folder_content) > .folder {
    --gui-color-fg: var(--gui-folder-color, var(--gui-fg));
    --gui-color-bg: var(--gui-folder-color, var(--gui-fg));
  }
  ${generateFolderOffsets(10)}
  ${generateTreeNodeOffsets(10)}
  .gui_root .folder:has(> .header_row > h2) > .folder_content {
    --gui-label-offset: 0px;
    padding-left: 0;
  }
  .gui_root .header_row > .toggle_group {
    display: contents;
  }
  .gui_root .tabs_row {
    gap: 0;
  }
  .gui_root .header_row > .toggle_button_input:first-child .icon:last-child {
    position: absolute;
    top: 0;
    right: 0;
  }
  /* :first-child makes sure to only target the toggle button used as folder */
  .gui_root .header_row > .toggle_button_input:first-child {
    color: var(--gui-color-folder-fg);
    background-color: var(--gui-color-folder-bg);
    justify-content: flex-start;
  }
  .gui_root .header_row > .toggle_button_input:first-child.is_active {
    color: var(--gui-color-folder-active-fg);
    background-color: var(--gui-color-folder-active-bg);
  }
  .gui_root .header_row:not(.tree_node) > .toggle_button_input:first-child.is_active {
    border-bottom-left-radius: 0;
  }
  .gui_root .header_row > .toggle_button_input:first-child:hover,
  .gui_root .header_row > .toggle_button_input:first-child:focus-visible {
    color: var(--gui-color-folder-hover-fg);
    background-color: var(--gui-color-folder-hover-bg);
  }
  .gui_root .header_row > .toggle_button_input.is_active:first-child:hover,
  .gui_root .header_row > .toggle_button_input.is_active:first-child:focus-visible {
    color: var(--gui-color-folder-active-hover-fg);
    background-color: var(--gui-color-folder-active-hover-bg);
  }
  .gui_root .header_row h2.header {
    background-color: transparent;
    color: var(--gui-color-bg-1);
  }
  /** Tree-style folder */
  .gui_root .header_row > .toggle_button_input.tree_node,
  .gui_root .header_row > .toggle_button_input.tree_node.is_active {
    background-color: transparent;
    flex-direction: row-reverse;
    justify-content: flex-end;
    padding-left: 0;
    gap: calc(var(--gui-input-padding) + var(--gui-gap-x));
  }
  .gui_root .header_row > .toggle_button_input.tree_node:first-child .icon:last-child {
    position: relative;
  }

  /** Range */
  .gui_root .range_input {
    --pad: .125rem;
    --thumb-width: calc(2px * var(--gui-scale));
    --thumb-height: var(--gui-width-1);
    appearance: none;
    padding: 0 var(--pad);
  }
  .gui_root .range_input.height_2 { --thumb-height: var(--gui-width-2); }
  .gui_root .range_input.height_3 { --thumb-height: var(--gui-width-3); }
  .gui_root .range_input + .number_input {
    min-width: var(--gui-width-3);
  }
  .gui_root .number_row .range_input,
  .gui_root .slider_row .range_input {
    width: 200%;
  }
  .gui_root .range_input:not(:disabled):hover {
    cursor: pointer;
  }
  .gui_root .range_input:not(:disabled):active {
    cursor: grabbing;
  }
  .gui_root .range_input:hover,
  .gui_root .range_input:focus-visible {
    --marker: linear-gradient(var(--gui-color-fg-5), var(--gui-color-fg-5));
    background-image: var(--marker), var(--marker), var(--marker);
    background-size: var(--gui-contour-width) calc(var(--thumb-width) * 3);
    background-position: 25% center, center center, 75% center;
    background-repeat: no-repeat;
    background-origin: content-box;
  }
  .gui_root .range_input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: var(--thumb-width);
    height: var(--thumb-height);
    border-radius: var(--gui-contour-width);
    background-color: currentColor;
  }
  .gui_root .range_input::-webkit-slider-thumb:active {
    cursor: grabbing;
  }
  .gui_root .range_input::-moz-range-thumb {
    border: none;
    width: var(--thumb-width);
    height: var(--thumb-height);
    border-radius: var(--gui-contour-width);
    background-color: currentColor;
  }
  .gui_root .range_input::-moz-range-thumb:active {
    cursor: grabbing;
  }

  /** Range Slider */
  .gui_root .scrubber_slider {
    --gui-color-fg: var(--gui-color-1);
    --gui-color-bg: var(--gui-color-1);
    --thumb-offset: calc(3px * var(--gui-scale)); /* 2px pad + 1px (half of 2px main thumb) */
    position: relative;
    width: 100%;
    height: 1lh;
  }
  .gui_root .scrubber_slider,
  .gui_root .scrubber_slider[disabled],
  .gui_root .scrubber_slider[disabled]:hover {
    background-color: transparent;
  }
  .gui_root .scrubber_slider:hover {
    background-color: var(--gui-color-bg-4);
  }
  .gui_root .scrubber_slider.is_clamped:hover {
    background-color: transparent;
  }
  .gui_root .scrubber_slider_progress,
  .gui_root .scrubber_slider_clamp {
    pointer-events: none;
    position: absolute;
    top: 0;
    height: 1lh;
    left: calc(var(--thumb-offset) * (1 - var(--clamp-left, 0) / 50) + var(--clamp-left, 0) * 1%);
    right: calc(var(--thumb-offset) * (1 - var(--clamp-right, 0) / 50) + var(--clamp-right, 0) * 1%);
    scale: 0;
  }
  .gui_root .scrubber_slider.is_clamped .scrubber_slider_progress,
  .gui_root .scrubber_slider.is_clamped .scrubber_slider_clamp {
    scale: 1;
  }
  .gui_root .scrubber_slider_progress {
    z-index: 0;
    background-color: var(--gui-color-bg-5);
    box-shadow: calc(-2px * var(--gui-scale)) 0 0 0 var(--gui-color-bg-5), calc(2px * var(--gui-scale)) 0 0 0 var(--gui-color-bg-5);
    border-top: var(--gui-contour-width) solid var(--gui-color-bg-4);
    border-bottom: var(--gui-contour-width) solid var(--gui-color-bg-4);
  }
  .gui_root .scrubber_slider.is_clamped:hover .scrubber_slider_progress {
    background-color: var(--gui-color-bg-4);
    box-shadow: calc(-2px * var(--gui-scale)) 0 0 0 var(--gui-color-bg-4), calc(2px * var(--gui-scale)) 0 0 0 var(--gui-color-bg-4);
  }
  .gui_root .scrubber_slider.is_clamped:has(.range_input:nth-of-type(1):focus-visible) .scrubber_slider_progress {
    border-top: var(--gui-contour-width) solid var(--gui-color-fg-6);
    border-bottom: var(--gui-contour-width) solid var(--gui-color-fg-6);
  }
  .gui_root .scrubber_slider_clamp {
    z-index: 3;
  }
  .gui_root .scrubber_slider_clamp::before,
  .gui_root .scrubber_slider_clamp::after {
    content: "";
    top: 0;
    height: 1lh;
    width: calc(3px * var(--gui-scale));
    border: var(--gui-contour-width) solid var(--gui-color-fg-4);
  }
  .gui_root .scrubber_slider_clamp::before {
    border-radius: var(--gui-border-radius) 0 0 var(--gui-border-radius);
    right: 100%;
    border-right: none;
    border-left-width: calc(2px * var(--gui-scale));
  }
  .gui_root .scrubber_slider_clamp::after {
    border-radius: 0 var(--gui-border-radius) var(--gui-border-radius) 0;
    left: 100%;
    border-left: none;
    border-right-width: calc(2px * var(--gui-scale));
  }
  .gui_root .scrubber_tooltip {
   position: fixed;
   z-index: 99999999;
   left: 0;
   top: calc(var(--gui-gap-y) * -1);
   transform: translate(-50%, -100%);
   font-family: var(--gui-font-mono);
   font-size: var(--gui-font-size-mono);
   padding: 0 var(--gui-input-padding);
   border-radius: var(--gui-border-radius);
   pointer-events: none;
   opacity: 0;
   white-space: nowrap;
  }
  .gui_root .scrubber_tooltip.is_scrubbing {
    opacity: 1;
  }
  .gui_root .scrubber_slider_row .number_input {
    width: 50%;
  }
  .gui_root .scrubber_slider .range_input {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--gui-color-bg-5);
  }
  .gui_root .scrubber_slider .range_input[disabled] {
    --gui-color-bg-1: var(--gui-color-bg-4);
    --gui-color-bg-3: var(--gui-color-bg-4);
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(1) {
    z-index: 1;
    background-repeat: repeat-x;
    background-origin: content-box;
    background-color: transparent;
    backface-visibility: hidden;
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(1)::-webkit-slider-thumb {
    height: calc(var(--gui-width-1) - 4px * var(--gui-scale));
    background-color: var(--gui-color-3);
  }
  .gui_root .scrubber_slider .range_input[disabled]:nth-of-type(1)::-webkit-slider-thumb {
    background-color: var(--gui-color-bg-2);
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(1)::-moz-range-thumb {
    height: calc(var(--gui-width-1) - 4px * var(--gui-scale));
    background-color: var(--gui-color-3);
  }
  .gui_root .scrubber_slider .range_input[disabled]:nth-of-type(1)::-moz-range-thumb {
    background-color: var(--gui-color-bg-2);
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(2),
  .gui_root .scrubber_slider .range_input:nth-of-type(3) {
    pointer-events: none;
    z-index: 3;
    background: none;
    width: calc(100% + 4px * var(--gui-scale));
    left: calc(-2px * var(--gui-scale));
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(1):focus-visible,
  .gui_root .scrubber_slider .range_input:nth-of-type(2):focus-visible,
  .gui_root .scrubber_slider .range_input:nth-of-type(3):focus-visible {
    box-shadow: none;
  }
  .gui_root .scrubber_slider:has(.range_input:nth-of-type(2):hover) .scrubber_slider_clamp::before,
  .gui_root .scrubber_slider:has(.range_input:nth-of-type(2):focus-visible) .scrubber_slider_clamp::before {
    border-color: var(--gui-color-action-hover-fg);
  }
  .gui_root .scrubber_slider:has(.range_input:nth-of-type(3):hover) .scrubber_slider_clamp::after,
  .gui_root .scrubber_slider:has(.range_input:nth-of-type(3):focus-visible) .scrubber_slider_clamp::after {
    border-color: var(--gui-color-action-hover-fg);
  }
  .gui_root .scrubber_slider:has(.range_input:nth-of-type(2):focus-visible) .scrubber_slider_progress,
  .gui_root .scrubber_slider:has(.range_input:nth-of-type(3):focus-visible) .scrubber_slider_progress {
    background-color: var(--gui-color-bg-5);
  }
  .gui_root .scrubber_slider:not(.is_clamped) .range_input:nth-of-type(1):focus-visible {
    background-color: var(--gui-color-bg-5);
  }
  .gui_root .scrubber_slider.is_clamped:focus-visible {
    box-shadow: none;
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(1):focus-visible::-webkit-slider-thumb {
    box-shadow: 0 0 0 var(--gui-contour-width) var(--gui-bg), 0 0 0 calc(2px * var(--gui-scale)) var(--gui-fg);
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(2):not([readonly])::-webkit-slider-thumb,
  .gui_root .scrubber_slider .range_input:nth-of-type(3):not([readonly])::-webkit-slider-thumb {
    pointer-events: all;
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(2)::-webkit-slider-thumb,
  .gui_root .scrubber_slider .range_input:nth-of-type(3)::-webkit-slider-thumb {
    height: 1lh;
    width: calc(8px * var(--gui-scale));
    background-color: transparent;
    cursor: col-resize;
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(1):focus-visible::-moz-range-thumb {
    box-shadow: 0 0 0 var(--gui-contour-width) var(--gui-bg), 0 0 0 calc(2px * var(--gui-scale)) var(--gui-fg);
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(2):not([readonly])::-moz-range-thumb,
  .gui_root .scrubber_slider .range_input:nth-of-type(3):not([readonly])::-moz-range-thumb {
    pointer-events: all;
  }
  .gui_root .scrubber_slider .range_input:nth-of-type(2)::-moz-range-thumb,
  .gui_root .scrubber_slider .range_input:nth-of-type(3)::-moz-range-thumb {
    height: 1lh;
    width: calc(8px * var(--gui-scale));
    background-color: transparent;
    cursor: col-resize;
  }

  /** Checkbox */
  .gui_root .checkbox_input {
    appearance: none;
    flex: none;
    width: 1lh;
  }
  .gui_root .checkbox_input:checked::after {
    content: "";
    top: calc(50% - var(--gui-contour-width));
    left: 50%;
    height: .4lh;
    width: .2lh;
    color: inherit;
    border-bottom: calc(2px * var(--gui-scale)) solid currentColor;
    border-right: calc(2px * var(--gui-scale)) solid currentColor;
    background-color: transparent;
    transform: translate(-50%, -50%) rotate(45deg);
  }

  /** Select */
  .gui_root .select_input_wrapper {
    padding: 0;
    width: 100%;
  }
  .gui_root .select_input_wrapper .icon {
    position: absolute;
    top: 0;
    right: 0;
  }
  .gui_root .select_input {
    appearance: none;
    width: 100%;
    padding-left: var(--gui-input-padding);
    padding-right: 1lh;
  }

  /** Color */
  .gui_root .color_input {
    --color: #000;
    --alpha: 1;
    flex: none;
    width: 1lh;
    height: 1lh;
    padding: 0;
  }
  .gui_root .color_input::before,
  .gui_root .color_input::after {
    content: "";
    inset: 0;
    border-radius: var(--gui-border-radius);
  }
  .gui_root .color_input::before {
    background-color: #000;
  }
  .gui_root .color_input::after {
    opacity: var(--alpha);
    background-color: var(--color);
  }
  .gui_root .color_input:hover::after,
  .gui_root .color_input:focus-visible::after,
  .gui_root .color_input:hover::before,
  .gui_root .color_input:focus-visible::before {
    content: "";
    box-shadow: inset 0 0 0 var(--gui-contour-width) var(--gui-color-input-hover-fg), inset 0 0 0 calc(var(--gui-contour-width) * 2) var(--gui-bg);
  }

  /** Plot Line */
  .gui_root .plot_line_canvas {
    flex: 2.5;
    width: 100%;
    padding-left: 0;
    padding-right: 0;
  }
  .gui_root .plot_line_canvas > svg {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .gui_root .plot_line_canvas path {
    fill: none;
    vector-effect: non-scaling-stroke;
  }

  /** Point2D */
  .gui_root .point2d_area {
    overflow: visible;
    flex: 1;
    width: 100%;
    padding-left: 0;
    padding-right: 0;
  }

  /** Shared height from --gui-rows */
  .gui_root .plot_line_canvas,
  .gui_root .point2d_area {
    height: calc(var(--gui-rows) * (1lh + var(--gui-gap-y)) - var(--gui-gap-y));
  }
  .gui_root .plot_line_canvas path {
    stroke: currentColor;
  }
  .gui_root .grid_square {
    background-image:
      linear-gradient(to right, var(--gui-color-bg-4) var(--gui-contour-width), transparent var(--gui-contour-width)),
      linear-gradient(to bottom, var(--gui-color-bg-4) var(--gui-contour-width), transparent var(--gui-contour-width));
    background-size: calc((100% + var(--gui-contour-width)) / var(--gui-grid-cols)) calc((100% + var(--gui-contour-width)) / var(--gui-rows));
    background-position: calc(var(--gui-contour-width) * -1) calc(var(--gui-contour-width) * -1);
  }
  .gui_root .grid_dot {
    background-image: radial-gradient(circle, var(--gui-color-bg-2) var(--gui-contour-width), transparent var(--gui-contour-width));
    background-size: calc((100% + 20px + 2px * var(--gui-scale)) / var(--gui-grid-cols)) calc((100% + 2px * var(--gui-scale)) / var(--gui-rows));
    background-position: calc(-50% - 20px - 2px * var(--gui-scale)) calc(-.5lh - 2px * var(--gui-scale));
  }
  .gui_root .point2d_area > .plot_line_canvas {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    background-color: transparent;
    pointer-events: none;
  }
  .gui_root .point2d_point {
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 2;
    width: calc(24px * var(--gui-scale));
    height: calc(24px * var(--gui-scale));
    border-radius: 50%;
    transform: translate(-50%, -50%);
    cursor: grab;
    touch-action: none;
  }
  .gui_root .point2d_point::after {
    content: "";
    display: block;
    z-index: 1;
    width: 50%;
    height: 50%;
    border-radius: 50%;
    background-color: var(--gui-color-input-fg);
  }
  .gui_root .point2d_point:active {
    cursor: grabbing;
  }
  .gui_root .point2d_point:hover::after,
  .gui_root .point2d_point:focus-visible::after {
    background-color: var(--gui-color-input-hover-fg);
  }
  .gui_root .point2d_point:focus-visible::after {
    box-shadow: 0 0 0 var(--gui-contour-width) var(--gui-bg), 0 0 0 calc(var(--gui-contour-width) * 2) var(--gui-fg);
  }

  /** Monitor */
  .gui_root .monitor {
    display: flex;
    gap: var(--gui-gap-x);
    flex: 1;
    width: 100%;
  }
  .gui_root .monitor .label,
  .gui_root .monitor .ui_input {
    position: absolute;
    z-index: 1;
    top: 0;
    width: auto;
    min-width: 0;
    padding: 0 var(--gui-input-padding);
    border-radius: 0;
    background-color: transparent;
  }
  .gui_root .monitor .label {
    z-index: 2;
    left: 0;
  }
  .gui_root .monitor .ui_input {
    right: 0;
    text-align: right;
  }

  /** Utilities */
  .gui_root .abs { position: absolute; }
  .gui_root .rel { position: relative; }
  .gui_root .abs_left,
  .gui_root .abs_right,
  .gui_root .abs_bottom,
  .gui_root .abs_center {
    position: absolute;
    z-index: 1;
  }
  .gui_root .abs_left { left: 0; }
  .gui_root .abs_right { right: 0; text-align: right; }
  .gui_root .abs_bottom { bottom: 0; }
  .gui_root .abs_top { top: 0; }
  .gui_root .abs_center {
    left: 50%;
    translate: -50% 0;
  }
  .gui_root .sticky_top,
  .gui_root .sticky_bottom {
    position: sticky;
    z-index: 20;
    background: var(--gui-bg);
  }
  .gui_root .sticky_top {
    top: calc(var(--gui-width-1) + var(--gui-gap-y) * 3);
    box-shadow: 0 calc(var(--gui-gap-y) * -1) 0 0 var(--gui-bg), 0 calc(var(--gui-gap-y) * 1) 0 0 var(--gui-bg);
  }
  .gui_root .sticky_bottom {
    bottom: var(--gui-gap-y);
    box-shadow: 0 calc(var(--gui-gap-y) * -1) 0 0 var(--gui-bg), 0 calc(var(--gui-gap-y) * 2) 0 0 var(--gui-bg);
  }
  .gui_root .padded {
    padding-left: var(--gui-input-padding);
    padding-right: var(--gui-input-padding);
  }
  .gui_root .padded_left {
    padding-left: var(--gui-input-padding);
    padding-right: 0;
  }
  .gui_root .padded_right {
    padding-left: 0;
    padding-right: var(--gui-input-padding);
  }
  .gui_root .padded_none {
    padding-left: 0;
    padding-right: 0;
  }
  .gui_root .padded_slider {
    padding-left: calc(var(--gui-contour-width) + var(--gui-gap-x));
    padding-right: calc(var(--gui-contour-width) + var(--gui-gap-x));
  }
  .gui_root .padded_small {
    padding-left: var(--gui-contour-width);
    padding-right: var(--gui-contour-width);
  }
  .gui_root .gap_x { gap: var(--gui-gap-x); }
  .gui_root .gap_y { gap: var(--gui-gap-y); }

  /** Text */
  .gui_root .font_bold { font-weight: bold; }
  .gui_root .font_mono { font-family: var(--gui-font-mono); font-size: var(--gui-font-size-mono); }
  .gui_root .font_sans { font-family: var(--gui-font-sans); }
  .gui_root .align_left { justify-content: flex-start; text-align: left; }
  .gui_root .align_right { justify-content: flex-end; text-align: right; }
  .gui_root .align_center { justify-content: center; text-align: center; }

  /** Display */
  .gui_root .display_block  { display: block; }
  .gui_root .display_none   { display: none; }
  .gui_root .display_flex   { display: flex; }
  .gui_root .align_center   { align-items: center; }
  .gui_root .justif_center  { justify-content: center; }

  /** SVGs widths */
  .gui_root .line_width_1   { --gui-line-width: 1 }
  .gui_root .line_width_2   { --gui-line-width: 2 }
  .gui_root .line_width_3   { --gui-line-width: 3 }
  .gui_root .line_width_4   { --gui-line-width: 4 }
  .gui_root .line_width_5   { --gui-line-width: 5 }
  .gui_root .line_width_6   { --gui-line-width: 6 }
  .gui_root .line_width_7   { --gui-line-width: 7 }
  .gui_root .line_width_8   { --gui-line-width: 8 }
  .gui_root .line_width_9   { --gui-line-width: 9 }
  .gui_root .line_width_10  { --gui-line-width: 10 }
  .gui_root .line_width_20  { --gui-line-width: 20 }
  .gui_root .line_width_1lh { --gui-line-width: var(--gui-line-height) }
  .gui_root .line_cap_round path { stroke-linecap: round }
  .gui_root .line_dash path { stroke-dasharray: calc(1 * var(--gui-scale)) calc(2 * var(--gui-scale)) }
  .gui_root .icon_contour svg > * {
    stroke: var(--gui-color-bg-4);
    stroke-width: var(--gui-contour-width);
    paint-order: stroke fill;
  }

  /** Dimensions */
  .gui_root .width_full { flex-shrink: 1; flex-grow: 1; width: 100% }
  .gui_root .width_half { flex-shrink: 1; flex-grow: 1; width: 50% }
  .gui_root .width_label { flex-shrink: 0;  width: calc(var(--gui-label-width) - var(--gui-label-offset)); }
  ${generateSizeClasses("width", "width", 20, "flex: none; ")}
  .gui_root .height_full { height: 100%; }
  .gui_root .height_half { height: 50%; }
  ${generateSizeClasses("height", "min-height", 20)}
  ${generateFlexClasses(20)}
  ${generateGridColsClasses(20)}
  ${generateMarginClasses("top", -10, 10)}
  ${generateMarginClasses("right", -10, 10)}
  ${generateMarginClasses("bottom", -10, 10)}
  ${generateMarginClasses("left", -10, 10)}
  .gui_root .hspace { pointer-events: none; min-width: var(--gui-width-1); }
  .gui_root .vspace { pointer-events: none; width: 100%; min-height: var(--gui-width-1); }
  .gui_root .hgap { pointer-events: none;  min-width: calc(var(--gui-root-padding) - var(--gui-gap-y) * 1); }
  .gui_root .vgap { pointer-events: none; width: 100%; min-height: calc(var(--gui-root-padding) - var(--gui-gap-y) * 1); }

  /** zIndex */
  .gui_root .z_index_0 { z-index: 0; }
  .gui_root .z_index_1 { z-index: 1; }
  .gui_root .z_index_2 { z-index: 2; }
  .gui_root .z_index_3 { z-index: 3; }
  .gui_root .z_index_4 { z-index: 4; }
  .gui_root .z_index_5 { z-index: 5; }
  .gui_root.z_index_max, .gui_root .z_index_max { z-index: 99999999999999!important; }

  /** Color fg */
  .gui_root .color_fg_0  { color: transparent; }
  .gui_root .color_fg_1  { color: var(--gui-color-fg-1) }
  .gui_root .color_fg_2  { color: var(--gui-color-fg-2) }
  .gui_root .color_fg_3  { color: var(--gui-color-fg-3) }
  .gui_root .color_fg_4  { color: var(--gui-color-fg-4) }
  .gui_root .color_fg_5  { color: var(--gui-color-fg-5) }
  .gui_root .color_fg_6  { color: var(--gui-color-fg-6) }
  .gui_root .color_fg_7  { color: var(--gui-color-bg-1) }
  .gui_root .color_fg_8  { color: var(--gui-color-bg-2) }
  .gui_root .color_fg_9  { color: var(--gui-color-bg-3) }
  .gui_root .color_fg_10 { color: var(--gui-color-bg-4) }
  .gui_root .color_fg_11 { color: var(--gui-color-bg-5) }
  .gui_root .color_fg_12 { color: var(--gui-color-bg-6) }

  /** Color bg */
  .gui_root .color_bg_0  { background-color: transparent; }
  .gui_root .color_bg_1  { background-color: var(--gui-color-fg-1) }
  .gui_root .color_bg_2  { background-color: var(--gui-color-fg-2) }
  .gui_root .color_bg_3  { background-color: var(--gui-color-fg-3) }
  .gui_root .color_bg_4  { background-color: var(--gui-color-fg-4) }
  .gui_root .color_bg_5  { background-color: var(--gui-color-fg-5) }
  .gui_root .color_bg_6  { background-color: var(--gui-color-fg-6) }
  .gui_root .color_bg_7  { background-color: var(--gui-color-bg-1) }
  .gui_root .color_bg_8  { background-color: var(--gui-color-bg-2) }
  .gui_root .color_bg_9  { background-color: var(--gui-color-bg-3) }
  .gui_root .color_bg_10 { background-color: var(--gui-color-bg-4) }
  .gui_root .color_bg_11 { background-color: var(--gui-color-bg-5) }
  .gui_root .color_bg_12 { background-color: var(--gui-color-bg-6) }

  /** Color border */
  .gui_root .border { border: 1px solid currentColor; }
  .gui_root .color_border_0  { border-color: transparent; }
  .gui_root .color_border_1  { border-color: var(--gui-color-fg-1) }
  .gui_root .color_border_2  { border-color: var(--gui-color-fg-2) }
  .gui_root .color_border_3  { border-color: var(--gui-color-fg-3) }
  .gui_root .color_border_4  { border-color: var(--gui-color-fg-4) }
  .gui_root .color_border_5  { border-color: var(--gui-color-fg-5) }
  .gui_root .color_border_6  { border-color: var(--gui-color-fg-6) }
  .gui_root .color_border_7  { border-color: var(--gui-color-bg-1) }
  .gui_root .color_border_8  { border-color: var(--gui-color-bg-2) }
  .gui_root .color_border_9  { border-color: var(--gui-color-bg-3) }
  .gui_root .color_border_10 { border-color: var(--gui-color-bg-4) }
  .gui_root .color_border_11 { border-color: var(--gui-color-bg-5) }
  .gui_root .color_border_12 { border-color: var(--gui-color-bg-6) }

  /** Color classes */
  ${generateColorClasses()}

  /** Drop shadow */
  .gui_root .drop_shadow {
    filter: drop-shadow(0 0 1px var(--gui-bg)) drop-shadow(0 0 1px var(--gui-bg)) drop-shadow(0 0 1px var(--gui-bg)) drop-shadow(0 0 1px var(--gui-bg));
  }

  /** Border radius */
  .gui_root .border_radius { border-radius: var(--gui-border-radius); }
  .gui_root .border_radius_group > * { border-radius: 0; }
  .gui_root .border_radius_group > *:first-child { border-radius: var(--gui-border-radius) 0 0 var(--gui-border-radius); }
  .gui_root .border_radius_group > *:last-child { border-radius: 0 var(--gui-border-radius) var(--gui-border-radius) 0; }
  /** Icons */
  .gui_root .icon {
    pointer-events: none;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    width: 1lh;
    height: 1lh;
  }
  .gui_root .icon svg {
    fill: currentColor;
    width: calc(17px * var(--gui-scale));
    height: calc(17px * var(--gui-scale));
  }

  /** Unsaved / modified indicators */
  .gui_root .tweak_revert {
    display: none;
    cursor: pointer;
    pointer-events: auto;
    position: absolute;
    right: 0;
    top: 0;
    width: 1lh;
    height: 1lh;
  }
  .gui_root .tweak_revert .gui_icon_revert,
  .gui_root .tweak_revert .gui_icon_cross {
    display: none;
  }
  .gui_root .row.has_modified > .label > .tweak_revert,
  .gui_root .row.has_unsaved > .label > .tweak_revert {
    display: flex;
  }
  .gui_root .row.has_modified > .label > .tweak_revert {
    color: var(--gui-color-14);
  }
  .gui_root .row.has_unsaved > .label > .tweak_revert {
    color: var(--gui-color-6);
  }
  .gui_root .row.has_unsaved > .label > .tweak_revert:hover .gui_icon_dot,
  .gui_root .row.has_modified > .label > .tweak_revert:hover .gui_icon_dot {
    display: none;
  }
  .gui_root .row.has_unsaved > .label > .tweak_revert:hover .gui_icon_revert,
  .gui_root .row.has_modified:not(.has_unsaved) > .label > .tweak_revert:hover .gui_icon_cross {
    display: flex;
  }
  .gui_root .row.has_unsaved {
    --gui-color-fg: var(--gui-color-6);
  }
  .gui_root .folder_dot {
    display: none;
    position: absolute;
    right: .75lh;
    top: 0;
    color: inherit;
  }
  .gui_root .folder.has_unsaved > .header_row .folder_dot {
    display: flex;
  }
`;
document.head.appendChild(styles);
/** @type {CanvasRenderingContext2D} */
var colorCtx = document.createElement("canvas").getContext("2d");
//#endregion
//#region src/shaderlibrary/thirdparty/tweaks/tweaks/icons.js
/**
* @type {Record<string, string>}
*/
var icons = {
	expand: "<polygon points=\"11.417 11 12.47 9.958 8.47 6 4.47 9.958 5.522 11 8.47 8.083\"/>",
	collapse: "<polygon points=\"12.47 7.542 8.996 10.979 8.47 11.5 7.943 10.979 4.47 7.542 5.522 6.5 8.47 9.417 11.417 6.5\"/>",
	chevronLeft: "<polygon points=\"10.5 11.447 9.458 12.5 5.5 8.5 9.458 4.5 10.5 5.553 7.583 8.5\"/>",
	chevronRight: "<polygon points=\"6.5 11.447 7.542 12.5 11.5 8.5 7.542 4.5 6.5 5.553 9.417 8.5\"/>",
	close: "<polygon points=\"9.561 8.5 11.505 10.445 10.445 11.505 8.5 9.561 6.555 11.505 5.495 10.445 7.439 8.5 5.495 6.555 6.556 5.495 8.5 7.439 10.445 5.495 11.505 6.555\"/>",
	cross: "<polygon points=\"11.349 4.625 12.41 5.686 9.581 8.514 12.41 11.343 11.349 12.403 8.517 9.571 5.686 12.403 4.625 11.343 7.453 8.514 4.625 5.686 5.686 4.625 8.517 7.456\"/>",
	minus: "<polygon points=\"12 7.75 5 7.75 5 9.25 12 9.25\"/>",
	plus: "<polygon points=\"9.25 7.75 12 7.75 12 9.25 9.25 9.25 9.25 12 7.75 12 7.75 9.25 5 9.25 5 7.75 7.75 7.75 7.75 5 9.25 5\"/>",
	menu: "<path d=\"M13,9.5 L4,9.5 L4,11 L13,11 L13,9.5 Z M13,6.5 L4,6.5 L4,8 L13,8 L13,6.5 Z\"/>",
	arrowDown: "<polygon points=\"12 7 5 7 8.5 10\"/>",
	arrowUp: "<polygon points=\"12 10 5 10 8.5 7\"/>",
	arrowUpDown: "<path d=\"M5,7 L12,7 L8.5,4 L5,7 Z M12,10 L5,10 L8.5,13 L12,10 Z\"/>",
	arrowRight: "<polygon fill-rule=\"evenodd\" points=\"6 12 6 5 12 8.5\"/>",
	pause: "<path d=\"M4,4 L4,13 L7,13 L7,4 L4,4 Z M10,4 L10,13 L13,13 L13,4 L10,4 Z\"/>",
	play: "<polygon points=\"5 14 5 3 14 8.5\"/>",
	backward: "<path d=\"M14.5,4 L9.5,8.5 L14.5,13 L14.5,4 Z M9.5,4 L4.5,8.5 L9.5,13 L9.5,4 Z M2.5,4 L2.5,13 L4.5,13 L4.5,4 L2.5,4 Z\"/>",
	forward: "<path d=\"M2.5,4 L7.5,8.5 L2.5,13 L2.5,4 Z M7.5,4 L12.5,8.5 L7.5,13 L7.5,4 Z M14.5,4 L14.5,13 L12.5,13 L12.5,4 L14.5,4 Z\"/>",
	loop: "<path d=\"M14.0419844,6.150373 C14.4893486,6.82341116 14.75,7.63126638 14.75,8.5 C14.75,10.8472102 12.8472102,12.75 10.5,12.75 L7.99982484,12.7494633 L8,15 L4,12 L8,9 L7.99982484,11.2494633 L10.5,11.25 C12.0187831,11.25 13.25,10.0187831 13.25,8.5 C13.25,7.97428367 13.1024817,7.48302209 12.8465812,7.06535146 L14.0419844,6.150373 Z M9,2 L13,5 L9,8 L8.99982484,5.74946325 L6.5,5.75 C4.98121694,5.75 3.75,6.98121694 3.75,8.5 C3.75,9.02613927 3.8977558,9.51776833 4.15403668,9.93565645 L2.95801565,10.849627 C2.51065143,10.1765888 2.25,9.36873362 2.25,8.5 C2.25,6.15278981 4.15278981,4.25 6.5,4.25 L8.99982484,4.24946325 L9,2 Z\"/>",
	restart: "<path d=\"M8.5001835,0.9 L13.5,4.04285714 L8.5001835,7.18571429 L8.5,4.75 C6.42893219,4.75 4.75,6.42893219 4.75,8.5 C4.75,10.5710678 6.42893219,12.25 8.5,12.25 C10.5710678,12.25 12.25,10.5710678 12.25,8.5 C12.25,8.04428297 12.1687104,7.60755215 12.0198404,7.20351675 L13.3031255,6.37719533 C13.5904188,7.0262787 13.75,7.74450326 13.75,8.5 C13.75,11.3994949 11.3994949,13.75 8.5,13.75 C5.60050506,13.75 3.25,11.3994949 3.25,8.5 C3.25,5.60050506 5.60050506,3.25 8.5,3.25 L8.5001835,0.9 Z\"/>",
	revert: "<path d=\"M8.4998165,0.9 L3.5,4.04285714 L8.4998165,7.18571429 L8.5,4.75 C10.5710678,4.75 12.25,6.42893219 12.25,8.5 C12.25,10.5710678 10.5710678,12.25 8.5,12.25 C6.42893219,12.25 4.75,10.5710678 4.75,8.5 C4.75,8.04428297 4.83128961,7.60755215 4.98015961,7.20351675 L3.69687453,6.37719533 C3.40958118,7.0262787 3.25,7.74450326 3.25,8.5 C3.25,11.3994949 5.60050506,13.75 8.5,13.75 C11.3994949,13.75 13.75,11.3994949 13.75,8.5 C13.75,5.60050506 11.3994949,3.25 8.5,3.25 L8.4998165,0.9 Z\"/>",
	clamp: "<path d=\"M7,3.25 L7,4.75 L5,4.75 C4.86192881,4.75 4.75,4.86192881 4.75,5 L4.75,12 C4.75,12.1380712 4.86192881,12.25 5,12.25 L7,12.25 L7,13.75 L5,13.75 C4.03350169,13.75 3.25,12.9664983 3.25,12 L3.25,5 C3.25,4.03350169 4.03350169,3.25 5.00000001,3.25 L7,3.25 Z M12,3.25 C12.9664983,3.25 13.75,4.03350169 13.75,5 L13.75,12 C13.75,12.9664983 12.9664983,13.75 12,13.75 L10,13.75 L10,12.25 L12,12.25 C12.1380712,12.25 12.25,12.1380712 12.25,12 L12.25,5 C12.25,4.86192881 12.1380712,4.75 12,4.75 L10,4.75 L10,3.25 L12,3.25 Z\"/>",
	ease: "<path d=\"M14,5 C11.0939746,5 10.2129453,5.89006405 9.15902663,8.83676832 C9.1225275,8.93893971 9.1225275,8.93893971 9.0857959,9.04194345 C7.81249026,12.611478 6.52958265,14 3,14 L3,12 C5.47222247,12 6.18071129,11.2331854 7.20205678,8.36998592 C7.23875017,8.26708896 7.23875017,8.26708896 7.27585155,8.16323168 C8.58285265,4.50892136 10.0764575,3 14,3 L14,5 Z\"/>",
	gaugeMin: "<path d=\"M4.48640659,9.27271473 L8.76605955,11.0357912 C8.84612366,11.0579432 8.9247132,11.0905077 9,11.1339746 C9.47829262,11.410117 9.64216778,12.0217074 9.3660254,12.5 C9.08988303,12.9782926 8.47829262,13.1421678 8,12.8660254 C7.92249888,12.8212801 7.85325311,12.7677273 7.79279704,12.7073612 L4.17721364,9.92330773 L2.65909497,8.7551732 L2.00480947,8.25 L4.48640659,9.27271473 Z M8.54202754,5 C12.1086672,5 15,8.00558813 15,11.713169 L14.993,11.999 L13.1467744,11.9995458 C13.1521429,11.9048003 13.154865,11.8093151 13.154865,11.713169 C13.154865,9.06489694 11.0896273,6.91804828 8.54202754,6.91804828 L8.5,6.915 L8.45797246,6.91804828 C7.22254604,6.91804828 6.10055395,7.42291041 5.27250727,8.24499044 L3.43903361,7.4882781 C4.62303717,5.97026644 6.43150325,5 8.45797246,5 L8.54202754,5 Z M2.21466922,9.9902233 L3.86541101,11.2606016 C3.8584611,11.3377761 3.85327063,11.415482 3.84988171,11.4936756 L3.84513499,11.713169 C3.84513499,11.8093151 3.84785712,11.9048003 3.85322562,11.9995458 L2.00576716,11.9994747 C2.00193518,11.9045359 2,11.8090874 2,11.713169 C2,11.1175533 2.07461893,10.5400545 2.21466922,9.9902233 Z\"/>",
	gaugeSlow: "<path d=\"M3.67909293,6.25466668 L4.16508537,6.69784903 L5.56689689,7.97648079 L9.07979302,11.1849379 C9.14745224,11.2331375 9.21016453,11.2906173 9.26604444,11.3572124 C9.62104624,11.7802871 9.56586227,12.4110426 9.14278761,12.7660444 C8.71971295,13.1210462 8.08895735,13.0658623 7.73395556,12.6427876 C7.67643212,12.5742338 7.62967852,12.5002272 7.59351481,12.4228244 L5.074,8.45201405 L4.584,7.68001405 L3.67909293,6.25466668 Z M8.54202754,5 C12.1086672,5 15,8.00558813 15,11.713169 L14.993,11.999 L13.1467744,11.9995458 C13.1521429,11.9048003 13.154865,11.8093151 13.154865,11.713169 C13.154865,9.06489694 11.0896273,6.91804828 8.54202754,6.91804828 L8.5,6.915 L8.45797246,6.91804828 C7.82335531,6.91804828 7.21867007,7.0512662 6.66838417,7.29226772 L5.1772948,5.92951965 C6.13876472,5.33891542 7.26029419,5 8.45797246,5 L8.54202754,5 Z M3.19355026,7.82394817 L4.31785106,9.59623062 C4.04447356,10.1728716 3.87929992,10.8149001 3.84988171,11.4936756 L3.84513499,11.713169 C3.84513499,11.8093151 3.84785712,11.9048003 3.85322562,11.9995458 L2.00576716,11.9994747 C2.00193518,11.9045359 2,11.8090874 2,11.713169 C2,10.2635518 2.4420012,8.9212491 3.19355026,7.82394817 Z\"/>",
	gaugeMid: "<path d=\"M8.5,4.5 L8.567,4.99952366 L8.673,5.79452366 L8.823,6.91452366 L8.82470447,6.92690444 L9.46805906,11.74831 C9.48890692,11.8287235 9.5,11.9130663 9.5,12 C9.5,12.5522847 9.05228475,13 8.5,13 C7.94771525,13 7.5,12.5522847 7.5,12 C7.5,11.9105094 7.51175521,11.8237644 7.53380574,11.7412249 L8.277,6.16652366 L8.43380678,5.00004601 L8.5,4.5 Z M9.84552183,5.13681087 C12.7873201,5.7635845 15,8.46976615 15,11.713169 L14.993,11.999 L13.1467744,11.9995458 C13.1521429,11.9048003 13.154865,11.8093151 13.154865,11.713169 C13.154865,9.64217379 11.8918659,7.87782478 10.1228685,7.20703665 L9.84552183,5.13681087 Z M7.15348446,5.13702267 L6.87713155,7.20703665 C5.17097002,7.85399794 3.93549853,9.51821188 3.84988171,11.4936756 L3.84513499,11.713169 C3.84513499,11.8093151 3.84785712,11.9048003 3.85322562,11.9995458 L2.00576716,11.9994747 C2.00193518,11.9045359 2,11.8090874 2,11.713169 C2,8.47013136 4.21218167,5.76419394 7.15348446,5.13702267 Z\"/>",
	gaugeFast: "<path d=\"M13.3209071,6.25466668 L9.4033595,12.4294506 C9.36764106,12.5044517 9.32192436,12.5761925 9.26604444,12.6427876 C8.91104265,13.0658623 8.28028705,13.1210462 7.85721239,12.7660444 C7.43413773,12.4110426 7.37895376,11.7802871 7.73395556,11.3572124 C7.791479,11.2886586 7.85624263,11.2297642 7.9261897,11.1807091 L12.264,7.21801405 L12.8349146,6.69784903 L13.3209071,6.25466668 Z M13.8064497,7.82394817 C14.5579988,8.9212491 15,10.2635518 15,11.713169 L14.993,11.999 L13.1467744,11.9995458 C13.1521429,11.9048003 13.154865,11.8093151 13.154865,11.713169 C13.154865,10.9532819 12.9848282,10.2346784 12.6821489,9.59623062 L13.8064497,7.82394817 Z M8.54202754,5 C9.73970581,5 10.8612353,5.33891542 11.8227052,5.92951965 L10.3316158,7.29226772 C9.78132993,7.0512662 9.17664469,6.91804828 8.54202754,6.91804828 L8.5,6.915 L8.45797246,6.91804828 C5.98113933,6.91804828 3.96024261,8.94728409 3.84988171,11.4936756 L3.84513499,11.713169 C3.84513499,11.8093151 3.84785712,11.9048003 3.85322562,11.9995458 L2.00576716,11.9994747 C2.00193518,11.9045359 2,11.8090874 2,11.713169 C2,8.00558813 4.89133276,5 8.45797246,5 L8.54202754,5 Z\"/>",
	gaugeMax: "<path d=\"M14.9951905,8.25 L14.3404321,8.75417355 L12.8227904,9.92331823 L9.2019995,12.7125187 C9.14278325,12.7707803 9.0752868,12.8225585 9,12.8660254 C8.52170738,13.1421678 7.91011697,12.9782926 7.6339746,12.5 C7.35783222,12.0217074 7.52170738,11.410117 8,11.1339746 C8.07750112,11.0892293 8.15850211,11.0560371 8.24100871,11.0338637 L14.9951905,8.25 Z M14.7853308,9.9902233 C14.9253811,10.5400545 15,11.1175533 15,11.713169 L14.993,11.999 L13.1467744,11.9995458 C13.1521429,11.9048003 13.154865,11.8093151 13.154865,11.713169 C13.154865,11.5605427 13.1480053,11.4095819 13.134589,11.2606016 L14.7853308,9.9902233 Z M8.54202754,5 C10.5684968,5 12.3769628,5.97026644 13.5609664,7.4882781 L11.7274927,8.24499044 C10.899446,7.42291041 9.77745396,6.91804828 8.54202754,6.91804828 L8.5,6.915 L8.45797246,6.91804828 C5.98113933,6.91804828 3.96024261,8.94728409 3.84988171,11.4936756 L3.84513499,11.713169 C3.84513499,11.8093151 3.84785712,11.9048003 3.85322562,11.9995458 L2.00576716,11.9994747 C2.00193518,11.9045359 2,11.8090874 2,11.713169 C2,8.00558813 4.89133276,5 8.45797246,5 L8.54202754,5 Z\"/>",
	checkmark: "<polygon points=\"13.5 6.042 8.026 11.479 7.5 12 6.974 11.479 3.5 8.042 4.553 7 7.5 9.917 12.447 5\"/>",
	dot: "<circle cx=\"8.5\" cy=\"8.5\" r=\"3\"/>",
	tweaks: "<path fill-rule=\"evenodd\" d=\"M8.85,5 C8.85,6.67970741 10.1647177,8.05234605 11.8212507,8.14501351 L12,8.15 L12.0010054,8.85000016 C10.260303,8.85 8.85,10.260303 8.85,12 L8.15,12 C8.15,10.260303 6.73969696,8.85 5,8.85 L5,8.15 C6.73969696,8.15 8.15,6.73969696 8.15,5 L8.85,5 Z\"/>",
	infinity: "<path d=\"M11.5,5.25 C13.5710678,5.25 15.25,6.92893219 15.25,9 C15.25,11.0042592 13.6776389,12.6412737 11.6991586,12.744802 L11.5,12.75 C10.6207839,12.75 9.83703188,12.4882807 9.21709767,12.0655126 L9.89656411,10.7068964 C10.2903778,11.029794 10.8444169,11.25 11.5,11.25 C12.7426407,11.25 13.75,10.2426407 13.75,9 C13.75,7.80913601 12.8248384,6.83435508 11.6540488,6.75519081 L11.5,6.75 C10.5286539,6.75 9.83327551,7.50736135 9.29518443,8.99604229 L9.21151247,9.23717082 C8.50758623,11.3489495 7.43628719,12.6510372 5.70295469,12.7445913 L5.5,12.75 C3.42893219,12.75 1.75,11.0710678 1.75,9 C1.75,6.92893219 3.42893219,5.25 5.5,5.25 C6.37969703,5.25 7.16382558,5.51200569 7.78391958,5.93518139 L7.10441438,7.29390635 C6.71054019,6.970571 6.15612623,6.75 5.5,6.75 C4.25735931,6.75 3.25,7.75735931 3.25,9 C3.25,10.2426407 4.25735931,11.25 5.5,11.25 C6.47134607,11.25 7.16672449,10.4926387 7.70481557,9.00395771 L7.78848753,8.76282918 C8.51948785,6.56982819 9.64666388,5.25 11.5,5.25 Z\"/>",
	settings: "<path d=\"M9.25,7.74995 L9.25,9.24994999 L9.25,12 L7.75,12 L7.75,9.24994999 L7.75,7.74995 L7.75,5 L9.25,5 L9.25,7.74995 Z M3.25,7.74995 L3.25,9.24994999 L3.25,12 L1.75,12 L1.75,9.24994999 L1.75,7.74995 L1.75,5 L3.25,5 L3.25,7.74995 Z M15.25,7.74995 L15.25,9.24994999 L15.25,12 L13.75,12 L13.75,9.24994999 L13.75,7.74995 L13.75,5 L15.25,5 L15.25,7.74995 Z M12.25,7.74995 L12.25,9.24994999 L12.25,10 L10.75,10 L10.75,9.24994999 L10.75,7.74995 L10.75,7 L12.25,7 L12.25,7.74995 Z M6.25,7.74995 L6.25,9.24994999 L6.25,10 L4.75,10 L4.75,9.24994999 L4.75,7.74995 L4.75,7 L6.25,7 L6.25,7.74995 Z\"/>",
	floating: "<path d=\"M5.75,7.25 L5.75,11.25 L9.75,11.25 L9.75,12.75 L4.25,12.75 L4.25,7.25 L5.75,7.25 Z M12.75,4.25 L12.75,9.75 L7.25,9.75 L7.25,4.25 L12.75,4.25 Z M11.25,5.75 L8.75,5.75 L8.75,8.25 L11.25,8.25 L11.25,5.75 Z\"/>",
	stagger: "<path d=\"M12,8 L5,8 L5,9.5 L12,9.5 L12,8 Z M15,11 L8,11 L8,12.5 L15,12.5 L15,11 Z M9,5 L2,5 L2,6.5 L9,6.5 L9,5 Z\"/>",
	lock: "<path fill-rule=\"evenodd\" d=\"M8.5,2 C10.1568542,2 11.5,3.34314575 11.5,5 L11.5,7 L12.25,7 C12.6642136,7 13,7.33578644 13,7.75 L13,13.25 C13,13.6642136 12.6642136,14 12.25,14 L4.75,14 C4.33578644,14 4,13.6642136 4,13.25 L4,7.75 C4,7.33578644 4.33578644,7 4.75,7 L5.5,7 L5.5,5 C5.5,3.34314575 6.84314575,2 8.5,2 Z M8.5,3.5 C7.67157288,3.5 7,4.17157288 7,5 L7,7 L10,7 L10,5 C10,4.17157288 9.32842712,3.5 8.5,3.5 Z\"/>",
	unlock: "<path d=\"M8.5,2 C10.1568542,2 11.5,3.34314575 11.5,5 L11.5,6.25 L10,6.25 L10,5 C10,4.17157288 9.32842712,3.5 8.5,3.5 C7.67157288,3.5 7,4.17157288 7,5 L7,7 L12.25,7 C12.6642136,7 13,7.33578644 13,7.75 L13,13.25 C13,13.6642136 12.6642136,14 12.25,14 L4.75,14 C4.33578644,14 4,13.6642136 4,13.25 L4,7.75 C4,7.33578644 4.33578644,7 4.75,7 L5.5,7 L5.5,5 C5.5,3.34314575 6.84314575,2 8.5,2 Z\"/>"
};
/** @type {Record<string, HTMLElement>} */
var iconTemplates = {};
for (const name in icons) {
	const $el = document.createElement("div");
	$el.classList.add("icon", `gui_icon_${name}`);
	$el.innerHTML = `<svg viewBox="0 0 17 17">${icons[name]}</svg>`;
	iconTemplates[name] = $el;
}
/**
* @param  {string} name
* @return {HTMLElement}
*/
function createIcon(name) {
	let iconTemplate = iconTemplates[name];
	if (!iconTemplate) {
		console.warn("Invalid icon name " + name);
		iconTemplate = iconTemplates["plus"];
	}
	return iconTemplate.cloneNode(true);
}
//#endregion
//#region src/shaderlibrary/thirdparty/tweaks/tweaks/state.js
/**
* @import {Ref} from './gui.js'
*/
/**
* @typedef {{ __path__: string, data: Object } | 'localStorage'} StateTarget
*/
/**
* @typedef  {Object} StateProp
* @property {string} type
* @property {*} value
* @property {*} [saved] - Runtime only, set by hydrateTweaks()
* @property {*} [default]
* @property {string} [labelKey] - Runtime only, set by hydrateTweaks() or register()
* @property {string} [folder] - Runtime only, folder prefix for nested keys ('' = no folder)
* @property {boolean} [used] - Runtime only, tracks if registered this frame
* @property {number} [order] - Runtime only, registration order for GUI sorting
* @property {number} [n1] - Runtime only, set by register()
* @property {number} [n2] - Runtime only, set by register()
* @property {number} [n3] - Runtime only, set by register()
* @property {number} [n4] - Runtime only, set by register()
* @property {number} [n5] - Runtime only, set by register()
* @property {number} [n6] - Runtime only, set by register()
* @property {number} [n7] - Runtime only, set by register()
* @property {string} [s1] - Runtime only, string slot for custom types
* @property {Record<string, any>|Array<any>} [list] - Runtime only, select options for GUI rendering
*/
/**
* @typedef  {Object} TweakRegister
* @property {string} type
* @property {any} defaultValue
* @property {number} [n1]
* @property {number} [n2]
* @property {number} [n3]
* @property {number} [n4]
* @property {number} [n5]
* @property {number} [n6]
* @property {number} [n7]
* @property {Record<string, any>|Array<any>} [list]
*/
/**
* @typedef  {Object} StateFile
* @property {string} __path__
* @property {Record<string, Record<string, StateProp>>} [data]
*/
/** @type {string} */
var TWEAKS_STORAGE_KEY = "tweaks_state";
/** @type {string} */
var LOCAL_STORAGE_KEY = "tweaks_gui";
/** @type {number} */
var DEBOUNCE_TIMER = 150;
/** @type {Map<string, (prop: StateProp, labelKey: string) => boolean>} */
var typeRegistry = /* @__PURE__ */ new Map();
/** @type {Record<string, string[]>} */
var sortedKeys = {};
/** @type {string} */
var statePath = "/state.js";
/** @type {Record<string, Record<string, StateProp>>} */
var syncedTweaks = {};
/** @type {boolean | null} */
var isDev = null;
/** @type {boolean} */
var pendingSave = false;
/** @type {'server' | 'localStorage'} */
var stateStorage = "server";
/** @type {Record<number, Record<string, Ref>>} */
var localState = {};
/** @type {number} */
var orderCounter = 0;
/** @type {number} */
var localSaveTimeout = 0;
/** @type {number} */
var stateSaveTimeout = 0;
function loadLocal() {
	try {
		const stored = sessionStorage.getItem(LOCAL_STORAGE_KEY);
		if (stored) localState = JSON.parse(stored);
	} catch (e) {
		console.warn("[tweaks] loadLocal failed:", e);
	}
}
function pruneLocalState() {
	for (const scopeId in localState) {
		const scope = localState[scopeId];
		let hasActiveRef = false;
		for (const key in scope) if (scope[key] && scope[key]._isRef) {
			hasActiveRef = true;
			break;
		}
		if (!hasActiveRef) delete localState[scopeId];
	}
}
function saveLocalStorage() {
	clearTimeout(localSaveTimeout);
	localSaveTimeout = 0;
	try {
		pruneLocalState();
		sessionStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localState));
	} catch (e) {
		console.warn("[tweaks] saveLocalStorage failed:", e);
	}
}
function saveLocal() {
	clearTimeout(localSaveTimeout);
	localSaveTimeout = window.setTimeout(saveLocalStorage, DEBOUNCE_TIMER);
}
loadLocal();
/** @return {number} */
function nextOrder() {
	return orderCounter++;
}
function hydrateTweaks() {
	for (const nsKey in syncedTweaks) {
		const nameSpace = syncedTweaks[nsKey];
		sortedKeys[nsKey] = [];
		for (const key in nameSpace) {
			const raw = nameSpace[key];
			const slashIdx = key.lastIndexOf("/");
			nameSpace[key] = {
				type: raw.type,
				labelKey: `value::"${slashIdx !== -1 ? key.substring(slashIdx + 1) : key}"`,
				folder: slashIdx !== -1 ? key.substring(0, slashIdx) : "",
				value: raw.value,
				default: raw.default,
				saved: raw.value,
				used: false,
				order: NaN,
				n1: NaN,
				n2: NaN,
				n3: NaN,
				n4: NaN,
				n5: NaN,
				n6: NaN,
				n7: NaN,
				s1: "",
				list: void 0
			};
			sortedKeys[nsKey].push(key);
		}
	}
}
/**
* Mark props as unused after sync completes.
* Props loaded from file but not registered will have used=undefined.
* They stay in the file but are hidden from GUI until re-registered.
*/
function markUnusedProps() {
	for (const nsKey in syncedTweaks) {
		const nameSpace = syncedTweaks[nsKey];
		for (const key in nameSpace) if (nameSpace[key].used === void 0) nameSpace[key].used = false;
	}
}
function flushState() {
	clearTimeout(stateSaveTimeout);
	stateSaveTimeout = 0;
	if (isDev === false) return;
	if (isDev === null) {
		pendingSave = true;
		return;
	}
	/** @type {Record<string, Record<string, StateProp>>} */
	const data = {};
	for (const nsKey in syncedTweaks) {
		const nameSpace = syncedTweaks[nsKey];
		const out = {};
		for (const k in nameSpace) {
			const p = nameSpace[k];
			const savedValue = p.saved ?? p.value;
			if (isPropEq(savedValue, p.default)) continue;
			out[k] = {
				type: p.type,
				value: savedValue,
				default: p.default
			};
		}
		if (Object.keys(out).length) data[nsKey] = out;
	}
	if (stateStorage === "localStorage") try {
		localStorage.setItem(TWEAKS_STORAGE_KEY, JSON.stringify(data));
	} catch {}
	else fetch("/__tweaks__/save", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			__path__: statePath,
			data
		})
	}).catch(() => {});
}
function saveTweaks() {
	clearTimeout(stateSaveTimeout);
	stateSaveTimeout = window.setTimeout(flushState, DEBOUNCE_TIMER);
}
/**
* @param {StateTarget} stateObj
*/
function syncTweaks(stateObj) {
	if (stateObj === "localStorage") {
		stateStorage = "localStorage";
		isDev = true;
		try {
			const stored = localStorage.getItem(TWEAKS_STORAGE_KEY);
			if (stored) syncedTweaks = JSON.parse(stored);
		} catch {}
		hydrateTweaks();
		requestAnimationFrame(markUnusedProps);
		return;
	}
	stateStorage = "server";
	statePath = stateObj.__path__;
	if (stateObj.data) {
		syncedTweaks = stateObj.data;
		hydrateTweaks();
	}
	requestAnimationFrame(markUnusedProps);
	fetch("/__tweaks__/ping").then((res) => {
		isDev = res.ok;
		if (isDev && pendingSave) {
			pendingSave = false;
			saveTweaks();
		}
	}).catch(() => {
		isDev = false;
	});
}
/**
* Compare two values for equality, with deep comparison for arrays.
* @param {any} a
* @param {any} b
* @returns {boolean}
*/
function isPropEq(a, b) {
	if (a === b) return true;
	if (Array.isArray(a) && Array.isArray(b)) {
		if (a.length !== b.length) return false;
		for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
		return true;
	}
	return false;
}
//#endregion
//#region src/shaderlibrary/thirdparty/tweaks/tweaks/tweaks.js
/**
* @typedef {import('./state.js').TweakRegister} TweakRegister
* @typedef {import('./state.js').StateProp} StateProp
* @typedef {import('./state.js').StateTarget} StateTarget
* @typedef {import('./gui.js').Ref} Ref
*/
/** @type {Map<string, TweakGroup>} */
var groups = /* @__PURE__ */ new Map();
/**
* @typedef {Object} TweakGroupMethods - Built-in type methods, added dynamically by registerType
* @property {(key: string, defaultValue?: number, min?: number, max?: number, step?: number) => number} Float
* @property {(key: string, defaultValue?: number, min?: number, max?: number) => number} Int
* @property {(key: string, defaultValue?: string) => string} Str
* @property {(key: string, defaultValue?: boolean) => boolean} Bool
* @property {(key: string, defaultValue?: string) => string} Color
*/
/**
* @typedef {TweakGroupBase & TweakGroupMethods & {[key: string]: any}} TweakGroup
*/
/**
* @param {TweakGroup} tweakGroup
* @param {string} key
* @param {TweakRegister} params
*/
function register(tweakGroup, key, params) {
	const { type, defaultValue, n1, n2, n3, n4, n5, n6, n7, list } = params;
	const nameSpace = tweakGroup.nameSpace;
	if (!(key in tweakGroup)) Object.defineProperty(tweakGroup, key, {
		get() {
			return this.nameSpace[key].value;
		},
		set(v) {
			this.nameSpace[key].value = v;
			this.dirty = true;
		},
		enumerable: true
	});
	const slashIdx = key.lastIndexOf(" / ");
	const leafName = slashIdx !== -1 ? key.substring(slashIdx + 3) : key;
	const folder = slashIdx !== -1 ? key.substring(0, slashIdx) : "";
	let prop = nameSpace[key];
	if (!prop) {
		nameSpace[key] = {
			type,
			labelKey: `value::"${leafName}"`,
			folder,
			value: defaultValue,
			default: defaultValue,
			saved: defaultValue,
			used: true,
			order: nextOrder(),
			n1,
			n2,
			n3,
			n4,
			n5,
			n6,
			n7,
			s1: "",
			list
		};
		tweakGroup.keys.push(key);
		tweakGroup.dirty = true;
		saveTweaks();
		return defaultValue;
	}
	prop.used = true;
	prop.folder = folder;
	const newOrder = nextOrder();
	if (prop.order !== newOrder) {
		prop.order = newOrder;
		tweakGroup.dirty = true;
	}
	if (prop.type !== type) {
		prop.type = type;
		prop.value = defaultValue;
		prop.saved = defaultValue;
		prop.default = defaultValue;
		saveTweaks();
		return defaultValue;
	}
	if (defaultValue !== prop.default) {
		prop.value = defaultValue;
		prop.default = defaultValue;
		prop.saved = defaultValue;
		saveTweaks();
	}
	if (n1 !== void 0) prop.n1 = n1;
	if (n2 !== void 0) prop.n2 = n2;
	if (n3 !== void 0) prop.n3 = n3;
	if (n4 !== void 0) prop.n4 = n4;
	if (n5 !== void 0) prop.n5 = n5;
	if (n6 !== void 0) prop.n6 = n6;
	if (n7 !== void 0) prop.n7 = n7;
	if (list !== void 0) prop.list = list;
	return prop.value;
}
var TweakGroupBase = class {
	/**
	* @param {string} stateName
	* @param {Record<string, StateProp>} nameSpace
	* @param {string[]} keys
	*/
	constructor(stateName, nameSpace, keys) {
		this.stateName = stateName;
		this.nameSpace = nameSpace;
		this.keys = keys;
		this.dirty = false;
		this.isTweakGroup = true;
		this.changed = false;
	}
	/** Register a pre-built type descriptor, e.g. group.add('x', Float(0, 0, 100))
	* @param {string} key
	* @param {TweakRegister} params
	*/
	add(key, params) {
		return register(this, key, params);
	}
	/** @param {string} [filter] */
	hasKeys(filter) {
		if (!this.keys.length) return false;
		if (!filter) return true;
		const ks = this.keys, ns = this.nameSpace, fl = filter.length;
		for (let i = 0, l = ks.length; i < l; i++) {
			const k = ks[i];
			if (!ns[k]) continue;
			if (k.startsWith(filter) && (k.length === fl || k[fl] === "/" || k[fl] === " ")) return true;
		}
		return false;
	}
	/** @param {string} [filter] */
	hasUnsaved(filter) {
		const ks = this.keys;
		const ns = this.nameSpace;
		for (let i = 0, l = ks.length; i < l; i++) {
			const p = ns[ks[i]];
			if (!p || !p.used || isPropEq(p.value, p.saved)) continue;
			if (!filter) return true;
			const fl = filter.length;
			const k = ks[i];
			if (k.startsWith(filter) && (k.length === fl || k[fl] === "/" || k[fl] === " ")) return true;
		}
		return false;
	}
};
/** @param {string} stateName */
function createNamespace(stateName) {
	if (!syncedTweaks[stateName]) syncedTweaks[stateName] = {};
	if (!sortedKeys[stateName]) sortedKeys[stateName] = [];
	return new TweakGroupBase(stateName, syncedTweaks[stateName], sortedKeys[stateName]);
}
/**
* @param {string} name
* @param {Record<string, TweakRegister | Record<string, TweakRegister>>} [schema]
*/
function createTweaks(name, schema) {
	let group = groups.get(name);
	if (!group) {
		group = createNamespace(name);
		groups.set(name, group);
	}
	if (schema) for (const key in schema) {
		const entry = schema[key];
		if (entry && typeof entry === "object" && !entry.type) {
			if (!(key in group)) {
				const subObj = {};
				for (const subKey in entry) {
					const fullKey = key + "/" + subKey;
					Object.defineProperty(subObj, subKey, {
						get() {
							return group.nameSpace[fullKey].value;
						},
						set(v) {
							group.nameSpace[fullKey].value = v;
							group.dirty = true;
						},
						enumerable: true
					});
				}
				Object.defineProperty(group, key, {
					value: subObj,
					enumerable: true
				});
			}
			const nested = entry;
			for (const subKey in nested) register(group, key + "/" + subKey, nested[subKey]);
		} else register(group, key, entry);
	}
	return group;
}
/**
* @param {string} typeName
* @param {any} typeDefault
* @return {(...args: any[]) => TweakRegister}
*/
function registerType(typeName, typeDefault) {
	/** @type {(...args: any[]) => TweakRegister} */
	const paramsFactory = (defaultValue = typeDefault, ...ns) => ({
		type: typeName,
		defaultValue,
		n1: ns[0],
		n2: ns[1],
		n3: ns[2],
		n4: ns[3],
		n5: ns[4],
		n6: ns[5],
		n7: ns[6]
	});
	/** @type {any} */ TweakGroupBase.prototype[typeName] = function(key, ...args) {
		if (args.length === 0 && this.nameSpace[key]) {
			const prop = this.nameSpace[key];
			prop.used = true;
			const newOrder = nextOrder();
			if (prop.order !== newOrder) {
				prop.order = newOrder;
				this.dirty = true;
			}
			return prop.value;
		}
		return register(this, key, paramsFactory(...args));
	};
	return paramsFactory;
}
/**
* @param {string} typeName
* @param {(prop: StateProp, labelKey: string) => boolean} constructorFn
*/
function registerTypeGUI(typeName, constructorFn) {
	typeRegistry.set(typeName, constructorFn);
}
var Float = registerType("Float", 0);
var Int = registerType("Int", 0);
registerType("Num", 0);
registerType("Str", "");
var Bool = registerType("Bool", false);
registerType("Color", [
	1,
	1,
	1,
	1
]);
//#endregion
//#region src/shaderlibrary/thirdparty/tweaks/tweaks/gui.js
/** @import {StateProp} from './state.js' */
/** @import  {TweakGroup} from './tweaks.js' */
/** @typedef {{[key: string|number]: any}} Target */
/** @typedef {((newValue?: any) => any) & { value: any, _isRef: true, toJSON: () => any }} Ref */
/** @typedef {number|string} LabelKey */
/** @typedef {CSSStyleDeclaration & { anchorName: string, positionAnchor: string, positionArea: string }} AnchorStyle */
/** @type {string} */
var PREFIX = "gui_";
/** @type {Map<number, Widget>} */
var uidWidgetMap = /* @__PURE__ */ new Map();
/** @type {WeakMap<Target, number>} */
var targetUidMap = /* @__PURE__ */ new WeakMap();
/** @type {WeakMap<HTMLElement, Widget>} */
var inputWidgetMap = /* @__PURE__ */ new WeakMap();
/** @type {Map<string, Widget>} */
var widgetsMap = /* @__PURE__ */ new Map();
/** @type {((target: any, key: string) => void)|null} */
var onUserEdit = null;
/** App hook: called with a tweak's namespace key when its per-row lock button
*  is pressed. Setting it is what makes the buttons exist at all.
*  @type {((key: string) => void)|null} */
var onLockToggle = null;
/** @type {WeakMap<HTMLElement, HTMLDivElement>} */
var windowContentWrappers = /* @__PURE__ */ new WeakMap();
/** @type {WeakMap<HTMLElement, ResizeObserver>} */
var resizeObservers = /* @__PURE__ */ new WeakMap();
/** @type {WeakMap<HTMLElement, Widget>} */
var lazyWidgets = /* @__PURE__ */ new WeakMap();
/** @type {Map<HTMLElement, IntersectionObserver>} One observer per scroll container */
var lazyObservers = /* @__PURE__ */ new Map();
/** @type {Widget[]} Tracks anchored window opening order for sequential Esc closing */
var anchoredStack = [];
/** @type {Map<number, { groups: TweakGroup[], content: Widget|null, scrollTarget: Widget|null, footerTarget: Widget|null, tweakEntries: any[], lastGroupCount: number, tweaksFolderLabel: string, hasFolderOps: boolean }>} */
var panelTweakInfoMap = /* @__PURE__ */ new Map();
/** @type {Widget|null} */
var tweaksFolderWidget = null;
/** App-provided actions for the panel footer, wired by the host app (core
*  Tweaks.ts). The library has no notion of the per-sketch tweaks.json, so
*  SAVE-to-file delegates back to the app. `baseValues`, if given, is polled
*  for keys whose live `value` is a transient overlay (e.g. a SnapshotTimeline
*  preview) rather than the authored baseline; it maps each such key to its
*  authored *base* value. Both the SAVE commit and the unsaved-dirty count
*  below use that base in place of the live `value`, so the layered model
*  (baseline → panel edit → timeline override → shader) holds: SAVE persists
*  the panel edit, and the override neither corrupts what's saved nor shows as
*  spurious unsaved work.
*
*  `extraUnsaved` and `revert` let the app put state of its own through this
*  same bar — anything that is part of what SAVE writes but is not a tweak
*  value, so the per-prop value/saved comparison below cannot see it (the panel
*  lock set is the one that exists). `extraUnsaved` is counted into the unsaved
*  total, so SAVE and REVERT go live and the count reads true; `revert` is
*  called alongside the value revert.
*  @type {{ save: (() => void)|null, baseValues: (() => Map<string, any>)|null,
*           extraUnsaved: (() => number)|null, revert: (() => void)|null }} */
var panelActions = {
	save: null,
	baseValues: null,
	extraUnsaved: null,
	revert: null
};
/** @param {Partial<typeof panelActions>} actions */
function setPanelActions(actions) {
	panelActions = {
		...panelActions,
		...actions
	};
}
/** Unsaved tweak values this frame, plus whatever the app is counting in. */
function unsavedCount() {
	return frameUnsavedCount + (panelActions.extraUnsaved?.() ?? 0);
}
/** @type {Set<string>} */
var containerTypes = /* @__PURE__ */ new Set([
	"gui_panel",
	"gui_root",
	"gui_popup_window"
]);
/** @type {HTMLElement} */
var docBody = document.body;
/** @type {Map<Document, Widget>} */
var popupDocMap = /* @__PURE__ */ new Map();
/** @type {Map<string, Widget>} */
var popupWidgetsMap = /* @__PURE__ */ new Map();
/** @type {(() => void)[]} */
var constructors = [];
/** @type {Target} */
var globalTarget = {};
/** @type {{ head: Widget|null, tail: Widget|null }} */
var widgetsList = {
	head: null,
	tail: null
};
/** @type {Widget[]} */
var parentWidgetStack = [];
/** @type {Widget[]} */
var groupWidgetStack = [];
/** @type {(Widget|null)[]} */
var groupItemWidgetStack = [];
/** @type {any[]} */
var pendingUpdates = [];
/** @type {Set<string>} */
var pressedKeys = /* @__PURE__ */ new Set();
/** @type {Set<string>} */
var heldKeys = /* @__PURE__ */ new Set();
/** @type {Set<string>} */
var preventDefaultKeys = /* @__PURE__ */ new Set();
/** @type {Map<string, HTMLElement>} Maps anchor names to their elements */
var anchoredElements = /* @__PURE__ */ new Map();
/** @type {(Widget|null)[]} */ var anchorPrevWidgets = [];
/** @type {Document[]} */
var documentStack = [];
/** @type {(number|string)[]} */
var idStack = [];
/** @type {Widget|null} */
var prevWidget = null;
/** @type {boolean} */
var appendMode = false;
/** @type {number} */
var parentStackIndex = 0;
/** @type {number} */
var groupStackIndex = -1;
/** @type {number} */
var frameCursor = 0;
/** @type {Widget[]} */
var prevFrameWidgets = [];
/** @type {Widget[]} */
var currFrameWidgets = [];
/** @type {number} */
var nextTargetUid = 1;
/** @type {boolean} */
var rafPending = false;
/** @type {boolean} */
var forceAllFoldersOpen = true;
/** @type {number} */
var frameUnsavedCount = 0;
/** @type {number} */
var frameNonDefaultCount = 0;
/** @type {number} */
var frameTime = 0;
/** @type {number} */
var FPS = 10;
/** @type {number} */
var panelMinW = 0;
/** @type {number} */
var panelMinH = 0;
/** @type {number} */
var guiScale = 1;
/** @type {number} */
var panelZIndex = 1e6;
/** @type {Widget|null} Head of dirty input linked list for batched DOM writes */
var dirtyHead = null;
/** @type {number} */
var idStackIndex = -1;
/** @type {number|string} */
var currentGlobalId = 0;
/** @type {number} */
var winW = window.innerWidth;
/** @type {number} */
var winH = window.innerHeight;
/** @type {Document} */
var currentDocument = document;
var documentStackIndex = -1;
/** @type {Widget|null} */
var currentWindowWidget = null;
/** @type {boolean} */
var currentWindowIsFloating = false;
/** @type {Ref|null} */
var currentWindowYRef = null;
/** @type {Ref|null} */
var currentWindowXRef = null;
/** @type {Ref|null} */
var currentWindowVisibleRef = null;
/** @type {Ref|null} */
var currentWindowHeightRef = null;
/** @type {string} */
var nextAnchorName = "";
/** @type {string} */
var nextAnchorArea = "";
/** @type {string} */
var nextAnchorAlign = "";
/** @param {HTMLElement} $root */
function findAnchorRoot($root) {
	for (let i = 0, l = anchoredStack.length; i < l; i++) if (anchoredStack[i].$root === $root && anchoredStack[i].anchorParent) return findAnchorRoot(anchoredStack[i].anchorParent);
	return $root;
}
/**
* @param {HTMLElement} $el
* @param {Widget} [w]
*/
function raiseZIndex($el, w) {
	panelZIndex++;
	$el.style.zIndex = `${panelZIndex}`;
	if (w) w.zIndex = panelZIndex;
}
/** @param {HTMLElement} $root */
function raiseAnchoredChildren($root) {
	for (let i = 0, l = anchoredStack.length; i < l; i++) {
		const w = anchoredStack[i];
		if (w.anchorParent === $root) {
			raiseZIndex(w.$root, w);
			raiseAnchoredChildren(w.$root);
		}
	}
}
/** @param {HTMLElement} root */
function getLazyObserver(root) {
	let observer = lazyObservers.get(root);
	if (!observer) {
		observer = new IntersectionObserver((entries) => {
			for (let i = 0; i < entries.length; i++) {
				const w = lazyWidgets.get(entries[i].target);
				if (w) {
					w.n1 = entries[i].isIntersecting ? 1 : 0;
					requestRender();
				}
			}
		}, {
			root,
			rootMargin: "25%"
		});
		lazyObservers.set(root, observer);
	}
	return observer;
}
/**
* Sets position (px) on the previous widget. Only writes when values change.
* @param {number} [left]
* @param {number} [top]
* @param {number} [right]
* @param {number} [bottom]
*/
function SetPosition(left, top, right, bottom) {
	const w = prevWidget;
	if (!w) return;
	if (left !== void 0 && w.left !== left || top !== void 0 && w.top !== top || right !== void 0 && w.right !== right || bottom !== void 0 && w.bottom !== bottom) {
		if (left !== void 0) w.left = left;
		if (top !== void 0) w.top = top;
		if (right !== void 0) w.right = right;
		if (bottom !== void 0) w.bottom = bottom;
		w.dirtyFlags |= 1;
		markDirty(w);
	}
}
/**
* Sets position (%) on the previous widget. Only writes when values change.
* @param {number} [left]
* @param {number} [top]
* @param {number} [right]
* @param {number} [bottom]
*/
function SetPositionPercent(left, top, right, bottom) {
	const w = prevWidget;
	if (!w) return;
	if (left !== void 0 && w.left !== left || top !== void 0 && w.top !== top || right !== void 0 && w.right !== right || bottom !== void 0 && w.bottom !== bottom) {
		if (left !== void 0) w.left = left;
		if (top !== void 0) w.top = top;
		if (right !== void 0) w.right = right;
		if (bottom !== void 0) w.bottom = bottom;
		w.dirtyFlags |= 2;
		markDirty(w);
	}
}
/**
* Sets dimension (px) on the previous widget. Only writes when values change.
* @param {number} [width]
* @param {number} [height]
*/
function SetDimension(width, height) {
	const w = prevWidget;
	if (!w) return;
	if (width !== void 0 && w.width !== width || height !== void 0 && w.height !== height) {
		if (width !== void 0) w.width = width;
		if (height !== void 0) w.height = height;
		w.dirtyFlags |= 4;
		markDirty(w);
	}
}
/**
* Sets dimension (%) on the previous widget. Only writes when values change.
* @param {number} [width]
* @param {number} [height]
*/
function SetDimensionPercent(width, height) {
	const w = prevWidget;
	if (!w) return;
	if (width !== void 0 && w.width !== width || height !== void 0 && w.height !== height) {
		if (width !== void 0) w.width = width;
		if (height !== void 0) w.height = height;
		w.dirtyFlags |= 8;
		markDirty(w);
	}
}
/**
* Clamp height to available viewport space below top. Position stays fixed.
* @param {number} t
* @param {number} h
* @returns {number}
*/
function clampH(t, h) {
	if (t + h > winH) h = winH - t;
	if (h < panelMinH) h = panelMinH;
	return h;
}
/**
* @param {Target} target
* @param {LabelKey} key
* @param {any} value
*/
function pushUpdate(target, key, value) {
	pendingUpdates.push(target, key, value);
	if (!target._isRef && onUserEdit) onUserEdit(target, key);
	requestRender();
}
function flushUpdates() {
	let localChanged = false;
	for (let i = 0; i < pendingUpdates.length; i += 3) {
		const target = pendingUpdates[i];
		target[pendingUpdates[i + 1]] = pendingUpdates[i + 2];
		if (target._isRef) localChanged = true;
	}
	pendingUpdates.length = 0;
	if (localChanged) saveLocal();
}
/**
* @param {LabelKey} key
* @param {any} valueOrRef
* @param {any} [fallback]
* @return {Ref}
*/
function ensureRef(key, valueOrRef, fallback) {
	if (valueOrRef && valueOrRef._isRef) return valueOrRef;
	return Ref(key, valueOrRef !== void 0 ? valueOrRef : fallback);
}
/** @this {{ value: any }} */
function refToJSON() {
	return { value: this.value };
}
/**
* @param {any} initVal
* @return {Ref}
*/
function createRef(initVal) {
	/** @type {Ref} */
	function ref(newValue) {
		if (newValue === void 0) return ref.value;
		if (ref.value !== newValue) {
			ref.value = newValue;
			pushUpdate(ref, "value", newValue);
		}
		return newValue;
	}
	ref._isRef = true;
	ref.value = initVal;
	ref.toJSON = refToJSON;
	return ref;
}
/**
* @param {LabelKey} key
* @param {any} [initialValue]
* @return {Ref}
*/
function Ref(key, initialValue) {
	const isGlobal = typeof key === "string" && key[0] === "@";
	const parent = parentWidgetStack[parentStackIndex];
	const scopeId = isGlobal ? 0 : parent ? parent.uid : 0;
	let scope = localState[scopeId];
	if (!scope) scope = localState[scopeId] = {};
	let ref = scope[key];
	if (!ref) ref = scope[key] = createRef(initialValue === void 0 ? true : initialValue);
	else if (!ref._isRef) ref = scope[key] = createRef(ref.value);
	return ref;
}
function requestRender() {
	if (!rafPending) {
		rafPending = true;
		requestAnimationFrame(renderLoop);
	}
}
/** @param {number} value */
function setScale(value) {
	guiScale = value;
	document.documentElement.style.setProperty("--gui-scale", "" + value);
	panelMinW = 0;
	panelMinH = 0;
}
/**
* @param {string} uid
* @param {string} type
* @return {HTMLElement}
*/
function createElement(uid, type) {
	const $el = currentDocument.createElement(type);
	$el.id = PREFIX + uid;
	return $el;
}
var Widget = class {
	/**
	* @param {number} uid
	* @param {number} parentUid
	* @param {string} type
	* @param {LabelKey} labelKey
	* @param {Target} target
	* @param {string} elType
	*/
	constructor(uid, parentUid, type, labelKey, target, elType) {
		/** @type {LabelKey} */
		let key = labelKey;
		/** @type {string|null} */
		let label = null;
		/** @type {string|null} */
		let customId = null;
		/** @type {number} */
		let labelModifierPos = -1;
		/** @type {boolean} */
		const hasRef = target._isRef;
		if (hasRef) key = "value";
		if (typeof labelKey === "string") {
			const sepIdx = labelKey.indexOf("::");
			if (sepIdx >= 0) {
				labelModifierPos = sepIdx + 2;
				if (labelModifierPos < labelKey.length && labelKey.charCodeAt(labelModifierPos) === 34) {
					const closeQuote = labelKey.indexOf("\"", labelModifierPos + 1);
					if (closeQuote >= 0) labelModifierPos = closeQuote + 1;
				}
				if (!hasRef) {
					const keyStr = labelKey.slice(0, sepIdx);
					const n = +keyStr;
					key = n === n ? n : keyStr;
				}
				if (labelModifierPos > sepIdx + 2) label = labelKey.slice(sepIdx + 3, labelModifierPos - 1) || "";
				else label = sepIdx > 0 ? labelKey.slice(0, sepIdx) : null;
			} else {
				if (!hasRef) {
					const n = +labelKey;
					key = n === n ? n : labelKey;
				}
				label = labelKey;
			}
		} else label = `${labelKey}`;
		const dotIdx = elType.indexOf(".");
		const tag = dotIdx >= 0 ? elType.slice(0, dotIdx) : elType;
		const isBodyType = elType === "body";
		/** @type {HTMLElement} */
		const $root = isBodyType ? docBody : elType[0] === "#" && document.querySelector(elType) || createElement(`${uid}`, elType[0] === "#" ? "div" : tag);
		if (!isBodyType) $root.classList.add(type);
		if (labelModifierPos >= 0) customId = applyLabelModifier($root, labelKey, labelModifierPos);
		if (dotIdx >= 0 && elType[0] !== "#") {
			const bracketIdx = elType.indexOf("[");
			const classEnd = bracketIdx >= 0 ? bracketIdx : elType.length;
			let i = dotIdx;
			while (i < classEnd) {
				let j = elType.indexOf(".", i + 1);
				if (j < 0 || j > classEnd) j = classEnd;
				$root.classList.add(elType.slice(i + 1, j));
				i = j;
			}
			if (bracketIdx >= 0) applyLabelModifier($root, elType, bracketIdx);
		} else if (elType[0] !== "#") {
			const bracketIdx = elType.indexOf("[");
			if (bracketIdx >= 0) applyLabelModifier($root, elType, bracketIdx);
		}
		/** @type {number} */
		this.uid = uid;
		/** @type {string} */
		this.type = type;
		/** @type {string} */
		this.elType = elType;
		/** @type {LabelKey} */
		this.labelKey = labelKey;
		/** @type {number} */
		this.parentUid = parentUid;
		/** @type {number|string} */
		this.globalId = 0;
		/** @type {Target} */
		this.target = target;
		/** @type {LabelKey} */
		this.key = key;
		/** @type {string|null} */
		this.label = label;
		/** @type {HTMLElement} */
		this.$root = $root;
		/** @type {HTMLElement|SVGElement} */
		this.$input = $root;
		/** @type {HTMLElement} */
		this.$content = $root;
		/** @type {any} */
		this.value = void 0;
		/** @type {number} */
		this.n1 = NaN;
		/** @type {number} */
		this.n2 = NaN;
		/** @type {number} */
		this.n3 = NaN;
		/** @type {number} */
		this.n4 = NaN;
		/** @type {number} */
		this.n5 = NaN;
		/** @type {number} */
		this.n6 = NaN;
		/** @type {number} */
		this.n7 = NaN;
		/** @type {boolean} */
		this.init = false;
		/** @type {boolean} */
		this.used = false;
		/** @type {boolean} */
		this.removed = false;
		/** @type {boolean} */
		this.active = false;
		/** @type {number} Cached tweak row state: bit 0 = unsaved, bit 1 = modified, bit 2 = revert button added */
		this.tweakState = 0;
		/** @type {HTMLElement|null} */
		this.anchorParent = null;
		/** @type {number} */
		this.zIndex = 0;
		/** @type {number} */
		this.left = NaN;
		/** @type {number} */
		this.top = NaN;
		/** @type {number} */
		this.right = NaN;
		/** @type {number} */
		this.bottom = NaN;
		/** @type {number} */
		this.width = NaN;
		/** @type {number} */
		this.height = NaN;
		/** @type {Widget|null} */
		this.dirtyNext = null;
		/** @type {number} Bitmask: 1 = position dirty (px), 2 = position dirty (%), 4 = dimension dirty (px), 8 = dimension dirty (%) */
		this.dirtyFlags = 0;
		/** @type {Widget|null} */
		this.prev = null;
		/** @type {Widget|null} */
		this.next = null;
		if (customId) {
			if (type === "gui_popup_window") popupWidgetsMap.set("#" + customId, this);
			else {
				const prev = widgetsMap.get("#" + customId);
				if (!prev || prev.removed) widgetsMap.set("#" + customId, this);
			}
		}
	}
};
/** @param {Widget} child */
function addToList(child) {
	const prev = widgetsList.tail;
	const next = prev ? prev.next : widgetsList.head;
	prev ? prev.next = child : widgetsList.head = child;
	next ? next.prev = child : widgetsList.tail = child;
	child.prev = prev;
	child.next = next;
}
/** @param {Widget} child */
function removeFromList(child) {
	const prev = child.prev;
	const next = child.next;
	prev ? prev.next = next : widgetsList.head = next;
	next ? next.prev = prev : widgetsList.tail = prev;
	child.prev = null;
	child.next = null;
}
/**
* @param {HTMLElement} $el
* @param {string} lk
* @param {number} labelModifierPos
* @return {string|null}
*/
function applyLabelModifier($el, lk, labelModifierPos) {
	let customId = null;
	for (let i = labelModifierPos; i < lk.length;) {
		const ch = lk.charCodeAt(i);
		if (ch === 91) {
			const end = lk.indexOf("]", i + 1);
			if (end < 0) break;
			const eqIdx = lk.indexOf("=", i + 1);
			if (eqIdx > -1 && eqIdx < end) {
				const attrName = lk.slice(i + 1, eqIdx);
				const attrValue = lk.slice(eqIdx + 1, end);
				if (attrName === "style") $el.style.cssText += attrValue;
				else $el.setAttribute(attrName, attrValue);
			} else $el.setAttribute(lk.slice(i + 1, end), "");
			i = end + 1;
		} else {
			let end = i + 1;
			while (end < lk.length) {
				const c = lk.charCodeAt(end);
				if (c === 35 || c === 46 || c === 91) break;
				end++;
			}
			if (end > i + 1) {
				if (ch === 35) customId = lk.slice(i + 1, end);
				else if (ch === 46) $el.classList.add(lk.slice(i + 1, end));
			}
			i = end;
		}
	}
	return customId;
}
/**
* @param {string} type
* @param {LabelKey} labelKey
* @param {Target} target
* @param {string} elType
* @return {Widget}
*/
function getOrCreateWidget(type, labelKey, target, elType) {
	if (!parentWidgetStack[0]) parentWidgetStack[0] = new Widget(0, 0, "body", "body", globalTarget, "body");
	let currParent = parentWidgetStack[parentStackIndex];
	if (!containerTypes.has(type) && currParent.type === "body") {
		const panelWidget = getOrCreateWidget("gui_panel", "#GUI", globalTarget, "div.gui_root.gui_panel.is_floating");
		if (!panelWidget.init) {
			panelWidget.active = true;
			panelWidget.init = true;
		}
		parentWidgetStack[++parentStackIndex] = panelWidget;
		prevWidget = null;
		currParent = panelWidget;
	}
	/** @type {Widget|undefined} */
	const prevFrameWidget = prevFrameWidgets[frameCursor];
	if (prevFrameWidget && !prevFrameWidget.removed && prevFrameWidget.type === type && prevFrameWidget.labelKey === labelKey && prevFrameWidget.target === target && prevFrameWidget.elType === elType && prevFrameWidget.parentUid === currParent.uid && prevFrameWidget.globalId === currentGlobalId) {
		currFrameWidgets[frameCursor] = prevFrameWidget;
		prevWidget = prevFrameWidget;
		prevFrameWidget.used = true;
		frameCursor++;
		return prevFrameWidget;
	}
	let targetUid = targetUidMap.get(target);
	if (!targetUid) {
		targetUid = nextTargetUid++;
		targetUidMap.set(target, targetUid);
	}
	const widgetPath = `${currentGlobalId}_${currParent.uid}_${type}_${elType}_${labelKey}_${targetUid}`;
	let hash = 5381;
	for (let i = 0, l = widgetPath.length; i < l; i++) hash = (hash << 5) + hash ^ widgetPath.charCodeAt(i);
	let uid = hash >>> 0 & 1073741823;
	let widget = uidWidgetMap.get(uid);
	if (widget && (widget.type !== type || widget.labelKey !== labelKey || widget.target !== target || widget.elType !== elType || widget.parentUid !== currParent.uid || widget.globalId !== currentGlobalId)) {
		console.warn("Hash colision detected");
		do {
			uid = uid + 1 & 1073741823;
			widget = uidWidgetMap.get(uid);
		} while (widget && (widget.type !== type || widget.labelKey !== labelKey || widget.target !== target || widget.elType !== elType || widget.parentUid !== currParent.uid || widget.globalId !== currentGlobalId));
	}
	if (!widget) {
		widget = new Widget(uid, currParent.uid, type, labelKey, target, elType);
		uidWidgetMap.set(uid, widget);
		addToList(widget);
	}
	widget.globalId = currentGlobalId;
	if (widget.$root.id === PREFIX + widget.uid && widget.type !== "gui_popup_window") {
		if (prevWidget && prevWidget.parentUid === currParent.uid) {
			if (widget.$root.previousElementSibling !== prevWidget.$root) prevWidget.$root.after(widget.$root);
			if (prevWidget.type === "label") {
				const inputTag = widget.$input.tagName;
				if (inputTag === "INPUT" || inputTag === "SELECT" || inputTag === "TEXTAREA" || inputTag === "BUTTON")
 /** @type {HTMLLabelElement} */ prevWidget.$root.htmlFor = widget.$input.id;
				else if (prevWidget.$root.tagName === "LABEL") {
					const $label = prevWidget.$root;
					const $span = document.createElement("span");
					$span.className = $label.className;
					while ($label.firstChild) $span.appendChild($label.firstChild);
					$label.replaceWith($span);
					prevWidget.$root = $span;
					prevWidget.$content = $span;
					prevWidget.$input = $span;
				}
			}
		} else if (appendMode || currParent.type === "body" || currParent.type === "gui_popup_window") {
			if (widget.$root.parentElement !== currParent.$content) currParent.$content.append(widget.$root);
		} else if (widget.$root.parentElement !== currParent.$content || widget.$root !== currParent.$content.firstElementChild) currParent.$content.prepend(widget.$root);
	}
	currFrameWidgets[frameCursor] = widget;
	prevWidget = widget;
	widget.used = true;
	frameCursor++;
	return widget;
}
/**
* @param {string} value
* @return {string}
*/
function filterNumeric(value) {
	let result = "";
	let hasDot = false, hasE = false, afterE = false, hasDigit = false;
	for (const char of value) if (char === "-" && (result === "" || afterE)) {
		result += char;
		afterE = false;
	} else if (char === "+" && afterE) {
		result += char;
		afterE = false;
	} else if ((char === "." || char === ",") && !hasDot && !hasE) {
		result += ".";
		hasDot = true;
	} else if ((char === "e" || char === "E") && !hasE && hasDigit) {
		result += "e";
		hasE = afterE = true;
	} else if (char >= "0" && char <= "9") {
		result += char;
		hasDigit = true;
		afterE = false;
	}
	return result === "." ? "0." : result;
}
/**
* @param {Widget} widget
* @param {number} value
* @return {string}
*/
function snapClampInputValue(widget, value) {
	const min = widget.n1;
	const max = widget.n2;
	const step = widget.n3 > 0 ? widget.n3 : 1;
	const offset = isFinite(min) ? min : isFinite(max) ? max : 0;
	const rounded = Math.round((value - offset) / step) * step + offset;
	const stepString = `${step}`;
	const dotIndex = stepString.indexOf(".");
	const decimals = dotIndex === -1 ? 0 : stepString.length - dotIndex - 1;
	let result = rounded;
	if (widget.n4 < widget.n5) result = Math.min(widget.n5, Math.max(widget.n4, result));
	return result.toFixed(decimals);
}
/** @param {Event} e */
function onMeasureInput(e) {
	const $input = e.target;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	const raw = $input.value;
	const num = parseFloat(raw);
	if (num !== num) return;
	const unit = raw.slice(`${num}`.length);
	const clamped = +snapClampInputValue(widget, num);
	pushUpdate(widget.target, widget.key, unit ? clamped + unit : +clamped);
	if (e.type === "blur") {
		widget.active = true;
		if (!unit) widget.target.n4 = "";
	}
	requestRender();
}
/** @param {Event} e */
function onNumberInput(e) {
	const $input = e.currentTarget;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	const inputValue = filterNumeric($input.value);
	$input.value = inputValue;
	const value = parseFloat(inputValue);
	if (isNaN(value)) return;
	const clamped = +snapClampInputValue(widget, value);
	if (widget.type === "range_input") $input.value = `${clamped}`;
	pushUpdate(widget.target, widget.key, clamped);
	widget.value = clamped;
	widget.active = true;
}
/** @param {KeyboardEvent} e */
function onNumberKeydown(e) {
	const $input = e.currentTarget;
	if ($input.readOnly || $input.disabled) return;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	const c = e.code;
	const isRange = widget.type === "range_input";
	if (!(c === "ArrowUp" || c === "ArrowDown") && !(isRange && (c === "ArrowLeft" || c === "ArrowRight"))) return;
	const currentValue = parseFloat($input.value);
	if (isNaN(currentValue)) return;
	e.preventDefault();
	const step = widget.n3;
	let increment;
	/**
	* step      | normal    | alt    | shift
	* ----------|-----------|--------|------------
	* ≤ 0       | 1         | 1      | 10
	* < 0.1     | step x 10 | step   | step x 100
	* < 1       | step      | step   | step x 10
	* ≥ 1       | step      | step   | step x 2
	*/
	if (step <= 0) increment = e.shiftKey ? 10 : 1;
	else if (e.altKey) increment = step;
	else if (e.shiftKey) increment = step >= 1 ? step * 2 : step >= .1 ? step * 10 : step * 100;
	else increment = step >= .1 ? step : step * 10;
	const clamped = snapClampInputValue(widget, currentValue + increment * (c === "ArrowUp" || c === "ArrowRight" ? 1 : -1));
	const isMeasure = widget.type === "measure_input";
	const unit = isMeasure ? $input.value.slice(`${currentValue}`.length) : "";
	if (isMeasure) {
		const writeValue = unit ? clamped + unit : clamped;
		$input.value = writeValue;
		pushUpdate(widget.target, widget.key, writeValue);
		widget.value = writeValue;
	} else {
		$input.value = clamped;
		pushUpdate(widget.target, widget.key, +clamped);
		widget.value = +clamped;
	}
	widget.active = true;
}
/** @param {Event} e */
function onInput(e) {
	const $input = e.currentTarget;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	const value = $input.value;
	if (widget.target[widget.key] !== value) {
		pushUpdate(widget.target, widget.key, value);
		widget.value = value;
		widget.active = true;
	}
}
/** @param {Event} e */
function onButtonClick(e) {
	const $input = e.currentTarget;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	widget.active = true;
	requestRender();
}
/** @param {Event} e */
function onToggleClick(e) {
	const $input = e.currentTarget;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	pushUpdate(widget.target, widget.key, !widget.target[widget.key]);
	widget.active = true;
}
/** @param {PointerEvent} e */
function onPoint2DDown(e) {
	e.preventDefault();
	/** @type {HTMLElement} */ e.currentTarget.setPointerCapture(e.pointerId);
}
/** @returns {Widget|null} */
function findParentPanel() {
	for (let i = parentStackIndex; i >= 0; i--) {
		const t = parentWidgetStack[i]?.type;
		if (t === "gui_panel" || t === "gui_popup_window") return parentWidgetStack[i];
	}
	return null;
}
/** @param {PointerEvent} e */
function onPoint2DMove(e) {
	const $point = e.currentTarget;
	const widget = inputWidgetMap.get($point);
	if (!widget || !$point.hasPointerCapture(e.pointerId)) return;
	const rect = $point.parentElement.getBoundingClientRect();
	const minX = widget.n1, maxX = widget.n2;
	const minY = widget.n3, maxY = widget.n4;
	const step = widget.n5;
	const padX = widget.n6, padY = widget.n7;
	let rx = (e.clientX - rect.left) / rect.width;
	let ry = 1 - (e.clientY - rect.top) / rect.height;
	let x = minX + rx * (maxX - minX);
	let y = minY + ry * (maxY - minY);
	if (step > 0) {
		x = Math.round((x - minX) / step) * step + minX;
		y = Math.round((y - minY) / step) * step + minY;
	}
	x = Math.max(minX + padX, Math.min(maxX - padX, x));
	y = Math.max(minY + padY, Math.min(maxY - padY, y));
	const idx = widget.key;
	pushUpdate(widget.target, idx, x);
	pushUpdate(widget.target, idx + 1, y);
	widget.active = true;
}
/** @param {KeyboardEvent} e */
function onPoint2DKeydown(e) {
	const $point = e.currentTarget;
	const widget = inputWidgetMap.get($point);
	if (!widget) return;
	const c = e.code;
	const isX = c === "ArrowLeft" || c === "ArrowRight";
	if (!isX && !(c === "ArrowUp" || c === "ArrowDown")) return;
	e.preventDefault();
	const idx = widget.key;
	const minX = widget.n1, maxX = widget.n2;
	const minY = widget.n3, maxY = widget.n4;
	const step = widget.n5;
	const padX = widget.n6, padY = widget.n7;
	let inc = step > 0 ? step : (isX ? maxX - minX : maxY - minY) / 50;
	if (e.shiftKey) inc *= 10;
	if (e.altKey) inc *= .1;
	if (isX) {
		const x = widget.target[idx];
		const newX = Math.max(minX + padX, Math.min(maxX - padX, x + inc * (c === "ArrowRight" ? 1 : -1)));
		pushUpdate(widget.target, idx, newX);
	} else {
		const y = widget.target[idx + 1];
		const newY = Math.max(minY + padY, Math.min(maxY - padY, y + inc * (c === "ArrowUp" ? 1 : -1)));
		pushUpdate(widget.target, idx + 1, newY);
	}
	widget.active = true;
}
/** @param {Widget} widget */
function updateInputValueIfNeeded(widget) {
	const value = widget.target[widget.key];
	if (widget.value !== value) {
		widget.value = value;
		markDirty(widget);
	}
}
/** @param {Widget} w */
function markDirty(w) {
	if (!w.dirtyNext && w !== dirtyHead) {
		w.dirtyNext = dirtyHead;
		dirtyHead = w;
	}
}
function flushWidgetsValues() {
	let w = dirtyHead;
	while (w) {
		const next = w.dirtyNext;
		const t = w.type;
		const f = w.dirtyFlags;
		if (t === "plot_line_canvas")
 /** @type {SVGPathElement} */ w.$input.setAttribute("d", w.value);
		else if (t === "display_text_input") w.$root.textContent = w.value;
		else if (t === "checkbox_input")
 /** @type {HTMLInputElement} */ w.$root.checked = w.value;
		else if (t === "toggle_button_input") w.$root.classList.toggle("is_active", w.value);
		else if (t === "group") w.$root.classList.toggle("has_unsaved", w.value);
		else if (t === "point2d_input") {
			w.$root.style.left = w.left + "%";
			w.$root.style.top = w.top + "%";
		} else if (t === "scrubber_slider") {
			w.$root.classList.toggle("is_clamped", !!w.n5);
			w.$root.style.setProperty("--clamp-left", "" + w.n1);
			w.$root.style.setProperty("--clamp-right", "" + w.n2);
			if (w.n7) {
				const $tip = w.value;
				$tip.style.translate = w.n6 + "px " + w.top + "px";
				$tip.textContent = "" + w.target[w.key];
			}
		} else if (t === "number_input" || t === "range_input")
 /** @type {HTMLInputElement} */ w.$input.value = snapClampInputValue(w, w.value);
		else if (t === "measure_input") {
			if (document.activeElement !== w.$input) /** @type {HTMLInputElement} */ w.$input.value = w.value;
		} else if (t === "text_input" || t === "select_input_wrapper")
 /** @type {HTMLInputElement} */ w.$input.value = w.value;
		if (f) {
			const s = w.$root.style;
			const unit = f & 1 ? "px" : "%";
			if (f & 3) {
				if (w.left === w.left) s.left = w.left + unit;
				if (w.top === w.top) s.top = w.top + unit;
				if (w.right === w.right) s.right = w.right + unit;
				if (w.bottom === w.bottom) s.bottom = w.bottom + unit;
			}
			if (f & 12) {
				const dUnit = f & 4 ? "px" : "%";
				if (w.width === w.width) s.width = w.width + dUnit;
				if (w.height === w.height) s.height = w.height + dUnit;
			}
			w.dirtyFlags = 0;
		}
		w.dirtyNext = null;
		w = next;
	}
	dirtyHead = null;
}
/**
* @param {Widget} widget
* @param {number} min
* @param {number} max
* @param {number} step
*/
function updateNumberInputConstraintsIfNeeded(widget, min, max, step) {
	if (widget.n1 !== min) {
		widget.n1 = min;
		/** @type {HTMLInputElement} */ widget.$input.min = isFinite(min) ? `${min}` : "";
	}
	if (widget.n2 !== max) {
		widget.n2 = max;
		/** @type {HTMLInputElement} */ widget.$input.max = isFinite(max) ? `${max}` : "";
	}
	if (widget.n3 !== step) {
		widget.n3 = step;
		/** @type {HTMLInputElement} */ widget.$input.step = step > 0 ? `${step}` : "";
	}
}
/**
* @param {Widget} widget
* @return {boolean}
*/
function getAndResetActiveState(widget) {
	const active = widget.active;
	widget.active = false;
	return active;
}
/**
* @param {Widget} [parentWidget]
*/
function PushParent(parentWidget) {
	const widget = parentWidget || prevWidget;
	if (!widget) return;
	parentWidgetStack[++parentStackIndex] = widget;
	prevWidget = null;
	appendMode = false;
}
/**
* @param {Widget} [parentWidget]
*/
function AppendParent(parentWidget) {
	PushParent(parentWidget);
	appendMode = true;
}
/**
* @param {LabelKey} [labelKey] Only used to keep track of the closed parent
*/
function PopParent(labelKey) {
	if (parentStackIndex <= 0) return;
	prevWidget = parentWidgetStack[parentStackIndex--];
}
/** @param {number|string} id */
function PushId(id) {
	idStack[++idStackIndex] = currentGlobalId;
	currentGlobalId = id;
}
/** @param {number|string} [id] */
function PopId(id) {
	currentGlobalId = idStackIndex >= 0 ? idStack[idStackIndex--] : 0;
}
/**
* @param {string} id
* @return {boolean}
*/
function SetParent(id) {
	const popupWidget = popupWidgetsMap.get(id);
	const namedWidget = popupWidget && popupWidget.used && popupWidget.active ? popupWidget : widgetsMap.get(id) || null;
	if (namedWidget) {
		if (namedWidget.removed) return false;
		namedWidget.used = true;
		parentWidgetStack[++parentStackIndex] = namedWidget;
		prevWidget = null;
		appendMode = true;
		return namedWidget.active;
	}
	if (popupWidget) return false;
	getOrCreateWidget("gui_root", id, globalTarget, id === "body" ? "body" : id[0] === "#" ? id : "#" + id);
	PushParent();
	appendMode = true;
	return true;
}
/**
* @param {Widget} groupWidget
*/
function PushGroup(groupWidget) {
	groupWidgetStack[++groupStackIndex] = groupWidget;
	groupItemWidgetStack[groupStackIndex] = null;
	groupWidget.n1 = 0;
}
/**
* @param {LabelKey} [labelKey] Only used to keep track of the closed parent
*/
function PopGroup(labelKey) {
	if (groupStackIndex >= 0) groupStackIndex--;
}
/**
* @param {LabelKey} id
* @param {string} [elType]
* @param {Target} [target]
* @return {boolean}
*/
function BeginGroup(id, elType = "div.col", target = globalTarget) {
	const widget = getOrCreateWidget("group", id, target, elType);
	if (target.isTweakGroup) {
		const prop = target.nameSpace[widget.key];
		if (prop) {
			const unsaved = prop.value !== prop.saved;
			if (widget.value !== unsaved) {
				widget.value = unsaved;
				markDirty(widget);
			}
		}
	}
	PushParent();
	PushGroup(widget);
	return true;
}
/**
* @param {LabelKey} [id] Only used to keep track of the closed parent
*/
function EndGroup(id) {
	PopParent();
	PopGroup();
}
/**
* @param {LabelKey} id
* @param {string} [elType]
* @return {boolean}
*/
function BeginLazyItem(id, elType = "div.col") {
	const widget = getOrCreateWidget("lazy_item", id, globalTarget, elType);
	if (!widget.init) {
		widget.n1 = 1;
		widget.value = getLazyObserver(widget.$root.closest(".gui_panel") || widget.$root.parentElement);
		lazyWidgets.set(widget.$root, widget);
		/** @type {IntersectionObserver} */ widget.value.observe(widget.$root);
		widget.init = true;
	}
	PushParent();
	if (!widget.n1) PopParent();
	return !!widget.n1;
}
/**
* @param {LabelKey} [id] Only used to keep track of the closed parent
*/
function EndLazyItem(id) {
	PopParent();
}
/**
* @param {HTMLElement} $el
* @param {string} label
*/
function parseLabel($el, label) {
	let start = label.indexOf("<{");
	if (start < 0) {
		$el.innerHTML = label;
		return;
	}
	let pos = 0;
	while (start >= 0) {
		const closeIdx = label.indexOf("}>", start + 2);
		if (closeIdx < 0) break;
		if (start > pos) $el.insertAdjacentHTML("beforeend", label.slice(pos, start));
		$el.appendChild(createIcon(label.slice(start + 2, closeIdx)));
		pos = closeIdx + 2;
		start = label.indexOf("<{", pos);
	}
	if (pos < label.length) $el.insertAdjacentHTML("beforeend", label.slice(pos));
	else if (pos === 0) $el.innerHTML = label;
}
/** @param {string} [labelKey] */
function VSpace(labelKey) {
	const widget = getOrCreateWidget("vspace", prevWidget ? prevWidget.uid : "vspace", globalTarget, "div");
	if (!widget.init) {
		if (labelKey) applyLabelModifier(widget.$root, labelKey, 0);
		widget.init = true;
	}
	return true;
}
/** @param {string} [labelKey] */
function HSpace(labelKey) {
	const widget = getOrCreateWidget("hspace", prevWidget ? prevWidget.uid : "hspace", globalTarget, "div");
	if (!widget.init) {
		if (labelKey) applyLabelModifier(widget.$root, labelKey, 0);
		widget.init = true;
	}
	return true;
}
/** @param {string} [labelKey] */
/** @param {number|string} [size] */
function VGap(size) {
	const widget = getOrCreateWidget("vgap", prevWidget ? prevWidget.uid : "vgap", globalTarget, "div");
	if (!widget.init && typeof size === "string") applyLabelModifier(widget.$root, size, 0);
	if (typeof size === "number" && widget.n1 !== size) {
		widget.n1 = size;
		widget.$root.style.minHeight = `var(--gui-width-${size})`;
	}
	widget.init = true;
	return true;
}
/** @param {number|string} [size] */
function HGap(size) {
	const widget = getOrCreateWidget("hgap", prevWidget ? prevWidget.uid : "hgap", globalTarget, "div");
	if (!widget.init && typeof size === "string") applyLabelModifier(widget.$root, size, 0);
	if (typeof size === "number" && widget.n1 !== size) {
		widget.n1 = size;
		widget.$root.style.width = `var(--gui-width-${size})`;
	}
	widget.init = true;
	return true;
}
/**
* @param {LabelKey} labelKey
*/
function Label(labelKey) {
	const widget = getOrCreateWidget("label", labelKey, globalTarget, "label");
	if (!widget.init) {
		inputWidgetMap.set(widget.$root, widget);
		if (widget.label) parseLabel(widget.$root, widget.label);
		widget.$root.onclick = onButtonClick;
		widget.init = true;
	}
	return getAndResetActiveState(widget);
}
/** @param {LabelKey} label */
function Icon(label) {
	const widget = getOrCreateWidget("icon", label, globalTarget, "div");
	if (!widget.init) {
		if (widget.label) parseLabel(widget.$root, widget.label);
		widget.init = true;
	}
}
/**
* @param {string} elType
* @param {string|number} html
*/
function Html(elType, html) {
	const widget = getOrCreateWidget("html", html, globalTarget, elType);
	if (!widget.init) {
		if (html !== void 0 && widget.label) parseLabel(widget.$root, widget.label);
		widget.init = true;
	}
	if (html !== void 0 && widget.value !== html) {
		widget.value = html;
		widget.$root.innerHTML = `${html}`;
	}
	return true;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function TextInput(target, labelKey) {
	const widget = getOrCreateWidget("text_input", labelKey, target, "input.ui_item.ui_input");
	if (!widget.init) {
		const $input = widget.$root;
		$input.type = "text";
		$input.placeholder = "empty";
		$input.oninput = onInput;
		inputWidgetMap.set($input, widget);
		widget.init = true;
	}
	updateInputValueIfNeeded(widget);
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function Text(target, labelKey) {
	BeginGroup(labelKey, "div.row.text_row", target);
	Label(labelKey);
	const active = TextInput(target, labelKey);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function DisplayTextInput(target, labelKey) {
	const widget = getOrCreateWidget("display_text_input", labelKey, target, "div.ui_item");
	if (!widget.init) widget.init = true;
	const value = widget.target[widget.key];
	if (widget.value !== value) {
		widget.value = value;
		markDirty(widget);
	}
	return false;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function DisplayText(target, labelKey) {
	BeginGroup(labelKey, "div.row.text_row", target);
	Label(labelKey);
	DisplayTextInput(target, labelKey);
	EndGroup();
	return false;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function NumberInput(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	const widget = getOrCreateWidget("number_input", labelKey, target, "input.ui_item.ui_input");
	if (!widget.init) {
		const $input = widget.$root;
		$input.type = "text";
		$input.placeholder = "0";
		$input.inputMode = "decimal";
		$input.oninput = onNumberInput;
		$input.onblur = (e) => requestAnimationFrame(() => onNumberInput(e));
		$input.onkeydown = onNumberKeydown;
		inputWidgetMap.set($input, widget);
		widget.init = true;
	}
	updateNumberInputConstraintsIfNeeded(widget, min, max, step);
	updateInputValueIfNeeded(widget);
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function Number$1(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	BeginGroup(labelKey, "div.row.number_row", target);
	Label(labelKey);
	let active = false;
	if (min !== -Infinity && max !== Infinity) {
		if (SliderInput(target, labelKey, min, max, step)) active = true;
		if (NumberInput(target, labelKey, min, max, step)) active = true;
	} else active = NumberInput(target, labelKey, min, max, step);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function MeasureInput(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	const widget = getOrCreateWidget("measure_input", labelKey, target, "input.number_input.ui_item.ui_input");
	if (!widget.init) {
		const $input = widget.$root;
		$input.type = "text";
		$input.oninput = onMeasureInput;
		$input.onblur = (e) => requestAnimationFrame(() => onMeasureInput(e));
		$input.onkeydown = onNumberKeydown;
		inputWidgetMap.set($input, widget);
		widget.init = true;
	}
	updateNumberInputConstraintsIfNeeded(widget, min, max, step);
	updateInputValueIfNeeded(widget);
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function Measure(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	BeginGroup(labelKey, "div.row.number_row", target);
	const key = groupWidgetStack[groupStackIndex].key;
	Label(labelKey);
	let active = false;
	if (min !== -Infinity && max !== Infinity) {
		const origValue = target[key];
		const numValue = typeof origValue === "string" ? parseFloat(origValue) || 0 : origValue;
		if (origValue !== numValue) target[key] = numValue;
		if (SliderInput(target, labelKey, min, max, step)) active = true;
		if (origValue !== numValue) target[key] = origValue;
		if (MeasureInput(target, labelKey, min, max, step)) active = true;
	} else active = MeasureInput(target, labelKey, min, max, step);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function VectorInput(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	const widget = getOrCreateWidget("fieldset_input", labelKey, target, "fieldset");
	PushParent();
	const vec = widget.target[widget.key];
	let active = false;
	if (Array.isArray(vec)) {
		for (let i = 0; i < vec.length; i++) if (NumberInput(vec, i, min, max, step)) active = true;
	} else if (vec && typeof vec === "object") {
		for (const k in vec) if (NumberInput(vec, k, min, max, step)) active = true;
	}
	PopParent();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function Vector(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	BeginGroup(labelKey, "div.row.vector_row", target);
	Label(labelKey);
	const active = VectorInput(target, labelKey, min, max, step);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function SliderInput(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	const widget = getOrCreateWidget("range_input", labelKey, target, "input.ui_item.ui_input");
	if (!widget.init) {
		const $input = widget.$root;
		$input.type = "range";
		$input.oninput = onNumberInput;
		$input.onkeydown = onNumberKeydown;
		inputWidgetMap.set($input, widget);
		widget.init = true;
	}
	updateNumberInputConstraintsIfNeeded(widget, min, max, step);
	updateInputValueIfNeeded(widget);
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @return {boolean}
*/
function Slider(target, labelKey, min = -Infinity, max = Infinity, step = 0) {
	BeginGroup(labelKey, "div.row.slider_row", target);
	Label(labelKey);
	const rangeActive = SliderInput(target, labelKey, min, max, step);
	const numberActive = NumberInput(target, labelKey, min, max, step);
	EndGroup();
	return rangeActive || numberActive;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [minX]
* @param {number} [maxX]
* @param {number} [minY]
* @param {number} [maxY]
* @param {number} [step]
* @param {number} [paddingX]
* @param {number} [paddingY]
* @param {number} [height]
* @return {boolean}
*/
function Point2DArea(target, labelKey, minX = 0, maxX = 1, minY = 0, maxY = 1, step = 0, paddingX = 0, paddingY = 0, height) {
	const widget = getOrCreateWidget("point2d_area", labelKey, target, "fieldset.point2d_area.ui_item");
	if (!widget.init) {
		widget.$content = widget.$root;
		widget.init = true;
	}
	widget.n1 = minX;
	widget.n2 = maxX;
	widget.n3 = minY;
	widget.n4 = maxY;
	let active = false;
	if (height) {
		if (widget.n5 !== height) {
			widget.n5 = height;
			widget.$root.style.aspectRatio = "";
			widget.$root.style.setProperty("--gui-rows", "" + height);
		}
	} else {
		const aspect = (Math.abs(maxX - minX) || 1) / (Math.abs(maxY - minY) || 1);
		if (widget.n5 !== aspect) {
			widget.n5 = aspect;
			widget.$root.style.removeProperty("--gui-rows");
			widget.$root.style.aspectRatio = `${aspect}`;
		}
	}
	PushParent();
	const data = widget.target[widget.key];
	if (Array.isArray(data)) {
		for (let i = 0; i < data.length; i += 2) if (Point2DInput(data, i, step, paddingX, paddingY)) active = true;
	}
	PopParent();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [step]
* @param {number} [paddingX]
* @param {number} [paddingY]
* @return {boolean}
*/
function Point2DInput(target, labelKey, step = 0, paddingX = 0, paddingY = 0) {
	const parent = parentWidgetStack[parentStackIndex];
	const widget = getOrCreateWidget("point2d_input", labelKey, target, "div.point2d_point");
	if (!widget.init) {
		widget.$root.tabIndex = 0;
		widget.$root.onpointerdown = onPoint2DDown;
		widget.$root.onpointermove = onPoint2DMove;
		widget.$root.onkeydown = onPoint2DKeydown;
		inputWidgetMap.set(widget.$root, widget);
		widget.init = true;
	}
	widget.n1 = parent.n1;
	widget.n2 = parent.n2;
	widget.n3 = parent.n3;
	widget.n4 = parent.n4;
	widget.n5 = step;
	widget.n6 = paddingX;
	widget.n7 = paddingY;
	const idx = widget.key;
	const x = target[idx];
	const y = target[idx + 1];
	const rangeX = widget.n2 - widget.n1 || 1;
	const rangeY = widget.n4 - widget.n3 || 1;
	const left = (x - widget.n1) / rangeX * 100;
	const top = (1 - (y - widget.n3) / rangeY) * 100;
	if (widget.left !== left || widget.top !== top) {
		widget.left = left;
		widget.top = top;
		markDirty(widget);
	}
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [minX]
* @param {number} [maxX]
* @param {number} [minY]
* @param {number} [maxY]
* @param {number} [step]
* @param {number} [paddingX]
* @param {number} [paddingY]
* @param {number} [height]
* @return {boolean}
*/
function Point2D(target, labelKey, minX = 0, maxX = 1, minY = 0, maxY = 1, step = 0, paddingX = 0, paddingY = 0, height) {
	BeginGroup(labelKey, "div.row.point2d_row", target);
	Label(labelKey);
	const active = Point2DArea(target, labelKey, minX, maxX, minY, maxY, step, paddingX, paddingY, height);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number|Ref} rangeStart
* @param {number|Ref} rangeEnd
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @param {undefined|boolean|Ref} [clamped]
* @return {number}
*/
function ScrubberInput(target, labelKey, rangeStart, rangeEnd, min = -Infinity, max = Infinity, step = 0, clamped) {
	const widget = getOrCreateWidget("scrubber_slider", labelKey, target, "fieldset.ui_item.ui_input");
	if (!widget.init) {
		const $progress = document.createElement("div");
		const $clamp = document.createElement("div");
		const $tooltip = document.createElement("div");
		$progress.className = "scrubber_slider_progress";
		$clamp.className = "scrubber_slider_clamp";
		$tooltip.classList.add("scrubber_tooltip", "color_3", "color_bg_4");
		widget.$root.appendChild($progress);
		widget.$root.appendChild($clamp);
		(widget.$root.closest(".gui_root") || widget.$root).appendChild($tooltip);
		widget.$root.onpointerdown = () => {
			const rect = widget.$root.getBoundingClientRect();
			widget.left = rect.left;
			widget.top = rect.top;
			widget.width = rect.width;
			widget.n7 = 1;
			$tooltip.classList.add("is_scrubbing");
		};
		widget.$root.onpointerup = () => {
			widget.n7 = 0;
			$tooltip.classList.remove("is_scrubbing");
		};
		widget.$root.onlostpointercapture = () => {
			widget.n7 = 0;
			$tooltip.classList.remove("is_scrubbing");
		};
		widget.$content = widget.$root;
		widget.$input = $progress;
		widget.value = $tooltip;
		widget.init = true;
	}
	PushParent();
	const hasClamping = clamped !== void 0;
	const rangeStartRef = ensureRef("rangeStart", rangeStart, min);
	const rangeEndRef = ensureRef("rangeEnd", rangeEnd, max);
	const clampedRef = hasClamping ? ensureRef("clamped", clamped, true) : null;
	const isClamped = clampedRef ? clampedRef() : false;
	const startVal = isClamped ? rangeStartRef() : min;
	const endVal = isClamped ? rangeEndRef() : max;
	const mainVal = target[widget.key];
	const range = max - min;
	let active = 0;
	if (SliderInput(target, labelKey, min, max, step)) active = 1;
	if (widget.n7) {
		const pct = range > 0 ? (mainVal - min) / range : 0;
		const thumbOffset = 3 * guiScale;
		widget.n6 = widget.left + thumbOffset + (widget.width - thumbOffset * 2) * pct;
		markDirty(widget);
	}
	if (prevWidget) {
		prevWidget.n4 = startVal;
		prevWidget.n5 = endVal;
		if (widget.n3 !== min || widget.n4 !== max) {
			widget.n3 = min;
			widget.n4 = max;
			const $root = prevWidget.$root;
			if (range <= 0 || !isFinite(range)) $root.style.backgroundImage = "none";
			else {
				const minInterval = range / 60;
				const magnitude = Math.pow(10, Math.floor(Math.log10(minInterval)));
				const normalized = minInterval / magnitude;
				const S = normalized <= 1 ? magnitude : normalized <= 2 ? magnitude * 2 : normalized <= 5 ? magnitude * 5 : magnitude * 10;
				const L = S * 10;
				const lSize = L / range * 100;
				const lOffset = (Math.ceil(min / L) * L - min) / range * 100;
				const sRepeat = S / L * 50;
				$root.style.backgroundImage = `linear-gradient(to right, var(--gui-color-fg-6) calc(1px * var(--gui-scale)), transparent calc(1px * var(--gui-scale))),repeating-linear-gradient(to right, var(--gui-color-bg-3) 0 calc(1px * var(--gui-scale)), transparent calc(1px * var(--gui-scale)) ${sRepeat}%)`;
				$root.style.backgroundSize = `${lSize}% calc(37.5%), ${lSize}% calc(37.5%)`;
				$root.style.backgroundPosition = `${lOffset}% center`;
			}
		}
	}
	if (isClamped) {
		if (SliderInput(rangeStartRef, labelKey, min, max, step)) {
			if (rangeStartRef() > mainVal) pushUpdate(target, widget.key, rangeStartRef());
			active = 2;
		}
		if (prevWidget) {
			if (prevWidget.n4 !== min || prevWidget.n5 !== endVal) {
				prevWidget.n4 = min;
				prevWidget.n5 = endVal;
				/** @type {HTMLInputElement} */ prevWidget.$input.value = snapClampInputValue(prevWidget, rangeStartRef());
			}
		}
		if (SliderInput(rangeEndRef, labelKey, min, max, step)) {
			if (rangeEndRef() < mainVal) pushUpdate(target, widget.key, rangeEndRef());
			active = 3;
		}
		if (prevWidget) {
			if (prevWidget.n4 !== startVal || prevWidget.n5 !== max) {
				prevWidget.n4 = startVal;
				prevWidget.n5 = max;
				/** @type {HTMLInputElement} */ prevWidget.$input.value = snapClampInputValue(prevWidget, rangeEndRef());
			}
		}
		const leftPercent = (rangeStartRef() - min) / range * 100;
		const rightPercent = 100 - (rangeEndRef() - min) / range * 100;
		if (widget.n1 !== leftPercent || widget.n2 !== rightPercent) {
			widget.n1 = leftPercent;
			widget.n2 = rightPercent;
			markDirty(widget);
		}
		if (widget.n5 !== 1) {
			widget.n5 = 1;
			markDirty(widget);
		}
	} else if (widget.n5 !== 0) {
		widget.n5 = 0;
		markDirty(widget);
	}
	PopParent();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number|Ref} rangeStart
* @param {number|Ref} rangeEnd
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @param {undefined|boolean|Ref} [clamped]
* @return {boolean|number}
*/
function Scrubber(target, labelKey, rangeStart, rangeEnd, min = -Infinity, max = Infinity, step = 0, clamped) {
	BeginGroup(labelKey, "div.row.scrubber_slider_row", target);
	Label(labelKey);
	const hasClamping = clamped !== void 0;
	const rangeStartRef = ensureRef("rangeStart", rangeStart, min);
	const rangeEndRef = ensureRef("rangeEnd", rangeEnd, max);
	const clampedRef = hasClamping ? ensureRef("clamped", clamped, true) : void 0;
	const isClamped = clampedRef ? clampedRef() : false;
	if (clampedRef) {
		if (ButtonInput(isClamped ? "<{clamp}>::.width_1" : "<{clamp}>::.width_1")) clampedRef(!isClamped);
	}
	const rangeActive = ScrubberInput(target, labelKey, rangeStartRef, rangeEndRef, min, max, step, clampedRef);
	const numberActive = NumberInput(target, labelKey, isClamped ? rangeStartRef() : min, isClamped ? rangeEndRef() : max, step);
	EndGroup();
	return rangeActive || numberActive;
}
/**
* @param {Target} target
* @param {string|number} value
* @param {LabelKey} labelKey
*/
function Option$1(target, value, labelKey) {
	const widget = getOrCreateWidget("option", value, target, "option");
	if (!widget.init) {
		const $el = widget.$root;
		$el.value = `${value}`;
		widget.init = true;
	}
	if (widget.displayLabel !== labelKey) {
		widget.$root.textContent = `${labelKey}`;
		widget.displayLabel = labelKey;
	}
	updateInputValueIfNeeded(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {Target} list
* @return {boolean}
*/
function SelectInput(target, labelKey, list) {
	const widget = getOrCreateWidget("select_input_wrapper", labelKey, target, "div.ui_item");
	if (!widget.init) {
		const $select = document.createElement("select");
		const $icon = createIcon("arrowUpDown");
		$select.id = widget.$root.id;
		$select.classList.add("select_input", "ui_item", "ui_action");
		$select.oninput = onInput;
		widget.$root.appendChild($select);
		widget.$root.appendChild($icon);
		widget.$root.removeAttribute("id");
		widget.$input = $select;
		widget.$content = $select;
		inputWidgetMap.set($select, widget);
		widget.init = true;
	}
	PushParent();
	if (Array.isArray(list)) for (let i = 0, l = list.length; i < l; i++) Option$1(list, i, list[i]);
	else if (list && typeof list === "object") for (const name in list) Option$1(list, name, list[name]);
	PopParent();
	updateInputValueIfNeeded(widget);
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {Target} list
* @return {boolean}
*/
function Select(target, labelKey, list) {
	BeginGroup(labelKey, "div.row.select_row", target);
	Label(labelKey);
	const active = SelectInput(target, labelKey, list);
	EndGroup();
	return active;
}
/**
* @param {string} label
* @return {boolean}
*/
function ButtonInput(label) {
	const widget = getOrCreateWidget("button_input", label, globalTarget, "button.ui_button.ui_item.ui_input.ui_action");
	if (!widget.init) {
		const $input = widget.$root;
		inputWidgetMap.set($input, widget);
		if (widget.label) parseLabel($input, widget.label);
		$input.onclick = onButtonClick;
		widget.init = true;
	}
	return getAndResetActiveState(widget);
}
/**
* @param {string} label
* @return {boolean}
*/
function Button(label) {
	BeginGroup(label, "div.row.button_row");
	const active = ButtonInput(label);
	EndGroup();
	return active;
}
/**
* @param {string} label
* @param {undefined|boolean|Ref} [toggled]
* @return {boolean}
*/
function ToggleButtonInput(label, toggled) {
	const group = groupStackIndex >= 0 ? groupWidgetStack[groupStackIndex] : null;
	const inGroup = group !== null && group.type === "toggle_group";
	const ref = inGroup ? group.target : ensureRef("toggled", toggled, true);
	const widget = getOrCreateWidget("toggle_button_input", label, globalTarget, "button.ui_button.ui_item.ui_input");
	const id = inGroup ? widget.key : null;
	const isActive = inGroup ? ref() === id : ref();
	if (!widget.init) {
		inputWidgetMap.set(widget.$root, widget);
		if (widget.label) parseLabel(widget.$root, widget.label);
		widget.$root.onclick = onButtonClick;
		widget.init = true;
	}
	const changed = getAndResetActiveState(widget);
	if (changed) {
		if (inGroup) ref(id);
		else ref(!isActive);
	}
	const nowActive = inGroup ? ref() === id : ref();
	if (widget.value !== nowActive) {
		widget.value = nowActive;
		markDirty(widget);
	}
	return changed;
}
/**
* @param {string} label
* @param {undefined|boolean|Ref} [toggled]
* @return {boolean}
*/
function ToggleButton(label, toggled) {
	BeginGroup(label, "div.row.toggle_button_row");
	const active = ToggleButtonInput(label, toggled);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function CheckboxInput(target, labelKey) {
	const widget = getOrCreateWidget("checkbox_input", labelKey, target, "input.ui_item.ui_input");
	if (!widget.init) {
		const $input = widget.$root;
		$input.type = "checkbox";
		inputWidgetMap.set($input, widget);
		$input.onclick = onToggleClick;
		widget.value = target[widget.key];
		$input.checked = widget.value;
		widget.init = true;
	}
	const targetValue = target[widget.key];
	if (widget.value !== targetValue) {
		widget.value = targetValue;
		markDirty(widget);
	}
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function Checkbox(target, labelKey) {
	BeginGroup(labelKey, "div.row.checkbox_row", target);
	Label(labelKey);
	const active = CheckboxInput(target, labelKey);
	EndGroup();
	return active;
}
/**
* @param {string} v
* @return {number}
*/
function hexToFloat(v) {
	return Math.round(parseInt(v, 16) / 255 * 1e3) / 1e3;
}
/**
* @param {string|number} v
* @return {string}
*/
function toHex2(v) {
	return (+v).toString(16).padStart(2, "0");
}
/** @param {Event} e */
function onColorInput(e) {
	const $input = e.currentTarget;
	const widget = inputWidgetMap.get($input);
	if (!widget) return;
	const hex = $input.value;
	const original = widget.target[widget.key];
	const alpha = widget.n4;
	const isArr = Array.isArray(original);
	const isObj = original && typeof original === "object";
	widget.$input.style.setProperty("--color", hex);
	if (isArr || isObj) {
		pushUpdate(original, isArr ? 0 : "r", hexToFloat(hex.slice(1, 3)));
		pushUpdate(original, isArr ? 1 : "g", hexToFloat(hex.slice(3, 5)));
		pushUpdate(original, isArr ? 2 : "b", hexToFloat(hex.slice(5, 7)));
	} else if (typeof original === "number") pushUpdate(widget.target, widget.key, parseInt(hex.slice(1), 16));
	else {
		const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
		pushUpdate(widget.target, widget.key, original[0] === "#" ? alpha >= 0 ? hex + toHex2(Math.round(alpha * 255)) : hex : alpha >= 0 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`);
	}
	widget.active = true;
}
/**
* Show a color picker for RGB values
* Color values other than RGB will be converted to RGB
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function ColorInput(target, labelKey) {
	const widget = getOrCreateWidget("color_input", labelKey, target, "input.ui_item.ui_input");
	if (!widget.init) {
		const $input = widget.$root;
		$input.type = "color";
		$input.oninput = onColorInput;
		inputWidgetMap.set($input, widget);
		widget.n4 = -1;
		widget.init = true;
	}
	const color = widget.target[widget.key];
	const isArr = Array.isArray(color);
	const isObj = !isArr && color && typeof color === "object";
	let changed = false;
	if (isArr || isObj) {
		const r = isArr ? color[0] : color.r;
		const g = isArr ? color[1] : color.g;
		const b = isArr ? color[2] : color.b;
		const a = isArr ? color.length > 3 ? color[3] : -1 : "a" in color ? color.a : -1;
		if (widget.n1 !== r || widget.n2 !== g || widget.n3 !== b || widget.n4 !== a) {
			widget.n1 = r;
			widget.n2 = g;
			widget.n3 = b;
			widget.n4 = a;
			colorCtx.fillStyle = `rgb(${r * 255},${g * 255},${b * 255})`;
			changed = true;
		}
	} else if (widget.value !== color) {
		widget.value = color;
		colorCtx.fillStyle = typeof color === "number" ? "#" + color.toString(16).padStart(6, "0") : color;
		const m = colorCtx.fillStyle.match(/([\d.]+)\)$/);
		widget.n4 = m ? +m[1] : -1;
		changed = true;
	}
	if (changed) {
		let hex = colorCtx.fillStyle;
		if (hex[0] === "r") {
			const m = hex.match(/(\d+),\s*(\d+),\s*(\d+)/);
			hex = m ? "#" + toHex2(m[1]) + toHex2(m[2]) + toHex2(m[3]) : "#000000";
		}
		widget.$input.style.setProperty("--color", hex);
		widget.$input.style.setProperty("--alpha", widget.n4 >= 0 ? `${widget.n4}` : "");
		/** @type {HTMLInputElement} */ widget.$input.value = hex;
	}
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @return {boolean}
*/
function Color$1(target, labelKey) {
	BeginGroup(labelKey, "div.row.color_row", target);
	Label(labelKey);
	const colorActive = ColorInput(target, labelKey);
	const value = target[parentWidgetStack[parentStackIndex].key];
	const inputActive = Array.isArray(value) || value && typeof value === "object" ? VectorInput(target, labelKey, 0, 1, .01) : TextInput(target, labelKey);
	EndGroup();
	return colorActive || inputActive;
}
var svgNS = "http://www.w3.org/2000/svg";
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [minX]
* @param {number} [maxX]
* @param {number} [minY]
* @param {number} [maxY]
* @param {number} [height]
* @param {number} [lineWidth]
* @return {boolean}
*/
function PlotLineCanvas(target, labelKey, minX, maxX, minY, maxY, height, lineWidth = 2) {
	const widget = getOrCreateWidget("plot_line_canvas", labelKey, target, "div.ui_item");
	const $root = widget.$root;
	const data = widget.target[widget.key];
	const dataLength = Array.isArray(data) ? data.length : 0;
	if (dataLength < 4) return false;
	let mx = data[0], MX = data[0], my = data[1], MY = data[1];
	let dataHash = dataLength * 31 + (data[0] * 1e4 | 0) | 0;
	dataHash = dataHash * 31 + (data[1] * 1e4 | 0) | 0;
	for (let i = 2; i < dataLength; i += 2) {
		const x = data[i], y = data[i + 1];
		if (x < mx) mx = x;
		else if (x > MX) MX = x;
		if (y < my) my = y;
		else if (y > MY) MY = y;
		dataHash = dataHash * 31 + (x * 1e4 | 0) | 0;
		dataHash = dataHash * 31 + (y * 1e4 | 0) | 0;
	}
	if (minX !== void 0) mx = minX;
	if (maxX !== void 0) MX = maxX;
	if (minY !== void 0) my = minY;
	if (maxY !== void 0) MY = maxY;
	const rangeX = Math.abs(MX - mx) || 1;
	const rangeY = Math.abs(MY - my) || 1;
	if (!widget.init) {
		widget.init = true;
		widget.n1 = NaN;
		const $svg = document.createElementNS(svgNS, "svg");
		$svg.setAttribute("preserveAspectRatio", "none");
		const $path = document.createElementNS(svgNS, "path");
		$svg.appendChild($path);
		$root.appendChild($svg);
		widget.$input = $path;
		const sw = lineWidth * guiScale;
		widget.n4 = sw;
		$path.setAttribute("stroke-width", `${sw}`);
		requestRender();
	}
	const $path = widget.$input;
	const sw = lineWidth * guiScale;
	if (widget.n4 !== sw) {
		widget.n4 = sw;
		$path.setAttribute("stroke-width", `${sw}`);
	}
	let sizeChanged = false;
	const sizeKey = height ? height : rangeX / rangeY;
	if (widget.n1 !== sizeKey) {
		widget.n1 = sizeKey;
		if (height) {
			const h = height < 1 ? 1 : height;
			$root.style.aspectRatio = "";
			$root.style.setProperty("--gui-rows", "" + h);
		} else {
			$root.style.removeProperty("--gui-rows");
			$root.style.aspectRatio = `${rangeX / rangeY}`;
		}
		sizeChanged = true;
	}
	const $svg = $root.firstChild;
	if (sizeChanged) $svg.setAttribute("viewBox", "0 0 " + rangeX + " " + rangeY);
	if (sizeChanged || widget.n5 !== dataHash) {
		widget.n5 = dataHash;
		let d = "";
		let isNewSegment = true;
		for (let i = 0; i < dataLength; i += 2) {
			const x = data[i];
			if (isNaN(x)) isNewSegment = true;
			else {
				const px = x - mx;
				const py = rangeY - (data[i + 1] - my);
				if (isNewSegment) {
					d += "M" + px + " " + py;
					isNewSegment = false;
				} else d += "L" + px + " " + py;
			}
		}
		widget.value = d;
		markDirty(widget);
	}
	return getAndResetActiveState(widget);
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [minX]
* @param {number} [maxX]
* @param {number} [minY]
* @param {number} [maxY]
* @param {number} [height]
* @param {number} [lineWidth]
* @return {boolean}
*/
function PlotLine(target, labelKey, minX, maxX, minY, maxY, height, lineWidth) {
	BeginGroup(labelKey, "div.row.plot_line_row", target);
	Label(labelKey);
	const active = PlotLineCanvas(target, labelKey, minX, maxX, minY, maxY, height, lineWidth);
	EndGroup();
	return active;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @param {number[]} [storeArray]
* @param {number} [height]
* @param {number} [interval]
* @return {boolean}
*/
function MonitorCanvas(target, labelKey, min = 0, max = 100, step = 0, storeArray, height = 2, interval = 0) {
	const widget = getOrCreateWidget("monitor", labelKey, target, "fieldset");
	PushParent();
	if (!widget.init) {
		/** @type {number[]} */
		const plot = widget.value = storeArray || [];
		if (!plot.length) for (let i = 0; i < 60; i++) {
			plot[i * 2] = i;
			plot[i * 2 + 1] = 0;
		}
		widget.n1 = 0;
		widget.init = true;
	}
	const plot = widget.value;
	const raw = +target[widget.key];
	const val = raw === raw ? raw : 0;
	if (!interval || !widget.n3 || frameTime - widget.n3 >= interval) {
		if (interval) widget.n3 = frameTime;
		for (let i = 1; i < 119; i += 2) plot[i] = plot[i + 2];
		plot[119] = val;
		widget.n1 = val;
	}
	Label(labelKey);
	PlotLineCanvas(widget, "value::[readonly][inert]", 0, 59, min, max, height);
	NumberInput(widget, "n1::.drop_shadow[readonly][inert]", min, max, step);
	if (widget.n1 !== widget.n2) {
		widget.n2 = widget.n1;
		const $input = currFrameWidgets[frameCursor - 1].$input;
		const len = $input.value.length;
		$input.setAttribute("size", `${len < 3 ? 3 : len}`);
	}
	PopParent();
	return true;
}
/**
* @param {Target} target
* @param {LabelKey} labelKey
* @param {number} [min]
* @param {number} [max]
* @param {number} [step]
* @param {number[]} [storeArray]
* @param {number} [height]
* @param {number} [interval]
* @return {boolean}
*/
function Monitor(target, labelKey, min = 0, max = 100, step = 0, storeArray, height = 2, interval = 0) {
	getOrCreateWidget("monitor", labelKey, target, "div.row.monitor_row");
	PushParent();
	MonitorCanvas(target, labelKey, min, max, step, storeArray, height, interval);
	PopParent();
	return true;
}
/**
* Render a shader function preview (vec2→vec4) as a canvas in the panel.
* target[labelKey] should be `{ data: Uint8Array(RGBA), width, height, version }`.
* @param {Record<string,any>} target
* @param {string} labelKey
* @param {number} [previewW]
* @param {number} [previewH]
* @return {boolean}
*/
function FunctionPreview(target, labelKey, previewW = 128, previewH = 128) {
	const widget = getOrCreateWidget("function_preview", labelKey, target, "div.ui_item.function_preview");
	if (!widget.init) {
		widget.init = true;
		widget.n1 = NaN;
		widget._expanded = false;
		widget.$root.style.cursor = "pointer";
		const $canvas = document.createElement("canvas");
		$canvas.width = previewW;
		$canvas.height = previewH;
		$canvas.style.cssText = "image-rendering:pixelated;display:block;width:1lh;height:1lh";
		widget.$root.appendChild($canvas);
		widget.$input = $canvas;
		widget.$root.onclick = () => {
			widget._expanded = !widget._expanded;
			const expanded = widget._expanded;
			$canvas.style.width = "100%";
			$canvas.style.height = expanded ? "auto" : "1lh";
			$canvas.style.aspectRatio = "1/1";
		};
	}
	const $canvas = widget.$input;
	const expanded = widget._expanded;
	$canvas.style.width = "100%";
	$canvas.style.height = expanded ? "auto" : "1lh";
	$canvas.style.aspectRatio = "1/1";
	const src = target[widget.key];
	if (src && src.data && src.data.length > 0 && (widget.n1 !== src.version || isNaN(widget.n1))) {
		widget.n1 = src.version ?? 0;
		const w = src.width || $canvas.width;
		const h = src.height || $canvas.height;
		if ($canvas.width !== w || $canvas.height !== h) {
			$canvas.width = w;
			$canvas.height = h;
		}
		const ctx = $canvas.getContext("2d");
		if (ctx) {
			const imageData = ctx.createImageData(w, h);
			imageData.data.set(src.data.subarray(0, w * h * 4));
			ctx.putImageData(imageData, 0, 0);
		}
	}
	return false;
}
/**
* A small inline toggle button labelled "W" for the debug-panel watchlist.
* Written as a plain button (no `.ui_item` class) so it stays small inside a
* flex row. Toggles the boolean at `target[labelKey]`.
* @param {Record<string,any>} target
* @param {string} labelKey
* @return {boolean}
*/
function WatchToggle(target, labelKey) {
	const widget = getOrCreateWidget("watch_toggle", labelKey, target, "button.ui_button.ui_item.ui_input.width_1.watch_btn");
	if (!widget.init) {
		widget.init = true;
		widget.$root.onclick = (e) => {
			e.stopPropagation();
			target[widget.key] = !target[widget.key];
		};
	}
	const active = !!target[widget.key];
	widget.$root.textContent = active ? "X" : "W";
	widget.$root.title = active ? "Stop watching" : "Watch this value in the panel footer";
	widget.$root.classList.toggle("is_active", active);
	return active;
}
/**
* @param {string} label
* @param {undefined|boolean|Ref} [expanded]
* @param {Widget} [folderWidget]
* @param {boolean} [keepOpen]
* @return {boolean}
*/
function Header(label, expanded, folderWidget, keepOpen) {
	BeginGroup(label, "div.row.header_row");
	let active = true;
	if (expanded === void 0) {
		const headerWidget = getOrCreateWidget("header", label, globalTarget, "h2.ui_item");
		if (!headerWidget.init) {
			if (headerWidget.label) parseLabel(headerWidget.$root, headerWidget.label);
			headerWidget.init = true;
		}
	} else {
		const expandedRef = ensureRef(label, expanded, true);
		ToggleButtonInput(label, expandedRef);
		active = forceAllFoldersOpen || expandedRef();
		AppendParent();
		const iconWidget = getOrCreateWidget("icon", label, globalTarget, "div");
		if (!iconWidget.init) {
			iconWidget.$root.appendChild(createIcon(folderWidget && folderWidget.$root.classList.contains("tree_node") ? "chevronRight" : "expand"));
			iconWidget.$root.appendChild(createIcon("collapse"));
			const dot = createIcon("dot");
			dot.classList.add("folder_dot");
			/** @type {HTMLElement} */ iconWidget.$root.parentElement.prepend(dot);
			iconWidget.init = true;
		}
		if (iconWidget.value !== active) {
			iconWidget.value = active;
			/** @type {HTMLElement} */ iconWidget.$root.children[0].style.display = active ? "none" : "flex";
			/** @type {HTMLElement} */ iconWidget.$root.children[1].style.display = active ? "flex" : "none";
		}
		PopParent();
	}
	if (!keepOpen) EndGroup();
	return active;
}
/**
* @param {DOMRect} rect
* @param {number} cx
* @param {number} cy
* @returns {number} Bitmask: 1=top, 2=right, 4=bottom, 8=left
*/
function getResizeEdges(rect, cx, cy) {
	const zone = 6 * guiScale;
	let m = 0;
	if (cy - rect.top < zone) m |= 1;
	if (rect.right - cx < zone) m |= 2;
	if (rect.bottom - cy < zone) m |= 4;
	if (cx - rect.left < zone) m |= 8;
	return m;
}
/**
* @param {number} edges
* @returns {string}
*/
function edgesToCursor(edges) {
	const v = edges & 5;
	const h = edges & 10;
	if (v && h) return (edges & 1) === (edges & 8) >> 3 ? "nwse" : "nesw";
	if (v) return "ns";
	if (h) return "ew";
	return "";
}
var currentFocusedElementRef = Ref("@focusedElement", "");
/** @type {WeakMap<HTMLElement, string>} */
var anchorNameCache = /* @__PURE__ */ new WeakMap();
/**
* @param {string} [name]
* @return {string}
*/
function AnchorName(name = "") {
	if (!prevWidget) return "";
	const el = prevWidget.$root;
	if (!name) {
		name = anchorNameCache.get(el);
		if (!name) {
			name = "--" + el.id;
			anchorNameCache.set(el, name);
		}
	}
	const prev = anchoredElements.get(name);
	if (prev === el) return name;
	if (prev) /** @type {AnchorStyle} */ prev.style.anchorName = "";
	/** @type {AnchorStyle} */ el.style.anchorName = name;
	anchoredElements.set(name, el);
	return name;
}
/**
* @param {string} name
* @param {string} area
* @param {string} [align]
*/
function AnchorPosition(name, area, align) {
	nextAnchorName = name;
	nextAnchorArea = area;
	nextAnchorAlign = align || "";
}
/**
* @param {string} title
* @param {boolean} [fitContent]
* @param {undefined|boolean|Ref} [visible]
* @param {undefined|number|Ref} [x]
* @param {undefined|number|Ref} [y]
* @param {undefined|number|Ref} [width]
* @param {undefined|number|Ref} [height]
* @return {boolean}
*/
function BeginWindow(title, fitContent = true, visible, x, y, width, height) {
	if (nextAnchorName && parentWidgetStack[parentStackIndex] && parentWidgetStack[parentStackIndex].type !== "body") {
		anchorPrevWidgets.push(prevWidget);
		documentStack[++documentStackIndex] = currentDocument;
		const anchorEl = anchoredElements.get(nextAnchorName);
		const anchorDoc = anchorEl ? anchorEl.ownerDocument : currentDocument;
		const popupWidget = anchorDoc !== document ? popupDocMap.get(anchorDoc) : null;
		const popupTarget = popupWidget && popupWidget.active ? popupWidget : null;
		if (popupTarget) currentDocument = anchorDoc;
		PushParent(popupTarget || parentWidgetStack[0]);
	}
	const currParent = parentWidgetStack[parentStackIndex];
	const isFloating = !currParent || currParent.type === "body" || currParent.type === "gui_popup_window";
	const widget = getOrCreateWidget("gui_panel", title, globalTarget, isFloating ? "div.gui_root.gui_panel.is_floating" : "div.gui_root.gui_panel");
	PushParent();
	if (isFloating && fitContent) {
		let $wrapper = windowContentWrappers.get(widget.$root);
		if (!$wrapper) {
			$wrapper = currentDocument.createElement("div");
			widget.$root.appendChild($wrapper);
			$wrapper.classList.add("gui_scroll_content");
			windowContentWrappers.set(widget.$root, $wrapper);
		}
		widget.$content = $wrapper;
	} else widget.$content = widget.$root;
	const widthRef = ensureRef("width", width, 0);
	const heightRef = ensureRef("height", height, 0);
	const yRef = ensureRef("y", y, 0);
	const xRef = ensureRef("x", x, 0);
	const scrollRef = Ref("scroll", 0);
	const visibleRef = isFloating ? ensureRef("visible", visible, true) : null;
	const needsInit = !widget.init;
	currentWindowWidget = widget;
	currentWindowIsFloating = isFloating;
	currentWindowYRef = yRef;
	currentWindowXRef = xRef;
	currentWindowVisibleRef = visibleRef;
	currentWindowHeightRef = heightRef;
	const anchored = isFloating && !!nextAnchorName;
	if (needsInit && anchored && visible === void 0 && visibleRef && !visibleRef()) visibleRef(true);
	const $rootStyle = widget.$root.style;
	const anchoredEl = anchored ? anchoredElements.get(nextAnchorName) : null;
	const newAnchorParent = anchoredEl ? anchoredEl.closest(".gui_root") : null;
	if (anchored && newAnchorParent && (widget.anchorParent !== newAnchorParent || $rootStyle.positionAnchor !== nextAnchorName || widget.$root.compareDocumentPosition(newAnchorParent) & 5)) {
		widget.anchorParent = newAnchorParent;
		$rootStyle.positionAnchor = nextAnchorName;
		$rootStyle.positionArea = nextAnchorArea;
		widget.$root.style.alignSelf = nextAnchorAlign;
		widget.$root.style.left = "auto";
		widget.$root.style.right = "auto";
		widget.$root.style.top = "auto";
		widget.$root.style.bottom = "auto";
		widget.$root.classList.add("is_anchored");
		if (newAnchorParent === newAnchorParent.ownerDocument.body) newAnchorParent.appendChild(widget.$root);
		else newAnchorParent.after(widget.$root);
	} else if (!anchored && widget.anchorParent) {
		widget.anchorParent = null;
		$rootStyle.positionAnchor = "";
		$rootStyle.positionArea = "";
		widget.$root.style.alignSelf = "";
		widget.$root.classList.remove("is_anchored");
	}
	if (anchored) {
		if (widget.anchorParent) {
			const parentZ = parseInt(widget.anchorParent.style.zIndex) || 0;
			if (widget.zIndex <= parentZ) {
				panelZIndex = Math.max(panelZIndex, parentZ);
				raiseZIndex(widget.$root, widget);
			}
		}
		nextAnchorName = "";
		nextAnchorArea = "";
		nextAnchorAlign = "";
	}
	if (!widget.init) {
		widget.$root.onscroll = () => {
			if (widget.active) scrollRef(widget.$root.scrollTop);
		};
		if (scrollRef()) widget.$root.style.visibility = "hidden";
		if (!panelMinW) {
			const s = getComputedStyle(widget.$root);
			panelMinW = parseFloat(s.minWidth);
			panelMinH = parseFloat(s.minHeight);
		}
		const cl = widget.$root.classList;
		if (cl.contains("top_left") || cl.contains("bottom_left")) widget.n5 = 1;
		if (cl.contains("bottom_left") || cl.contains("bottom_right")) widget.n6 = 1;
		if (isFloating) {
			raiseZIndex(widget.$root, widget);
			let startX = 0, startY = 0, captured = false;
			let resizeMask = 0, initW = 0, initH = 0, initY = 0, initX = 0, maxH = 0, minW = 0, minH = 0;
			/** @type {DOMRect|null} */
			let cachedRect = null;
			const hasWidthClass = widget.$root.className.indexOf("width_") !== -1;
			const hasHeightClass = widget.$root.className.indexOf("height_") !== -1;
			const resizeAllow = (hasWidthClass ? 0 : 10) | (hasHeightClass ? 0 : 5);
			const useLeft = widget.n5;
			const useBottom = widget.n6;
			let anchorMaxW = 0, anchorMaxH = 0;
			function anchorAllowedEdges() {
				if (!widget.anchorParent) return 15;
				const area = widget.$root.style.positionArea;
				let aa = 0;
				if (area.indexOf("right") !== -1) aa |= 2;
				if (area.indexOf("left") !== -1) aa |= 8;
				if (area.indexOf("bottom") !== -1) aa |= 4;
				if (area.indexOf("top") !== -1) aa |= 1;
				if (!(aa & 10)) aa |= 10;
				if (!(aa & 5)) aa |= 5;
				return aa;
			}
			widget.$root.onpointerdown = (e) => {
				if (!widget.active) return;
				const rootEl = findAnchorRoot(widget.$root);
				raiseZIndex(rootEl);
				raiseAnchoredChildren(rootEl);
				if (widget.anchorParent) {
					raiseZIndex(widget.$root, widget);
					raiseAnchoredChildren(widget.$root);
				}
				const $el = widget.$root;
				cachedRect = $el.getBoundingClientRect();
				const m = getResizeEdges(cachedRect, e.clientX, e.clientY) & resizeAllow & anchorAllowedEdges();
				if (!m) return;
				resizeMask = m;
				initW = cachedRect.width;
				initH = cachedRect.height;
				initX = useLeft ? cachedRect.left : winW - cachedRect.right;
				initY = useBottom ? winH - cachedRect.bottom : cachedRect.top;
				maxH = $el.scrollHeight + (cachedRect.height - $el.clientHeight);
				const cs = getComputedStyle($el);
				minW = parseFloat(cs.minWidth) || panelMinW;
				minH = parseFloat(cs.minHeight) || panelMinH;
				if (widget.anchorParent) {
					anchorMaxW = m & 2 ? winW - cachedRect.left : m & 8 ? cachedRect.right : initW;
					anchorMaxH = m & 4 ? winH - cachedRect.top : m & 1 ? cachedRect.bottom : initH;
				}
				if (m & 5) {
					$el.style.height = cachedRect.height + "px";
					$el.style.maxHeight = "none";
				}
				startX = e.clientX;
				startY = e.clientY;
				e.preventDefault();
				$el.setPointerCapture(e.pointerId);
				captured = true;
			};
			widget.$root.onpointermove = (e) => {
				if (!widget.active) return;
				const $el = widget.$root;
				if (captured) {
					widget.n2 = 1;
					const dx = e.clientX - startX;
					const dy = e.clientY - startY;
					let w = initW, h = initH;
					if (resizeMask & 2) w += dx;
					if (resizeMask & 8) w -= dx;
					if (resizeMask & 4) h += dy;
					if (resizeMask & 1) h -= dy;
					if (w < minW) w = minW;
					if (h < minH) h = minH;
					if (fitContent && h > maxH) h = maxH;
					if (widget.anchorParent) {
						if (w > anchorMaxW) w = anchorMaxW;
						if (h > anchorMaxH) h = anchorMaxH;
					} else {
						let x = resizeMask & (useLeft ? 8 : 2) ? initX + initW - w : initX;
						let y = resizeMask & (useBottom ? 4 : 1) ? initY + initH - h : initY;
						if (y < 0) {
							h += y;
							y = 0;
						}
						if (x < 0) {
							w += x;
							x = 0;
						}
						if (y + h > winH) h = winH - y;
						if (x + w > winW) w = winW - x;
						if (h < minH) h = minH;
						if (w < minW) w = minW;
						$el.style[useBottom ? "bottom" : "top"] = Math.round(y) + "px";
						$el.style[useLeft ? "left" : "right"] = Math.round(x) + "px";
					}
					w = Math.round(w);
					h = Math.round(h);
					if (!hasWidthClass) $el.style.width = w + "px";
					if (!hasHeightClass) $el.style.height = h + "px";
				} else {
					if (e.target !== $el) {
						$el.style.removeProperty("cursor");
						return;
					}
					if (!cachedRect) cachedRect = $el.getBoundingClientRect();
					const c = edgesToCursor(getResizeEdges(cachedRect, e.clientX, e.clientY) & resizeAllow & anchorAllowedEdges());
					if (c) $el.style.cursor = c + "-resize";
					else $el.style.removeProperty("cursor");
				}
			};
			widget.$root.onpointerleave = () => {
				widget.$root.style.removeProperty("cursor");
			};
			widget.$root.onlostpointercapture = () => {
				captured = false;
				widget.$root.style.removeProperty("cursor");
				cachedRect = widget.$root.getBoundingClientRect();
				if (!hasWidthClass) widthRef(Math.round(cachedRect.width));
				if (!hasHeightClass) heightRef(Math.round(cachedRect.height));
				if (!widget.anchorParent) {
					yRef(Math.round(parseFloat(widget.$root.style[useBottom ? "bottom" : "top"])));
					xRef(Math.round(parseFloat(widget.$root.style[useLeft ? "left" : "right"])));
				}
				if (fitContent) {
					widget.$root.style.height = "";
					widget.$root.style.maxHeight = cachedRect.height + "px";
				} else widget.$root.style.maxHeight = "none";
				requestRender();
			};
		}
	}
	if (isFloating) {
		widget.n2 = 0;
		if (visibleRef && !visibleRef()) {
			widget.n3 = NaN;
			widget.n4 = NaN;
			widget.$root.style.visibility = "";
			widget.$root.classList.toggle("is_hidden", true);
			if (!anchored && xRef() && (widget.active || widget.width !== widget.width)) {
				widget.$root.style[widget.n6 ? "bottom" : "top"] = yRef() + "px";
				widget.$root.style[widget.n5 ? "left" : "right"] = xRef() + "px";
			}
			widget.active = false;
			if (anchored) {
				const idx = anchoredStack.indexOf(widget);
				if (idx !== -1) anchoredStack.splice(idx, 1);
			}
			const wrapper = windowContentWrappers.get(widget.$root);
			const ro = wrapper && resizeObservers.get(wrapper);
			if (ro) {
				ro.disconnect();
				resizeObservers.delete(wrapper);
			}
		} else {
			if (!anchored && (width !== void 0 || widthRef() || heightRef())) {
				let boundsChanged = false;
				let py = yRef(), px = xRef(), w = widthRef(), h = heightRef();
				if (py + h > winH) {
					h = winH - py;
					boundsChanged = true;
				}
				if (px + w > winW) {
					w = winW - px;
					boundsChanged = true;
				}
				if (h < panelMinH) {
					h = panelMinH;
					boundsChanged = true;
				}
				if (w < panelMinW) {
					w = panelMinW;
					boundsChanged = true;
				}
				if (py + h > winH) {
					py = winH - h;
					boundsChanged = true;
				}
				if (px + w > winW) {
					px = winW - w;
					boundsChanged = true;
				}
				if (py < 0) {
					py = 0;
					boundsChanged = true;
				}
				if (px < 0) {
					px = 0;
					boundsChanged = true;
				}
				if (boundsChanged) {
					yRef(py);
					xRef(px);
					widthRef(w);
					heightRef(h);
				}
			}
			if (!anchored) {
				const w = +widthRef(), h = +heightRef(), x = +xRef(), y = +yRef();
				const useLeft = widget.n5;
				const useBottom = widget.n6;
				if (widget.width !== w || widget.height !== h || (useLeft ? widget.left : widget.right) !== x || (useBottom ? widget.bottom : widget.top) !== y) {
					widget.width = w;
					widget.height = h;
					if (useLeft) widget.left = x;
					else widget.right = x;
					if (useBottom) widget.bottom = y;
					else widget.top = y;
					widget.init = true;
					widget.$root.style.width = "";
					widget.$root.style.height = "";
					widget.$root.style.maxHeight = "";
					widget.$root.style.top = "";
					widget.$root.style.right = "";
					widget.$root.style.bottom = "";
					widget.$root.style.left = "";
					if (widthRef()) {
						widget.$root.style.width = widthRef() + "px";
						if (fitContent) widget.$root.style.maxHeight = heightRef() + "px";
						else if (heightRef()) {
							widget.$root.style.height = heightRef() + "px";
							widget.$root.style.maxHeight = "none";
						}
						widget.$root.style[useBottom ? "bottom" : "top"] = yRef() + "px";
						widget.$root.style[useLeft ? "left" : "right"] = xRef() + "px";
					}
				}
			}
			if (anchored && !widget.init) widget.init = true;
			widget.$root.classList.toggle("is_hidden", false);
			if (anchored && anchoredStack.indexOf(widget) === -1) anchoredStack.push(widget);
			if (anchored && IsKeyPressed("Escape") && anchoredStack[anchoredStack.length - 1] === widget) {
				if (visibleRef) visibleRef(false);
				anchoredStack.pop();
				pressedKeys.delete("Escape");
			}
			widget.active = true;
			const wrapper = windowContentWrappers.get(widget.$root);
			if (fitContent && wrapper && !resizeObservers.has(wrapper)) {
				const ro = new ResizeObserver((entries) => {
					const contentH = entries[0].contentRect.height;
					if (widget.n3 !== widget.n3 || !widget.active || widget.removed || widget.n2) {
						const isFirstObs = widget.n3 !== widget.n3;
						widget.n3 = contentH;
						if (isFirstObs && heightRef() > panelMinH) {
							const $r = widget.$root;
							const scrollH = $r.scrollHeight + ($r.offsetHeight - $r.clientHeight);
							if (scrollH > heightRef()) {
								const h = clampH(yRef(), scrollH);
								heightRef(h);
								$r.style.maxHeight = h + "px";
								widget.n3 = NaN;
							}
						}
						return;
					}
					if (contentH !== widget.n3) {
						if (fitContent) {
							if (!widthRef()) widthRef(Math.round(widget.$root.getBoundingClientRect().width));
							const delta = contentH - widget.n3;
							let h = heightRef();
							h += delta;
							heightRef(clampH(yRef(), h));
							if (widget.anchorParent) {
								if (delta > 0) widget.$root.style.maxHeight = "";
							} else widget.$root.style.maxHeight = heightRef() + "px";
						}
						widget.n3 = contentH;
					}
					requestRender();
				});
				ro.observe(wrapper);
				resizeObservers.set(wrapper, ro);
			}
		}
	} else {
		widget.init = true;
		widget.active = true;
	}
	if (!needsInit && widget.active) {
		if (isNaN(widget.n4)) {
			if (scrollRef()) widget.$root.style.visibility = "hidden";
			else widget.$root.style.visibility = "";
			widget.n4 = 1;
			if (isFloating && !widthRef()) {
				const rect = widget.$root.getBoundingClientRect();
				widthRef(Math.round(rect.width));
				heightRef(Math.ceil(rect.height));
				if (!fitContent) {
					widget.$root.style.height = rect.height + "px";
					widget.$root.style.maxHeight = "none";
				}
			}
		} else if (widget.n4 === 1) {
			widget.$root.scrollTop = scrollRef();
			widget.$root.style.visibility = "";
			const focusEl = currentFocusedElementRef() ? document.getElementById(currentFocusedElementRef()) : null;
			if (focusEl) focusEl.focus({ preventScroll: true });
			widget.n4 = 0;
		}
	}
	return widget.active;
}
function EndWindow() {
	PopParent();
	const parent = parentWidgetStack[parentStackIndex];
	if (parentStackIndex > 0 && anchorPrevWidgets.length > 0 && (parent === parentWidgetStack[0] || parent.type === "gui_popup_window")) {
		currentDocument = documentStackIndex >= 0 ? documentStack[documentStackIndex--] : document;
		parentStackIndex--;
		prevWidget = anchorPrevWidgets.pop() || null;
	}
}
/**
* Begins rendering into a popup window.
* Works like BeginWindow but renders into a separate browser popup.
* The popup persists across main page reloads via a named window.
* @param {string} title - Window title with modifiers (must include a #id)
* @param {Ref} [visible] - Ref controlled by the caller; set to false externally when popup closes
* @param {undefined|number|Ref} [x] - Screen x position; remembered across open/close cycles
* @param {undefined|number|Ref} [y] - Screen y position; remembered across open/close cycles
* @param {undefined|number|Ref} [width]
* @param {undefined|number|Ref} [height]
* @return {boolean}
*/
function BeginPopupWindow(title, visible, x, y, width, height) {
	const widget = getOrCreateWidget("gui_popup_window", title, globalTarget, "div.gui_root");
	PushParent();
	currentWindowWidget = widget;
	currentWindowIsFloating = false;
	const visibleRef = ensureRef("visible", visible, true);
	if (widget.init && !widget.active) {
		visibleRef(false);
		widget.init = false;
		PopParent();
		return false;
	}
	const xRef = ensureRef("x", x, 0);
	const yRef = ensureRef("y", y, 0);
	const widthRef = ensureRef("width", width, 800);
	const heightRef = ensureRef("height", height, 300);
	if (!widget.init) {
		const windowName = "tweaks_" + widget.uid;
		const xVal = xRef(), yVal = yRef();
		let features = "popup,width=" + widthRef() + ",height=" + heightRef();
		if (xVal || yVal) features += ",left=" + xVal + ",top=" + yVal;
		const newWin = window.open("", windowName, features);
		if (!newWin) {
			widget.active = false;
			PopParent();
			return false;
		}
		const $body = newWin.document.body;
		$body.innerHTML = "";
		const $styles = document.getElementById("gui_styles");
		if ($styles) newWin.document.head.appendChild($styles.cloneNode(true));
		$body.classList.add("gui_root", "gui_popup_window");
		widget.$content = $body;
		widget.value = newWin;
		widget.active = true;
		widget.init = true;
		newWin.document.title = widget.label || document.title;
		popupDocMap.set(newWin.document, widget);
		newWin.document.addEventListener("keydown", onKeydown);
		newWin.document.addEventListener("keyup", onKeyup);
		newWin.document.addEventListener("pointerdown", onFocusCapture, true);
	}
	const win = widget.value;
	if (!win.closed) {
		const sx = win.screenX | 0, sy = win.screenY | 0;
		const ow = win.innerWidth | 0, oh = win.innerHeight | 0;
		if (xRef() !== sx) xRef(sx);
		if (yRef() !== sy) yRef(sy);
		if (widthRef() !== ow) widthRef(ow);
		if (heightRef() !== oh) heightRef(oh);
		documentStack[++documentStackIndex] = currentDocument;
		currentDocument = win.document;
	} else {
		PopParent();
		return false;
	}
	return widget.active;
}
function EndPopupWindow() {
	currentDocument = documentStackIndex >= 0 ? documentStack[documentStackIndex--] : document;
	PopParent();
}
/**
* @param {string} title
*/
function WindowBar(title) {
	if (!title) return;
	const isFloating = currentWindowIsFloating;
	const windowWidget = currentWindowWidget;
	const yRef = currentWindowYRef;
	const xRef = currentWindowXRef;
	BeginGroup(title, "div.row.panel_bar.panel_header");
	const titleWidget = getOrCreateWidget("panel_title", title, globalTarget, "h2.panel_title");
	if (!titleWidget.init) {
		if (titleWidget.label) parseLabel(titleWidget.$root, titleWidget.label);
		if (isFloating) {
			const useLeft = windowWidget.n5;
			const useBottom = windowWidget.n6;
			let moveStartX = 0, moveStartY = 0;
			let moveInitW = 0, moveInitH = 0, moveInitY = 0, moveInitX = 0;
			titleWidget.$root.onpointerdown = (e) => {
				if (windowWidget.anchorParent) return;
				const rect = windowWidget.$root.getBoundingClientRect();
				moveInitW = rect.width;
				moveInitH = rect.height;
				moveInitX = useLeft ? rect.left : winW - rect.right;
				moveInitY = useBottom ? winH - rect.bottom : rect.top;
				moveStartX = e.clientX;
				moveStartY = e.clientY;
				e.preventDefault();
				/** @type {HTMLElement} */ e.currentTarget.setPointerCapture(e.pointerId);
			};
			titleWidget.$root.onpointermove = (e) => {
				if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
				let px = useLeft ? moveInitX + e.clientX - moveStartX : moveInitX - e.clientX + moveStartX;
				let py = useBottom ? moveInitY - e.clientY + moveStartY : moveInitY + e.clientY - moveStartY;
				if (py + moveInitH > winH) py = winH - moveInitH;
				if (px + moveInitW > winW) px = winW - moveInitW;
				if (py < 0) py = 0;
				if (px < 0) px = 0;
				px = Math.round(px);
				py = Math.round(py);
				windowWidget.$root.style[useBottom ? "bottom" : "top"] = py + "px";
				windowWidget.$root.style[useLeft ? "left" : "right"] = px + "px";
			};
			titleWidget.$root.onlostpointercapture = () => {
				yRef(Math.round(parseFloat(windowWidget.$root.style[useBottom ? "bottom" : "top"])));
				xRef(Math.round(parseFloat(windowWidget.$root.style[useLeft ? "left" : "right"])));
				requestRender();
			};
		}
		titleWidget.init = true;
	}
	EndGroup(title);
}
/**
* @param {string} title
* @param {boolean} fitContent
* @param {undefined|boolean|Ref} [visible]
* @param {undefined|number|Ref} [x]
* @param {undefined|number|Ref} [y]
* @param {undefined|number|Ref} [width]
* @param {undefined|number|Ref} [height]
* @return {boolean}
*/
function BeginPanel(title = "GUI", fitContent = true, visible, x, y, width, height) {
	const popupRef = Ref("popup", false);
	const guiScaleRef = Ref("@GuiScale", 1);
	const sv = guiScaleRef();
	if (guiScale !== sv) setScale(sv);
	const settingsRef = Ref("@Settings", false);
	if (popupRef()) {
		if (!BeginPopupWindow(title, popupRef, Ref("popupX", screen.availWidth - 332), Ref("popupY", 0), Ref("popupW", 332), Ref("popupH", screen.availHeight))) return false;
	} else BeginWindow(title, fitContent, visible, x, y, width, height);
	const visibleRef = currentWindowVisibleRef;
	const heightRef = currentWindowHeightRef;
	const yRef = currentWindowYRef;
	const isFloating = currentWindowIsFloating;
	const widget = currentWindowWidget;
	if (isFloating) {
		if (IsKeyPressed("Escape") && !anchoredStack.length) visibleRef(!visibleRef());
		if (!widget.active) {
			if (ButtonInput("<{menu}>::.width_1")) visibleRef(true);
			EndWindow();
			return false;
		}
		WindowBar(title);
		const tweakInfo = panelTweakInfoMap.get(widget.uid);
		PushParent();
		BeginGroup("rightPanelButtons", "fieldset.fieldset_input");
		if (tweakInfo) {
			const unsaved = unsavedCount();
			const hasUnsaved = unsaved > 0;
			if (hasUnsaved) Html("span.color_fg_1.color_6.padded_left.font_mono.display_flex", unsaved);
			else Html("span.color_fg_9.padded_left.font_mono.display_flex", "");
			AppendParent();
			Icon(hasUnsaved ? "<{dot}>" : "<{tweaks}>");
			PopParent();
		}
		ToggleButtonInput("<{settings}>::.width_1.color_bg_0[title=Settings]", settingsRef);
		if (ButtonInput("<{floating}>::.width_1.color_bg_0[title=Pop out]")) popupRef(true);
		EndGroup("rightPanelButtons");
		PopParent();
		PushParent();
		BeginGroup("leftPanelButtons", "fieldset.fieldset_input");
		if (ButtonInput("<{close}>::.width_1.color_bg_0[title=Close]")) visibleRef(false);
		if (ButtonInput("<{minus}>::.width_1.color_bg_0[title=Minimize]")) {
			heightRef(panelMinH);
			if (fitContent) {
				widget.$root.style.height = "";
				widget.$root.style.maxHeight = panelMinH + "px";
			} else widget.$root.style.height = panelMinH + "px";
		}
		if (ButtonInput("<{plus}>::.width_1.color_bg_0[title=Expand]")) {
			const $r = widget.$root;
			let h = $r.scrollHeight + ($r.offsetHeight - $r.clientHeight);
			let py = yRef();
			if (py + h > winH) py = winH - h;
			if (py < 0) {
				py = 0;
				h = winH;
			}
			if (h < panelMinH) h = panelMinH;
			yRef(py);
			heightRef(h);
			$r.style[widget.n6 ? "bottom" : "top"] = py + "px";
			if (fitContent) {
				$r.style.height = "";
				$r.style.maxHeight = h + "px";
			} else $r.style.height = h + "px";
		}
		EndGroup("leftPanelButtons");
		PopParent();
	}
	if (widget.active) {
		BeginGroup(title, "div.col.panel_content");
		const contentWidget = parentWidgetStack[parentStackIndex];
		widget.$content = contentWidget.$root;
		if (settingsRef()) {
			BeginGroup("settings", "div.row");
			Label("UI Scale");
			BeginToggleGroup("uiScale::.width_full", guiScaleRef);
			ToggleButtonInput("1::\"100%\"");
			ToggleButtonInput("1.25::\"80%\"");
			ToggleButtonInput("1.5::\"67%\"");
			ToggleButtonInput("2::\"50%\"");
			EndToggleGroup();
			EndGroup("settings");
			VGap("settingsSeparator");
		}
		let tweakInfo = panelTweakInfoMap.get(widget.uid);
		if (!tweakInfo) {
			tweakInfo = {
				groups: [],
				content: null,
				scrollTarget: null,
				footerTarget: null,
				tweakEntries: [],
				lastGroupCount: 0,
				tweaksFolderLabel: "",
				hasFolderOps: false
			};
			panelTweakInfoMap.set(widget.uid, tweakInfo);
		}
		tweakInfo.content = contentWidget;
		tweakInfo.scrollTarget = null;
		tweakInfo.footerTarget = null;
	} else PopParent();
	return widget.active;
}
/**
* @param {LabelKey} [id] Only used to keep track of the closed parent
*/
function EndPanel(id) {
	EndGroup();
	if (currentWindowWidget && currentWindowWidget.type === "gui_popup_window") {
		const contentWidget = prevWidget;
		EndPopupWindow();
		prevWidget = contentWidget;
	} else PopParent();
}
/**
* @param {string} label
* @param {string|Ref} [selected]
* @return {boolean}
*/
function BeginTabs(label, selected = "") {
	const selectedRef = ensureRef(label, selected, "");
	BeginGroup(label, "div.col.tabs", selectedRef);
	const widget = getOrCreateWidget("toggle_group", label, selectedRef, "div.row.tabs_row");
	PushParent();
	PushGroup(widget);
	PopParent();
	return true;
}
/**
* @param {string} [id] Only used to keep track of the closed parent
*/
function EndTabs(id) {
	PopGroup();
	EndGroup();
}
/**
* @param {string} label
* @return {boolean}
*/
function Tab(label) {
	const currentGroup = groupStackIndex >= 0 ? groupWidgetStack[groupStackIndex] : null;
	if (!currentGroup) return false;
	const tabsWidget = parentWidgetStack[parentStackIndex];
	if (!tabsWidget || tabsWidget.elType !== "div.col.tabs") return false;
	const isFirst = currentGroup.n1++ === 0;
	PushParent(currentGroup);
	prevWidget = groupStackIndex >= 0 ? groupItemWidgetStack[groupStackIndex] : null;
	ToggleButtonInput(label);
	const ref = currentGroup.target;
	if (isFirst && ref.value === "") ref(label);
	if (groupStackIndex >= 0) groupItemWidgetStack[groupStackIndex] = prevWidget;
	PopParent();
	return ref.value === label;
}
/**
* @param {string} label
* @param {string|Ref} [selected]
* @return {boolean}
*/
function BeginToggleGroup(label, selected = "") {
	const widget = getOrCreateWidget("toggle_group", label, ensureRef(label, selected, ""), "fieldset.toggle_group");
	PushParent();
	PushGroup(widget);
	return true;
}
/**
* @param {LabelKey} [id]
*/
function EndToggleGroup(id) {
	PopParent();
	PopGroup();
}
/**
* @param {string} label
* @param {undefined|boolean|Ref} [expanded]
* @return {boolean}
*/
function BeginFolder(label, expanded) {
	const widget = getOrCreateWidget("folder", label, globalTarget, "section.col.ui_heading");
	PushParent();
	let active = true;
	if (widget.label) active = Header(label, expanded, widget);
	if (active) BeginGroup("folder_content", "div.col.folder_content");
	else PopParent();
	return active;
}
/**
* @param {LabelKey} [id] Only used to keep track of the closed parent
*/
function EndFolder(id) {
	EndGroup();
	PopParent();
}
/**
* @param {string} label
* @param {boolean|Ref} [expanded]
* @return {boolean}
*/
function BeginFolderHeader(label, expanded) {
	const widget = getOrCreateWidget("folder", label, globalTarget, "section.col.ui_heading");
	PushParent();
	const active = Header(label, expanded, widget, true);
	widget.value = active;
	return active;
}
function EndFolderHeader() {
	EndGroup();
	if (parentWidgetStack[parentStackIndex].value) BeginGroup("folder_content", "div.col.folder_content");
	else PopParent();
}
/** @type {Record<string, import('./state.js').StateProp>} */
var sortNamespace;
/** @param {string} a @param {string} b */
var sortByOrder = (a, b) => (sortNamespace[a].order ?? 0) - (sortNamespace[b].order ?? 0);
/**
* @param {TweakGroup} tweakGroup
* @param {string} folderFilter
* @return {boolean}
*/
function renderTweakGroup(tweakGroup, folderFilter) {
	const { nameSpace, keys } = tweakGroup;
	let changed = false;
	let filterLen = 0;
	if (folderFilter) filterLen = folderFilter.length;
	if (tweakGroup.dirty) {
		sortNamespace = nameSpace;
		keys.sort(sortByOrder);
		tweakGroup.dirty = false;
	}
	/** @type {string|undefined} */
	let prevFolder;
	if (filterLen > 0) PushId(folderFilter);
	for (let i = 0, l = keys.length; i < l; i++) {
		const prop = nameSpace[keys[i]];
		if (!prop || !prop.used) continue;
		const folder = prop.folder;
		if (filterLen > 0) {
			let matched = false;
			if (folder) {
				if (folder.startsWith(folderFilter) && (folder.length === filterLen || folder.charCodeAt(filterLen) === 32)) matched = true;
			}
			if (!matched) {
				const key = keys[i];
				if (key.startsWith(folderFilter) && (key.length === filterLen || key.charCodeAt(filterLen) === 47 || key.charCodeAt(filterLen) === 32)) matched = true;
			}
			if (!matched) continue;
		}
		if (folder !== prevFolder) {
			if (prevFolder !== void 0) EndGroup();
			prevFolder = folder;
			BeginGroup(folder || "_", "div.col");
			if (folder) {
				const headerLabel = filterLen > 0 ? folder.substring(filterLen + 1) : folder;
				if (headerLabel) Header(headerLabel);
			}
		}
		const labelKey = prop.labelKey;
		const constructor = typeRegistry.get(prop.type);
		const currentFrameCursor = frameCursor;
		if (constructor && constructor(prop, labelKey)) changed = true;
		const rowWidget = currFrameWidgets[currentFrameCursor];
		if (rowWidget) {
			rowWidget.$root.dataset.tweakKey = keys[i];
			const isUnsaved = !isPropEq(prop.value, prop.saved) && !prop.isRuntime;
			const isModified = prop.saved !== prop.default;
			const newState = (isUnsaved ? 1 : 0) | (isModified ? 2 : 0);
			if ((rowWidget.tweakState & 3) !== newState) {
				rowWidget.tweakState = newState | rowWidget.tweakState & -4;
				rowWidget.$root.classList.toggle("has_unsaved", isUnsaved);
				rowWidget.$root.classList.toggle("has_modified", isModified);
			}
			const tlMode = prop.timelineControlled;
			rowWidget.$root.classList.toggle("has_timeline", !!tlMode);
			rowWidget.$root.classList.toggle("timeline_relative", tlMode === "relative");
			rowWidget.$root.classList.toggle("lock_tint", !!prop.lockTint);
			if (onLockToggle && !(rowWidget.tweakState & 8)) {
				const labelEl = rowWidget.$root.querySelector(":scope > .label") || rowWidget.$root.querySelector(".label");
				if (labelEl) {
					rowWidget.tweakState |= 8;
					const lockKey = keys[i];
					const lockBtn = document.createElement("span");
					lockBtn.className = "tweak_lock";
					lockBtn.title = "Lock this value so Randomize and Mutate leave it alone";
					lockBtn.appendChild(createIcon("lock"));
					lockBtn.appendChild(createIcon("unlock"));
					lockBtn.onpointerdown = (e) => {
						e.stopPropagation();
						e.preventDefault();
						if (onLockToggle) onLockToggle(lockKey);
						requestRender();
					};
					labelEl.prepend(lockBtn);
				}
			}
			if (newState && !(rowWidget.tweakState & 4)) {
				const labelEl = rowWidget.$root.firstElementChild;
				if (labelEl) {
					rowWidget.tweakState |= 4;
					const btn = document.createElement("span");
					btn.className = "tweak_revert";
					btn.appendChild(createIcon("dot"));
					btn.appendChild(createIcon("revert"));
					btn.appendChild(createIcon("cross"));
					btn.onpointerdown = (e) => {
						e.stopPropagation();
						e.preventDefault();
						if (prop.value !== prop.saved) prop.value = prop.saved;
						else {
							prop.value = prop.default;
							prop.saved = prop.default;
							saveTweaks();
						}
						tweakGroup.changed = true;
						requestRender();
					};
					labelEl.prepend(btn);
				}
			}
		}
	}
	if (prevFolder !== void 0) EndGroup();
	if (filterLen > 0) PopId();
	return changed;
}
/**
* @param {TweakGroup} tweakGroup
* @param {string} [folderFilter]
* @return {boolean}
*/
function Tweaks(tweakGroup, folderFilter) {
	const panel = findParentPanel();
	if (panel) {
		const info = panelTweakInfoMap.get(panel.uid);
		if (info) {
			if (info.groups.indexOf(tweakGroup) === -1) info.groups.push(tweakGroup);
			info.tweakEntries.push(0, tweakGroup, folderFilter || "");
			const changed = tweakGroup.changed;
			tweakGroup.changed = false;
			return changed;
		}
	}
	let changed = tweakGroup.changed;
	tweakGroup.changed = false;
	if (tweaksFolderWidget) {
		if (tweakGroup.hasUnsaved()) tweaksFolderWidget.$root.classList.add("has_unsaved");
		return changed;
	}
	if (renderTweakGroup(tweakGroup, folderFilter || "")) changed = true;
	return changed;
}
/**
* @param {string} label
* @param {boolean|Ref} [expanded]
*/
function TweaksFolder(label, expanded) {
	const panel = findParentPanel();
	if (panel) {
		const info = panelTweakInfoMap.get(panel.uid);
		if (info) {
			info.tweakEntries.push(1, label, expanded);
			info.hasFolderOps = true;
			return;
		}
	}
	if (tweaksFolderWidget) return;
	if (!BeginFolder(label, expanded)) {
		tweaksFolderWidget = prevWidget;
		tweaksFolderWidget.$root.classList.remove("has_unsaved");
	}
}
/**
* @param {import('./tweaks.js').TweakGroup} tweakGroup
* @return {boolean}
*/
function TweaksStatusBar(tweakGroup) {
	const panel = findParentPanel();
	if (panel) {
		const info = panelTweakInfoMap.get(panel.uid);
		if (info) {
			if (info.groups.indexOf(tweakGroup) === -1) info.groups.push(tweakGroup);
			const changed = tweakGroup.changed;
			tweakGroup.changed = false;
			return changed;
		}
	}
	return false;
}
function EndTweaksFolder() {
	const panel = findParentPanel();
	if (panel) {
		const info = panelTweakInfoMap.get(panel.uid);
		if (info) {
			info.tweakEntries.push(2);
			return;
		}
	}
	if (tweaksFolderWidget) {
		tweaksFolderWidget = null;
		return;
	}
	EndFolder();
}
/**
* Marks a flex-growing, scrollable container as the destination for the panel's
* deferred tweak folders. Place it after the tabs so the folders fill (and scroll
* within) the remaining panel height. The container is empty in the constructor;
* renderPanelTweaks injects the folders into it at the end of the frame. Any
* inline widgets rendered between Begin/EndScrollSection also land inside it.
* @param {string} [id]
* @return {boolean}
*/
function BeginScrollSection(id = "scroll_section") {
	BeginGroup(id, "div.col.panel_scroll");
	const panel = findParentPanel();
	if (panel) {
		const info = panelTweakInfoMap.get(panel.uid);
		if (info) info.scrollTarget = parentWidgetStack[parentStackIndex];
	}
	return true;
}
function EndScrollSection() {
	EndGroup();
}
/**
* Reserves the spot where the panel's SAVE/REVERT/RESET bar is injected. Call it
* where you want the actions to appear (e.g. right below the variation row);
* renderPanelTweaks fills this container at the end of the frame. Without it the
* bar falls back to the end of the panel content.
* @param {string} [id]
*/
function PanelActions(id = "panel_actions") {
	BeginGroup(id, "div.col.panel_actions");
	const panel = findParentPanel();
	if (panel) {
		const info = panelTweakInfoMap.get(panel.uid);
		if (info) info.footerTarget = parentWidgetStack[parentStackIndex];
	}
	EndGroup();
}
function revertToSaved() {
	for (const nsKey in syncedTweaks) {
		const ns = syncedTweaks[nsKey];
		for (const k in ns) ns[k].value = ns[k].saved;
	}
}
/** @param {TweakGroup[]} groups */
function markGroupsChanged(groups) {
	for (let g = 0; g < groups.length; g++) groups[g].changed = true;
}
/**
* @param {{ groups: TweakGroup[], content: Widget|null, scrollTarget: Widget|null, footerTarget: Widget|null, tweakEntries: any[], lastGroupCount: number, tweaksFolderLabel: string, hasFolderOps: boolean }} info
* @param {number} uid
*/
function renderPanelTweaks(info, uid) {
	const content = info.content;
	if (!content || !content.used) {
		panelTweakInfoMap.delete(uid);
		return;
	}
	if (!info.groups.length) return;
	const hasUnsaved = unsavedCount() > 0;
	content.$root.classList.toggle("has_unsaved", hasUnsaved);
	const panelWidget = uidWidgetMap.get(uid);
	const injectInto = (target) => {
		parentStackIndex = 2;
		parentWidgetStack[1] = panelWidget;
		parentWidgetStack[2] = target;
		prevWidget = null;
		appendMode = true;
		groupStackIndex = -1;
	};
	injectInto(info.scrollTarget && info.scrollTarget.used ? info.scrollTarget : content);
	if (info.tweakEntries.length > 0) {
		if (info.groups.length !== info.lastGroupCount) {
			info.lastGroupCount = info.groups.length;
			info.tweaksFolderLabel = info.groups.length === 1 ? "Tweaks::\"" + info.groups[0].stateName + "\"" : "Tweaks";
		}
		{
			const useFolder = info.hasFolderOps;
			if (useFolder ? BeginFolder(info.tweaksFolderLabel, void 0) : true) {
				let ei = 0;
				let skipDepth = 0;
				while (ei < info.tweakEntries.length) {
					const op = info.tweakEntries[ei];
					if (op === 0) {
						if (skipDepth === 0) {
							if (renderTweakGroup(info.tweakEntries[ei + 1], info.tweakEntries[ei + 2])) info.tweakEntries[ei + 1].changed = true;
						}
						ei += 3;
					} else if (op === 1) {
						if (skipDepth > 0) skipDepth++;
						else {
							let fUnsaved = false;
							for (let d = 1, si = ei + 3; d > 0 && si < info.tweakEntries.length;) {
								const sop = info.tweakEntries[si];
								if (sop === 0) {
									if (!fUnsaved) {
										const ns = info.tweakEntries[si + 1].nameSpace;
										for (const k in ns) {
											const p = ns[k];
											if (p.used && p.value !== p.saved) {
												fUnsaved = true;
												break;
											}
										}
									}
									si += 3;
								} else if (sop === 1) {
									d++;
									si += 3;
								} else {
									d--;
									si += 1;
								}
							}
							const expanded = BeginFolder(info.tweakEntries[ei + 1], info.tweakEntries[ei + 2]);
							const fw = expanded ? parentWidgetStack[parentStackIndex - 1] : prevWidget;
							if (fw) fw.$root.classList.toggle("has_unsaved", fUnsaved);
							if (!expanded) skipDepth = 1;
						}
						ei += 3;
					} else {
						if (skipDepth > 0) skipDepth--;
						else EndFolder();
						ei += 1;
					}
				}
				if (useFolder) EndFolder();
			}
			if (useFolder)
 /** @type {any} */ prevWidget.$root.classList.toggle("has_unsaved", hasUnsaved);
		}
		info.tweakEntries.length = 0;
		info.hasFolderOps = false;
	}
	injectInto(info.footerTarget && info.footerTarget.used ? info.footerTarget : content);
	BeginGroup("tweaks_status", "div.row.panel_bar.panel_footer");
	if (ButtonInput(hasUnsaved ? "<{dot}>SAVE&nbsp;&nbsp;::.color_6.padded_right[title=Save variation to file (Cmd+S)]" : "SAVE::[title=Save variation to file (Cmd+S)]")) {
		const base = panelActions.baseValues?.();
		for (const nsKey in syncedTweaks) {
			const ns = syncedTweaks[nsKey];
			for (const k in ns) ns[k].saved = base?.has(k) ? base.get(k) : ns[k].value;
		}
		flushState();
		panelActions.save?.();
	}
	if (ButtonInput(hasUnsaved ? "REVERT::.width_3[title=Revert to last saved values]" : "REVERT::[disabled].width_3[title=Revert to last saved values]")) {
		revertToSaved();
		panelActions.revert?.();
		markGroupsChanged(info.groups);
	}
	if (ButtonInput(frameNonDefaultCount > 0 ? "RESET::.width_3[title=Reset to default values]" : "RESET::[disabled].width_3[title=Reset to default values]")) {
		for (const nsKey in syncedTweaks) {
			const ns = syncedTweaks[nsKey];
			for (const k in ns) ns[k].value = ns[k].default;
		}
		markGroupsChanged(info.groups);
	}
	EndGroup("tweaks_status");
}
function beginRender() {
	frameTime = performance.now();
	flushUpdates();
	if (!forceAllFoldersOpen) rafPending = false;
	frameCursor = 0;
	parentStackIndex = 0;
	groupStackIndex = -1;
	prevWidget = null;
	nextAnchorName = "";
	nextAnchorArea = "";
	nextAnchorAlign = "";
	let widget = widgetsList.head;
	while (widget) {
		widget.used = false;
		widget = widget.next;
	}
	for (let i = 0, l = constructors.length; i < l; i++) {
		parentStackIndex = 0;
		prevWidget = null;
		appendMode = false;
		currentGlobalId = 0;
		idStackIndex = -1;
		documentStackIndex = -1;
		constructors[i]();
	}
	if (panelTweakInfoMap.size > 0) {
		const baseVals = panelActions.baseValues?.();
		if (IsKeyDown("Meta") && IsKeyPressed("KeyS", true)) {
			for (const nsKey in syncedTweaks) {
				const ns = syncedTweaks[nsKey];
				for (const k in ns) ns[k].saved = baseVals?.has(k) ? baseVals.get(k) : ns[k].value;
			}
			flushState();
			panelActions.save?.();
		}
		frameUnsavedCount = 0;
		frameNonDefaultCount = 0;
		for (const nsKey in syncedTweaks) {
			const ns = syncedTweaks[nsKey];
			for (const k in ns) {
				const prop = ns[k];
				if (prop.used) {
					const authored = baseVals?.has(k) ? baseVals.get(k) : prop.value;
					if (!isPropEq(authored, prop.saved) && !prop.isRuntime) frameUnsavedCount++;
					if (!prop.isRuntime && authored !== prop.default) frameNonDefaultCount++;
				}
			}
		}
		panelTweakInfoMap.forEach(renderPanelTweaks);
	}
}
function endRender() {
	flushWidgetsValues();
	let widget = widgetsList.head;
	while (widget) {
		const next = widget.next;
		if (!widget.used) {
			widget.removed = true;
			uidWidgetMap.delete(widget.uid);
			widget.$root.remove();
			removeFromList(widget);
			const idx = anchoredStack.indexOf(widget);
			if (idx !== -1) anchoredStack.splice(idx, 1);
			if (widget.type === "lazy_item") {
				/** @type {IntersectionObserver} */ widget.value.unobserve(widget.$root);
				lazyWidgets.delete(widget.$root);
			}
			if (widget.type === "gui_popup_window" && widget.value) {
				const win = widget.value;
				if (!win.closed) {
					popupDocMap.delete(win.document);
					win.close();
				}
			}
		} else if (widget.type === "gui_popup_window" && widget.value) {
			const win = widget.value;
			if (win.closed) {
				popupDocMap.delete(win.document);
				widget.value = null;
				widget.$content = widget.$root;
				widget.active = false;
			}
		}
		widget = next;
	}
	const swap = prevFrameWidgets;
	prevFrameWidgets = currFrameWidgets;
	currFrameWidgets = swap;
	pressedKeys.clear();
}
function renderLoop() {
	if (forceAllFoldersOpen) {
		beginRender();
		endRender();
		forceAllFoldersOpen = false;
	}
	beginRender();
	endRender();
}
function renderInterval() {
	if (!rafPending) renderLoop();
}
setInterval(renderInterval, 1e3 / FPS);
/** @param {() => void} constructor */
function render$1(constructor) {
	constructors.push(constructor);
	requestRender();
}
function onWindowResize() {
	/** @type {number} */
	winW = window.innerWidth;
	/** @type {number} */
	winH = window.innerHeight;
	requestRender();
}
/** @param {BeforeUnloadEvent} e */
function onBeforeUnload(e) {
	for (const nsKey in syncedTweaks) {
		const ns = syncedTweaks[nsKey];
		for (const k in ns) {
			const prop = ns[k];
			if (prop.used && !isPropEq(prop.value, prop.saved) && !prop.isRuntime) {
				e.preventDefault();
				return;
			}
		}
	}
}
var unloadHandlerBound = false;
function bindUnloadHandler() {
	if (unloadHandlerBound) return;
	window.addEventListener("beforeunload", onBeforeUnload);
	unloadHandlerBound = true;
}
/** @param {Event} e */
function onFocusCapture(e) {
	if (!e.metaKey && !e.ctrlKey) heldKeys.delete("Meta");
	const el = e.target.closest("[id^=\"gui_\"]");
	if (el) currentFocusedElementRef(el.id);
}
/** @param {KeyboardEvent} e */
function onKeydown(e) {
	if ((e.metaKey || e.ctrlKey) && e.code === "KeyR" && e.view !== window) {
		e.preventDefault();
		window.location.reload();
		return;
	}
	if ((e.metaKey || e.ctrlKey) && preventDefaultKeys.has(e.code)) e.preventDefault();
	if (e.metaKey || e.ctrlKey) {
		pressedKeys.add("Meta");
		heldKeys.add("Meta");
	}
	pressedKeys.add(e.code);
	heldKeys.add(e.code);
	requestRender();
}
/** @param {KeyboardEvent} e */
function onKeyup(e) {
	heldKeys.delete(e.code);
	if (!e.metaKey && !e.ctrlKey) heldKeys.delete("Meta");
	requestRender();
}
function onWindowBlur() {
	heldKeys.clear();
}
/** @param {string} code @param {boolean} [preventDefault] */
function IsKeyPressed(code, preventDefault) {
	if (preventDefault) preventDefaultKeys.add(code);
	return pressedKeys.has(code);
}
/** @param {string} code */
function IsKeyDown(code) {
	return heldKeys.has(code);
}
/** @return {boolean} True when a GUI widget is capturing keyboard input (e.g., text field focused) */
function WantCaptureKeyboard() {
	const el = document.activeElement;
	if (!el) return false;
	if (el.tagName === "TEXTAREA" || el.tagName === "SELECT") return !!el.closest("[id^=\"gui_\"]");
	if (el.tagName === "INPUT") {
		const t = el.type;
		return (t === "text" || t === "number" || t === "range") && !!el.closest("[id^=\"gui_\"]");
	}
	return false;
}
window.addEventListener("resize", onWindowResize);
window.addEventListener("blur", onWindowBlur);
document.addEventListener("pointerdown", onFocusCapture, true);
document.addEventListener("focusin", onFocusCapture);
document.addEventListener("keydown", onKeydown);
document.addEventListener("keyup", onKeyup);
var GUI = {
	Ref,
	SetParent,
	PushParent,
	AppendParent,
	PopParent,
	PushId,
	PopId,
	SetPosition,
	SetPositionPercent,
	SetDimension,
	SetDimensionPercent,
	AnchorName,
	AnchorPosition,
	BeginWindow,
	EndWindow,
	BeginPopupWindow,
	EndPopupWindow,
	WindowBar,
	BeginPanel,
	EndPanel,
	BeginGroup,
	EndGroup,
	BeginLazyItem,
	EndLazyItem,
	BeginFolder,
	EndFolder,
	BeginFolderHeader,
	EndFolderHeader,
	BeginTabs,
	EndTabs,
	BeginToggleGroup,
	EndToggleGroup,
	VSpace,
	HSpace,
	VGap,
	HGap,
	Tab,
	Header,
	Label,
	Icon,
	Html,
	TextInput,
	Text,
	DisplayTextInput,
	DisplayText,
	NumberInput,
	Number: Number$1,
	MeasureInput,
	Measure,
	VectorInput,
	Vector,
	SliderInput,
	Slider,
	Point2DArea,
	Point2DInput,
	Point2D,
	ScrubberInput,
	Scrubber,
	SelectInput,
	Select,
	PlotLineCanvas,
	PlotLine,
	MonitorCanvas,
	Monitor,
	FunctionPreview,
	Function: FunctionPreview,
	WatchToggle,
	ButtonInput,
	Button,
	ToggleButtonInput,
	ToggleButton,
	CheckboxInput,
	Checkbox,
	ColorInput,
	Color: Color$1,
	Tweaks,
	TweaksStatusBar,
	TweaksFolder,
	EndTweaksFolder,
	BeginScrollSection,
	EndScrollSection,
	PanelActions,
	setPanelActions,
	bindUnloadHandler,
	IsKeyDown,
	IsKeyPressed,
	WantCaptureKeyboard,
	widgetsMap,
	colors,
	render: render$1,
	beginRender,
	endRender,
	requestRender,
	setOnUserEdit: (fn) => {
		onUserEdit = fn;
	},
	setOnLockToggle: (fn) => {
		onLockToggle = fn;
	}
};
/**
* @param {StateProp} prop
* @param {boolean} [symmetric]
* @param {number} [minOverride]
* @param {number} [maxOverride]
* @param {number} [stepOverride]
*/
function inferNumericBounds(prop, symmetric, minOverride, maxOverride, stepOverride) {
	const v = Math.abs(prop.default) || 1;
	let max, step;
	if (v <= 1) {
		max = 1;
		step = .01;
	} else if (v <= 10) {
		max = v * 3;
		step = .1;
	} else if (v <= 100) {
		max = v * 3;
		step = 1;
	} else {
		max = v * 3;
		step = 10;
	}
	const neg = prop.default < 0;
	prop.n1 = minOverride != null ? minOverride : symmetric || neg ? -max : 0;
	prop.n2 = maxOverride != null ? maxOverride : neg && !symmetric ? 0 : max;
	prop.n3 = stepOverride != null ? stepOverride : step;
}
registerTypeGUI("Float", (prop, labelKey) => {
	if (prop.n1 === void 0 || isNaN(prop.n1)) inferNumericBounds(prop);
	return GUI.Number(prop, labelKey, prop.n1, prop.n2, prop.n3);
});
registerTypeGUI("Int", (prop, labelKey) => {
	if (prop.n1 === void 0 || isNaN(prop.n1)) {
		inferNumericBounds(prop);
		if (prop.n2 < 1) prop.n2 = 1;
	}
	return GUI.Number(prop, labelKey, prop.n1, prop.n2, 1);
});
registerTypeGUI("Num", (prop, labelKey) => {
	if (!prop.s1 && typeof prop.value !== "number") {
		const unitSrc = typeof prop.value === "string" ? prop.value : typeof prop.default === "string" ? prop.default : "";
		prop.s1 = unitSrc ? unitSrc.slice(`${parseFloat(unitSrc)}`.length) : "";
		if (prop.n1 === void 0 || isNaN(prop.n1)) {
			const origDefault = prop.default;
			prop.default = parseFloat(origDefault) || 0;
			inferNumericBounds(prop);
			prop.default = origDefault;
		}
	}
	if (typeof prop.value === "number" && prop.s1) prop.value = prop.value + prop.s1;
	const active = GUI.Measure(prop, labelKey, prop.n1, prop.n2, prop.n3);
	if (active && typeof prop.value === "string") prop.s1 = prop.value.slice(`${parseFloat(prop.value)}`.length);
	return active;
});
registerTypeGUI("Str", (prop, labelKey) => GUI.Text(prop, labelKey));
registerTypeGUI("Bool", (prop, labelKey) => GUI.Checkbox(prop, labelKey));
registerTypeGUI("Color", (prop, labelKey) => GUI.Color(prop, labelKey));
registerTypeGUI("Select", (prop, labelKey) => {
	const list = prop.list;
	const isArr = Array.isArray(list);
	if (isArr) {
		const idx = list.indexOf(prop.value);
		if (idx !== -1) prop.value = idx;
	}
	const changed = GUI.Select(prop, labelKey, list);
	if (isArr) {
		const i = +prop.value;
		if (i >= 0 && i < list.length) prop.value = list[i];
	}
	return changed;
});
//#endregion
//#region src/shaderlibrary/publicLinkControls.ts
function createPublicLinkControls(state, publicLinkActions, confirmAction, { kiosk = false, createLabel = "MAKE PUBLIC LINK" } = {}) {
	const controls = document.createElement("div");
	const renderPublicLink = () => {
		controls.replaceChildren();
		if (!state.publicLink) {
			const makePublic = document.createElement("button");
			makePublic.type = "button";
			makePublic.className = "code-sketch-save";
			makePublic.textContent = createLabel;
			makePublic.addEventListener("click", async () => {
				if (!await confirmAction("Make public link", "Anyone with the link can view. This will be visible to the internet. Continue?", "Make public link")) return;
				makePublic.disabled = true;
				makePublic.textContent = "CREATING…";
				try {
					state.publicLink = await publicLinkActions.create();
					renderPublicLink();
				} catch (cause) {
					makePublic.disabled = false;
					makePublic.textContent = cause instanceof Error ? cause.message : "CREATE FAILED";
				}
			});
			controls.appendChild(makePublic);
			return;
		}
		const publicUrl = new URL(state.publicLink, window.location.origin);
		if (kiosk) publicUrl.searchParams.set("kiosk", "");
		const link = publicUrl.toString();
		const copy = document.createElement("button");
		copy.type = "button";
		copy.className = "code-sketch-save";
		copy.textContent = "COPY PUBLIC LINK";
		copy.addEventListener("click", async () => {
			try {
				await navigator.clipboard.writeText(link);
				copy.textContent = "LINK COPIED";
			} catch {
				copy.textContent = "COPY FAILED";
			}
			window.setTimeout(() => {
				copy.textContent = "COPY PUBLIC LINK";
			}, 1800);
		});
		const revoke = document.createElement("button");
		revoke.type = "button";
		revoke.className = "code-sketch-save";
		revoke.textContent = "REMOVE PUBLIC LINK";
		revoke.addEventListener("click", async () => {
			if (!await confirmAction("Remove public link", "Remove this public link? Anyone using it will lose access.", "Remove public link")) return;
			revoke.disabled = true;
			try {
				await publicLinkActions.revoke();
				state.publicLink = null;
				renderPublicLink();
			} catch (cause) {
				revoke.disabled = false;
				revoke.textContent = cause instanceof Error ? cause.message : "REMOVE FAILED";
			}
		});
		controls.append(copy, revoke);
	};
	renderPublicLink();
	return controls;
}
//#endregion
//#region src/shaderlibrary/sketchSettings.ts
function normalizeSketchPlayback(value = {}) {
	const number = (value, fallback, min) => typeof value === "number" && Number.isFinite(value) ? Math.max(min, value) : fallback;
	return {
		duration: number(value.duration, 120, .01),
		fadeInOut: value.fadeInOut === true,
		fadeInDuration: number(value.fadeInDuration, 3, 0),
		fadeOutDuration: number(value.fadeOutDuration, 5, 0)
	};
}
function sketchPlaybackFade(time, settings) {
	if (!settings.fadeInOut) return 1;
	const fadeIn = settings.fadeInDuration > 0 ? time / settings.fadeInDuration : 1;
	const fadeOut = settings.fadeOutDuration > 0 ? (settings.duration - time) / settings.fadeOutDuration : 1;
	return Math.max(0, Math.min(1, fadeIn, fadeOut));
}
function createSketchMetadataSettings(metadata, changes, onChange, onFork, publicLinkActions, confirmAction = async (_title, message, _confirmLabel) => window.confirm(message)) {
	const root = document.createElement("div");
	root.className = "sketch-metadata-settings";
	const editable = metadata.editable && !metadata.historical;
	const canEditVisitorPermissions = !metadata.isVisitor || metadata.manageable && metadata.visibility === "private";
	let sectionControl = null;
	const row = (labelText, control) => {
		const label = document.createElement(control.matches("input, textarea, select") ? "label" : "div");
		label.className = "code-sketch-row";
		const caption = document.createElement("span");
		caption.className = "code-sketch-label";
		caption.textContent = labelText;
		label.append(caption, control);
		root.appendChild(label);
	};
	const heading = (text) => {
		const element = document.createElement("h3");
		element.textContent = text;
		root.appendChild(element);
	};
	const text = (label, key, multiline = false) => {
		const control = multiline ? document.createElement("textarea") : document.createElement("input");
		control.className = "code-sketch-input";
		control.value = String(changes[key] ?? metadata[key]);
		control.disabled = !editable;
		control.addEventListener("input", () => {
			changes[key] = control.value;
			onChange();
		});
		row(label, control);
	};
	const select = (label, value, options, change) => {
		const control = document.createElement("select");
		control.className = "code-sketch-input";
		control.disabled = !editable;
		for (const [optionValue, optionLabel] of options) {
			const option = document.createElement("option");
			option.value = optionValue;
			option.textContent = optionLabel;
			option.selected = optionValue === value;
			control.appendChild(option);
		}
		control.addEventListener("change", () => {
			change(control.value);
			onChange();
		});
		row(label, control);
		return control;
	};
	if (!editable) {
		const notice = document.createElement("div");
		notice.className = "code-sketch-readonly-notice";
		notice.append(metadata.kind === "demo" ? "This demo is read only. " : "This shader is read only, fork it to make your own copy. ");
		if (onFork) {
			const fork = document.createElement("a");
			fork.href = "#fork";
			fork.textContent = metadata.kind === "demo" ? "Use Save As to make your own version" : "Fork this shader";
			fork.addEventListener("click", (event) => {
				event.preventDefault();
				onFork();
			});
			notice.appendChild(fork);
		}
		root.appendChild(notice);
	}
	if (metadata.kind === "demo") heading("Info");
	text("name", "title");
	text("note", "note", true);
	heading("Permissions");
	if (metadata.purpose === "party") {
		const visibility = document.createElement("span");
		visibility.textContent = "Logged-in students with the link";
		row("visible to", visibility);
		const editableBy = document.createElement("span");
		editableBy.textContent = "Anyone";
		row("editable by", editableBy);
	} else {
		const visibilityValue = String(changes.visibility ?? metadata.visibility);
		const myList = metadata.kind === "demo" ? "My Demos" : "My Shaders";
		const visibilityOptions = [["private", `Only in '${myList}'`]];
		const teacherList = metadata.kind === "demo" ? "Teacher's Demos" : "Teacher's Shaders";
		if (!metadata.isVisitor) {
			visibilityOptions.push(["class", "Class Showcase"]);
			if (metadata.isAdmin) visibilityOptions.push(["professor", teacherList]);
		}
		const visibilityNote = document.createElement("small");
		const syncVisibilityNote = (value) => {
			visibilityNote.textContent = value === "private" ? `Shown only in ${myList}. Logged-in users with the link can view it.` : value === "class" ? "Shown in Class Showcase." : `Shown in ${teacherList}.`;
		};
		const visibility = select("show in", visibilityValue, visibilityOptions, (value) => {
			changes.visibility = value;
			const activeSection = changes.sectionId === void 0 ? metadata.sectionId : changes.sectionId;
			if (metadata.kind !== "demo" && value === "class" && !activeSection && metadata.sections[0]) changes.sectionId = metadata.sections[0].id;
			if (sectionControl) sectionControl.value = (changes.sectionId === void 0 ? metadata.sectionId : changes.sectionId) ?? "";
			syncVisibilityNote(value);
		});
		visibility.disabled ||= metadata.canSetPermissions === false;
		syncVisibilityNote(visibilityValue);
		row("", visibilityNote);
		if (metadata.isVisitor && visibilityValue !== "private") {
			const current = new Option(visibilityValue === "class" ? "Class Showcase" : teacherList, visibilityValue);
			current.hidden = true;
			current.disabled = true;
			visibility.appendChild(current);
			current.selected = true;
		}
		if (metadata.kind !== "demo" && metadata.canSetEditableBy && canEditVisitorPermissions && (!metadata.isVisitor || metadata.editableBy === "everyone")) {
			const editableByWarning = document.createElement("small");
			const editableBy = select("editable by", String(changes.editableBy ?? metadata.editableBy), [["only_me", "Only me"], ["everyone", "Anyone"]], (value) => {
				changes.editableBy = value;
				editableByWarning.hidden = value !== "everyone";
			});
			if (metadata.isVisitor) {
				const current = editableBy.options[1];
				current.hidden = true;
				current.disabled = true;
			}
			editableByWarning.textContent = "Anyone who can open this shader can edit it.";
			editableByWarning.hidden = editableBy.value !== "everyone";
			row("", editableByWarning);
		}
	}
	if (metadata.manageable && metadata.id && publicLinkActions) {
		heading("Share");
		const classLinkSection = document.createElement("div");
		classLinkSection.className = "code-sketch-public-link";
		const classLink = new URL(sharePath(metadata.kind ?? "sketch", metadata.shortId ?? metadata.id), window.location.origin).toString();
		const copyClassLink = document.createElement("button");
		copyClassLink.type = "button";
		copyClassLink.className = "code-sketch-save";
		copyClassLink.textContent = "COPY LINK FOR OTHER STUDENTS";
		copyClassLink.addEventListener("click", async () => {
			try {
				await navigator.clipboard.writeText(classLink);
				copyClassLink.textContent = "LINK COPIED";
			} catch {
				copyClassLink.textContent = "COPY FAILED";
			}
			window.setTimeout(() => {
				copyClassLink.textContent = "COPY LINK FOR OTHER STUDENTS";
			}, 1800);
		});
		const classLinkNote = document.createElement("small");
		classLinkNote.textContent = `Other logged-in students can use this link to see the ${metadata.kind === "demo" ? "demo" : "shader"}.`;
		const classLinkControls = document.createElement("div");
		classLinkControls.appendChild(copyClassLink);
		classLinkSection.append(classLinkControls, classLinkNote);
		row("class link", classLinkSection);
		const publicLinkSection = document.createElement("div");
		publicLinkSection.className = "code-sketch-public-link";
		const controls = createPublicLinkControls(metadata, publicLinkActions, confirmAction, { kiosk: metadata.kind === "demo" });
		const warning = document.createElement("small");
		const internetWarning = document.createElement("strong");
		internetWarning.textContent = "! A public link can be used by anyone online outside the class. !";
		warning.append("A public link is to share with friends without a class account.", document.createElement("br"), internetWarning);
		publicLinkSection.append(controls, warning);
		row("public link", publicLinkSection);
	}
	heading("Organization");
	select("category", String(changes.category ?? metadata.category), [["", ""], ...metadata.categories.map((category) => [category.id, category.name])], (value) => {
		changes.category = value;
	});
	if (metadata.isAdmin) {
		sectionControl = select("section", String((changes.sectionId === void 0 ? metadata.sectionId : changes.sectionId) ?? ""), [["", "All sections"], ...metadata.sections.map((item) => [item.id, item.name])], (value) => {
			changes.sectionId = value || null;
		});
		select("class", String(changes.className ?? metadata.className), [["", "No class"], ...metadata.classes.map((value) => [value, value])], (value) => {
			changes.className = value;
		});
	}
	if (!editable) {
		const permissions = [...root.querySelectorAll("h3")].find((heading) => heading.textContent === "Permissions");
		if (permissions) {
			let next = permissions.nextElementSibling;
			permissions.remove();
			while (next && !(next instanceof HTMLHeadingElement)) {
				const current = next;
				next = next.nextElementSibling;
				current.remove();
			}
		}
	}
	if (metadata.kind === "demo") {
		const headings = [...root.querySelectorAll("h3")];
		const permissions = headings.find((heading) => heading.textContent === "Permissions");
		const share = headings.find((heading) => heading.textContent === "Share");
		const organization = headings.find((heading) => heading.textContent === "Organization");
		if (permissions && share && organization) {
			const section = document.createDocumentFragment();
			let current = permissions;
			while (current && current !== share) {
				const next = current.nextElementSibling;
				section.append(current);
				current = next;
			}
			root.insertBefore(section, organization);
		}
	}
	return root;
}
//#endregion
//#region src/shaderlibrary/shaderDeclarations.ts
var sourceTokens = /\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\r\n]*|"(?:\\[^\r\n]|[^"\\\r\n])*"?/g;
function scanShaderComments(source) {
	const lineComments = /* @__PURE__ */ new Map();
	return {
		code: source.replace(sourceTokens, (token, offset) => {
			if (token.startsWith("\"")) return token;
			if (token.startsWith("//")) lineComments.set(offset, token);
			return token.replace(/[^\r\n]/g, " ");
		}),
		lineComments
	};
}
function scanUniformDeclarations(source, { code, lineComments } = scanShaderComments(source)) {
	const declarations = /\b(uniform\s+(?:(?:lowp|mediump|highp)\s+)?([A-Za-z_]\w*)\s+)([A-Za-z_]\w*)(\s*\[[^\]\r\n]*\])?\s*;/g;
	const masked = code.replace(/"(?:\\[^\r\n]|[^"\\\r\n])*"?/g, (token) => " ".repeat(token.length)).replace(/^[\t ]*#(?:[^\r\n\\]|\\[^\r\n]|\\\r?\n)*/gm, (token) => token.replace(/[^\r\n]/g, " "));
	return Array.from(masked.matchAll(declarations), (match) => {
		const [declaration, prefix, type, name, array] = match;
		const start = match.index;
		const end = start + declaration.length;
		const nameEnd = start + prefix.length + name.length;
		const lineEnd = source.indexOf("\n", end);
		const endOfLine = lineEnd === -1 ? source.length : lineEnd;
		const commentStart = end + (source.slice(end, endOfLine).match(/^[\t ]*/)?.[0].length ?? 0);
		return {
			name,
			type,
			start,
			end,
			nameEnd,
			endOfLine,
			commentStart,
			comment: lineComments.get(commentStart),
			array: array !== void 0
		};
	});
}
function removeUniformDeclarations(source, declarations) {
	const ranges = declarations.map(({ start, end, endOfLine, comment }) => {
		const lineStart = start === 0 ? 0 : source.lastIndexOf("\n", start - 1) + 1;
		const removeEnd = comment ? endOfLine : end;
		return !source.slice(lineStart, start).trim() && !source.slice(removeEnd, endOfLine).trim() ? [lineStart, endOfLine + 1] : [start, removeEnd];
	});
	for (const [start, end] of ranges.reverse()) source = source.slice(0, start) + source.slice(end);
	return source;
}
//#endregion
//#region src/shaderlibrary/utils/colorPicker.ts
var CHANNELS = [
	"r",
	"g",
	"b",
	"a"
];
/** A colour control descriptor. `rgba` is padded to a vec4 (alpha defaults 1). */
function Color(rgba) {
	return {
		type: "Color",
		defaultValue: [
			rgba[0] ?? 0,
			rgba[1] ?? 0,
			rgba[2] ?? 0,
			rgba[3] ?? 1
		]
	};
}
var clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
/**
* Notified whenever a colour control changes a prop, with the prop itself.
*
* tweaks' own `onUserEdit` hook never sees a usable target for a colour: the
* channel inputs are bound to this module's private `holder` object, and the
* floating picker writes straight to `prop.value` without going through a
* widget at all. Both are invisible to a host that identifies uniforms by
* their namespace prop — which is how "this uniform was just edited by hand"
* is decided, and therefore why colours could not be keyframed.
*/
var onColorEdit = null;
/** Install the hook above. Called by the panel, which owns the prop→key map. */
function setOnColorEdit(fn) {
	onColorEdit = fn;
}
function toRGBA(v) {
	return Array.isArray(v) ? [
		v[0] ?? 0,
		v[1] ?? 0,
		v[2] ?? 0,
		v[3] ?? 1
	] : [
		0,
		0,
		0,
		1
	];
}
function rgbToHsv(r, g, b) {
	const mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
	let h = 0;
	if (d) {
		if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
		else if (mx === g) h = ((b - r) / d + 2) / 6;
		else h = ((r - g) / d + 4) / 6;
	}
	return [
		h * 360,
		mx ? d / mx : 0,
		mx
	];
}
function hsvToRgb(h, s, v) {
	h = (h % 360 + 360) % 360 / 60;
	const c = v * s, x = c * (1 - Math.abs(h % 2 - 1)), m = v - c;
	const t = h < 1 ? [
		c,
		x,
		0
	] : h < 2 ? [
		x,
		c,
		0
	] : h < 3 ? [
		0,
		c,
		x
	] : h < 4 ? [
		0,
		x,
		c
	] : h < 5 ? [
		x,
		0,
		c
	] : [
		c,
		0,
		x
	];
	return [
		t[0] + m,
		t[1] + m,
		t[2] + m
	];
}
var css = (r, g, b) => `rgb(${r * 255 | 0},${g * 255 | 0},${b * 255 | 0})`;
function onDrag(el, fn) {
	el.addEventListener("pointerdown", (e) => {
		el.setPointerCapture(e.pointerId);
		const r = el.getBoundingClientRect();
		const move = (ev) => fn(ev.clientX - r.left, ev.clientY - r.top, r.width, r.height);
		const up = () => {
			el.removeEventListener("pointermove", move);
			el.removeEventListener("pointerup", up);
		};
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerup", up);
		move(e);
	});
}
var W = 180;
var pickerEl = null;
var sv;
var hueC;
var alphaC;
var svMk;
var hueMk;
var alphaMk;
var current = null;
var hue = 0;
var sig = "";
function canvas(h) {
	const wrap = document.createElement("div");
	wrap.className = "color-picker-canvas-wrap";
	const c = document.createElement("canvas");
	c.width = W;
	c.height = h;
	c.className = "color-picker-canvas";
	const mk = document.createElement("div");
	mk.className = "color-picker-marker";
	wrap.append(c, mk);
	return [
		c,
		wrap,
		mk
	];
}
function ensurePicker() {
	if (pickerEl) return;
	pickerEl = document.createElement("div");
	pickerEl.className = "color-picker-popup";
	pickerEl.hidden = true;
	let wrap;
	[sv, wrap, svMk] = canvas(110);
	pickerEl.appendChild(wrap);
	[hueC, wrap, hueMk] = canvas(12);
	pickerEl.appendChild(wrap);
	[alphaC, wrap, alphaMk] = canvas(12);
	pickerEl.appendChild(wrap);
	document.body.appendChild(pickerEl);
	const cur = () => toRGBA(current?.value ?? current?.default);
	const set = (rgba) => {
		if (current) {
			current.value = rgba;
			onColorEdit?.(current);
			current.onChange?.(rgba);
		}
		sig = "";
		render();
	};
	onDrag(sv, (x, y, w, h) => {
		const [r, g, b] = hsvToRgb(hue, clamp01(x / w), clamp01(1 - y / h));
		set([
			r,
			g,
			b,
			cur()[3]
		]);
	});
	onDrag(hueC, (x, _y, w) => {
		hue = clamp01(x / w) * 360;
		const [, s, v] = rgbToHsv(...cur().slice(0, 3));
		const [r, g, b] = hsvToRgb(hue, s, v);
		set([
			r,
			g,
			b,
			cur()[3]
		]);
	});
	onDrag(alphaC, (x, _y, w) => {
		const c = cur();
		set([
			c[0],
			c[1],
			c[2],
			clamp01(x / w)
		]);
	});
	document.addEventListener("pointerdown", (e) => {
		const t = e.target;
		if (pickerEl.hidden) return;
		if (pickerEl.contains(t) || t.closest("[data-cp]")) return;
		pickerEl.hidden = true;
		current = null;
	});
}
function drawSV(c, h) {
	const ctx = c.getContext("2d");
	const [r, g, b] = hsvToRgb(h, 1, 1);
	ctx.fillStyle = css(r, g, b);
	ctx.fillRect(0, 0, c.width, c.height);
	const gx = ctx.createLinearGradient(0, 0, c.width, 0);
	gx.addColorStop(0, "#fff");
	gx.addColorStop(1, "rgba(255,255,255,0)");
	ctx.fillStyle = gx;
	ctx.fillRect(0, 0, c.width, c.height);
	const gy = ctx.createLinearGradient(0, 0, 0, c.height);
	gy.addColorStop(0, "rgba(0,0,0,0)");
	gy.addColorStop(1, "#000");
	ctx.fillStyle = gy;
	ctx.fillRect(0, 0, c.width, c.height);
}
function drawHue(c) {
	const ctx = c.getContext("2d");
	const g = ctx.createLinearGradient(0, 0, c.width, 0);
	for (let i = 0; i <= 6; i++) {
		const [r, gg, b] = hsvToRgb(i * 60, 1, 1);
		g.addColorStop(i / 6, css(r, gg, b));
	}
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, c.width, c.height);
}
function drawAlpha(c, rgb) {
	const ctx = c.getContext("2d");
	for (let x = 0; x < c.width; x += 6) {
		ctx.fillStyle = x / 6 % 2 ? "#bbb" : "#888";
		ctx.fillRect(x, 0, 6, c.height);
	}
	const g = ctx.createLinearGradient(0, 0, c.width, 0);
	const s = css(rgb[0], rgb[1], rgb[2]).slice(3);
	g.addColorStop(0, `rgba${s.slice(0, -1)},0)`);
	g.addColorStop(1, `rgba${s.slice(0, -1)},1)`);
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, c.width, c.height);
}
function render() {
	if (!current || !pickerEl || pickerEl.hidden) return;
	const [r, g, b, a] = toRGBA(current.value ?? current.default);
	const key = `${r},${g},${b},${a}`;
	if (key === sig) return;
	sig = key;
	const [h, s, v] = rgbToHsv(r, g, b);
	if (s > .001 && v > .001) hue = h;
	drawSV(sv, hue);
	drawHue(hueC);
	drawAlpha(alphaC, [
		r,
		g,
		b
	]);
	svMk.style.setProperty("--left", `${s * W}px`);
	svMk.style.setProperty("--top", `${(1 - v) * 110}px`);
	hueMk.style.setProperty("--left", `${hue / 360 * W}px`);
	alphaMk.style.setProperty("--left", `${a * W}px`);
}
function openColorPicker(prop, anchor) {
	ensurePicker();
	if (current === prop && !pickerEl.hidden) {
		pickerEl.hidden = true;
		current = null;
		return;
	}
	current = prop;
	const r = anchor.getBoundingClientRect();
	pickerEl.style.setProperty("--left", `${Math.min(r.left, innerWidth - W - 16)}px`);
	pickerEl.style.setProperty("--top", `${r.bottom + 4}px`);
	pickerEl.hidden = false;
	sig = "";
	render();
}
var HOLDERS = /* @__PURE__ */ new WeakMap();
var LAST = /* @__PURE__ */ new WeakMap();
var IDS = /* @__PURE__ */ new WeakMap();
var PROPS = /* @__PURE__ */ new Map();
var counter = 0;
var delegated = false;
/** One delegated listener: clicking a colour swatch opens the shared picker
*  (and suppresses the native dialog). Fires after the DOM is live, unlike a
*  querySelector inside the render callback. */
function delegate() {
	if (delegated) return;
	delegated = true;
	const handler = (e) => {
		const sw = e.target.closest?.("input[type=\"color\"]");
		const row = sw?.closest("[data-cp]");
		if (!sw || !row) return;
		e.preventDefault();
		if (e.type === "click") {
			const prop = PROPS.get(Number(row.dataset.cp));
			if (prop) openColorPicker(prop, sw);
		}
	};
	document.addEventListener("mousedown", handler, true);
	document.addEventListener("click", handler, true);
}
function registerColorPicker() {
	delegate();
	registerTypeGUI("Color", (prop, labelKey) => {
		let id = IDS.get(prop);
		if (id === void 0) {
			IDS.set(prop, id = ++counter);
			PROPS.set(id, prop);
		}
		let holder = HOLDERS.get(prop);
		if (!holder) HOLDERS.set(prop, holder = {
			r: 0,
			g: 0,
			b: 0,
			a: 1
		});
		const ext = toRGBA(prop.value ?? prop.default);
		const extSig = ext.join(",");
		if (LAST.get(prop) !== extSig) {
			CHANNELS.forEach((k, i) => holder[k] = ext[i]);
			LAST.set(prop, extSig);
		}
		GUI.BeginGroup(labelKey, `div.row[data-cp=${id}]`, prop);
		GUI.Label(labelKey);
		GUI.ColorInput(prop, labelKey);
		let changed = false;
		for (const k of CHANNELS) if (GUI.NumberInput(holder, k, 0, 1, .001)) changed = true;
		GUI.EndGroup();
		if (changed) {
			const v = CHANNELS.map((k) => holder[k]);
			prop.value = v;
			LAST.set(prop, v.join(","));
			onColorEdit?.(prop);
		}
		if (current === prop) render();
		return changed;
	});
}
//#endregion
//#region src/shaderlibrary/popup.ts
function closePopupOnBackdrop(dialog, close = () => dialog.close()) {
	dialog.addEventListener("click", (event) => {
		if (event.target !== dialog) return;
		const bounds = dialog.getBoundingClientRect();
		if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
	});
}
function showDetailsPopup(title, messages) {
	const dialog = document.createElement("dialog");
	dialog.className = "popup";
	dialog.setAttribute("aria-label", title);
	const header = document.createElement("div");
	header.className = "popup-header";
	const heading = document.createElement("h2");
	heading.textContent = title;
	const close = document.createElement("button");
	close.type = "button";
	close.textContent = "Close";
	close.onclick = () => dialog.close();
	header.append(heading, close);
	const details = document.createElement("ul");
	for (const message of messages) {
		const detail = document.createElement("li");
		detail.textContent = message;
		details.append(detail);
	}
	dialog.append(header, details);
	closePopupOnBackdrop(dialog);
	document.body.append(dialog);
	return new Promise((resolve) => {
		dialog.addEventListener("close", () => {
			dialog.remove();
			resolve();
		}, { once: true });
		dialog.showModal();
	});
}
function confirmPopup(title, message, confirmLabel) {
	let dialog = document.getElementById("unsaved-changes-popup");
	const temporary = !dialog;
	if (!dialog) {
		dialog = document.createElement("dialog");
		dialog.id = "unsaved-changes-popup";
		dialog.className = "popup";
		dialog.setAttribute("aria-labelledby", "unsaved-changes-title");
		const heading = document.createElement("h2");
		heading.id = "unsaved-changes-title";
		const description = document.createElement("p");
		const status = document.createElement("p");
		status.id = "unsaved-changes-status";
		status.hidden = true;
		const actions = document.createElement("div");
		actions.className = "popup-actions";
		for (const name of [
			"keep",
			"save",
			"discard"
		]) {
			const button = document.createElement("button");
			button.id = `unsaved-changes-${name}`;
			button.type = "button";
			if (name === "save") button.className = "button-accent";
			actions.append(button);
		}
		dialog.append(heading, description, status, actions);
		document.body.append(dialog);
	}
	const popup = dialog;
	if (popup.open) return Promise.resolve(false);
	const heading = popup.querySelector("h2");
	const description = popup.querySelector("p");
	const keep = document.getElementById("unsaved-changes-keep");
	const confirm = document.getElementById("unsaved-changes-save");
	const discard = document.getElementById("unsaved-changes-discard");
	const status = document.getElementById("unsaved-changes-status");
	const originalTitle = heading.textContent;
	const originalMessage = description.textContent;
	const originalStatusHidden = status.hidden;
	const buttons = [
		keep,
		confirm,
		discard
	].map((button) => ({
		button,
		text: button.textContent,
		hidden: button.hidden,
		disabled: button.disabled,
		onclick: button.onclick
	}));
	heading.textContent = title;
	description.textContent = message;
	status.hidden = true;
	keep.textContent = "Cancel";
	confirm.textContent = confirmLabel;
	for (const button of [keep, confirm]) {
		button.hidden = false;
		button.disabled = false;
	}
	discard.hidden = true;
	popup.returnValue = "";
	keep.onclick = () => popup.close("cancel");
	confirm.onclick = () => popup.close("confirm");
	return new Promise((resolve) => {
		popup.addEventListener("close", () => {
			const confirmed = popup.returnValue === "confirm";
			heading.textContent = originalTitle;
			description.textContent = originalMessage;
			status.hidden = originalStatusHidden;
			for (const { button, text, hidden, disabled, onclick } of buttons) {
				button.textContent = text;
				button.hidden = hidden;
				button.disabled = disabled;
				button.onclick = onclick;
			}
			if (temporary) popup.remove();
			resolve(confirmed);
		}, { once: true });
		popup.showModal();
	});
}
function confirmUnsavedChanges(options) {
	const dialog = document.querySelector("#unsaved-changes-popup");
	if (dialog.open) return Promise.resolve(false);
	const keep = dialog.querySelector("#unsaved-changes-keep");
	const save = dialog.querySelector("#unsaved-changes-save");
	const discard = dialog.querySelector("#unsaved-changes-discard");
	const status = dialog.querySelector("#unsaved-changes-status");
	const buttons = [
		keep,
		save,
		discard
	];
	dialog.querySelector("h2").textContent = `Unsaved ${options.kind} changes`;
	dialog.querySelector("p").textContent = `You have unsaved ${options.kind} changes. If you leave this page, those changes will be lost.`;
	save.hidden = !options.save;
	status.textContent = options.save ? "" : options.unsavableMessage ?? "";
	status.hidden = !status.textContent;
	dialog.returnValue = "";
	return new Promise((resolve) => {
		const onCancel = (event) => {
			if (save.disabled) event.preventDefault();
		};
		keep.onclick = () => dialog.close();
		discard.onclick = () => {
			options.onDiscard?.();
			dialog.close("leave");
		};
		save.onclick = async () => {
			for (const button of buttons) button.disabled = true;
			status.hidden = false;
			status.textContent = "Saving?";
			try {
				if (await options.save?.()) {
					dialog.close("leave");
					return;
				}
				status.textContent = options.saveError() || "Save failed. Your changes have not been discarded.";
			} catch (cause) {
				status.textContent = `Save failed: ${cause instanceof Error ? cause.message : String(cause)}`;
			} finally {
				for (const button of buttons) button.disabled = false;
			}
		};
		dialog.addEventListener("cancel", onCancel);
		dialog.addEventListener("close", () => {
			dialog.removeEventListener("cancel", onCancel);
			for (const button of buttons) button.onclick = null;
			resolve(dialog.returnValue === "leave");
		}, { once: true });
		dialog.showModal();
	});
}
//#endregion
//#region src/shaderlibrary/utils/audioSettingsPopup.ts
function createAudioSettingsFields(uniformName, read, change, normalize = audioSettings, sampleRate = audioSampleRate, advancedBeatSettings = false, allowChannel = false) {
	const settings = document.createElement("div");
	settings.className = "popup-settings";
	const row = (caption, key, input, secondInput) => {
		const label = document.createElement(secondInput ? "div" : "label");
		label.className = "code-sketch-row";
		label.dataset.audioSetting = key;
		const text = document.createElement("span");
		text.className = "code-sketch-label";
		text.textContent = caption;
		label.append(text, input);
		if (secondInput) label.append(secondInput);
		settings.append(label);
	};
	const initial = read();
	if (allowChannel) {
		const channel = document.createElement("select");
		channel.className = "code-sketch-input";
		channel.setAttribute("aria-label", "Channel");
		for (const [index, label] of [
			"None",
			"One",
			"Two",
			"Three"
		].entries()) channel.add(new Option(label, String(index)));
		channel.value = String(initial.channel ?? 0);
		channel.addEventListener("change", () => change(normalize({
			...read(),
			channel: Number(channel.value)
		})));
		row("Channel", "channel", channel);
	}
	const volume = document.createElement("input");
	volume.className = "code-sketch-input";
	volume.type = "number";
	volume.min = "0";
	volume.max = "1";
	volume.step = "0.01";
	volume.value = String(initial.volume);
	volume.setAttribute("aria-label", "Volume");
	const volumeSlider = document.createElement("input");
	volumeSlider.className = "code-sketch-input";
	volumeSlider.type = "range";
	volumeSlider.min = volume.min;
	volumeSlider.max = volume.max;
	volumeSlider.step = volume.step;
	volumeSlider.value = volume.value;
	volumeSlider.setAttribute("aria-label", "Volume");
	row("Volume", "volume", volumeSlider, volume);
	const commitVolume = (input) => {
		if (!Number.isFinite(input.valueAsNumber)) return;
		change(normalize({
			...read(),
			volume: input.valueAsNumber
		}));
		volumeSlider.value = String(read().volume);
		if (input === volumeSlider) volume.value = volumeSlider.value;
	};
	for (const input of [volumeSlider, volume]) {
		input.addEventListener("input", () => commitVolume(input));
		input.addEventListener("change", () => {
			commitVolume(input);
			volume.value = String(read().volume);
		});
	}
	const bpm = document.createElement("input");
	bpm.className = "code-sketch-input";
	bpm.type = "number";
	bpm.min = "1";
	bpm.max = "1000";
	bpm.step = "0.1";
	bpm.value = String(initial.bpm);
	row("BPM", "bpm", bpm);
	const delay = document.createElement("input");
	delay.className = "code-sketch-input";
	delay.type = "number";
	delay.min = "0";
	delay.max = String(Number.MAX_SAFE_INTEGER);
	delay.step = "1";
	delay.value = String(initial.bpm_samples_delay);
	row("First beat delay", "delay", delay);
	const seconds = document.createElement("small");
	const updateSeconds = () => {
		const rate = sampleRate(uniformName);
		seconds.textContent = rate ? `Delay in samples. ${(read().bpm_samples_delay / rate).toFixed(3)} s at ${rate.toLocaleString()} Hz` : "Delay in samples. Seconds shown after enabling audio.";
	};
	updateSeconds();
	settings.addEventListener("audio-settings-update", updateSeconds);
	settings.append(seconds);
	const loop = document.createElement("input");
	loop.type = "checkbox";
	loop.checked = initial.loop;
	loop.disabled = initial.source === "microphone";
	row("Loop", "loop", loop);
	if (loop.disabled) {
		const notice = document.createElement("small");
		notice.textContent = "Microphone input stays live and cannot loop.";
		settings.append(notice);
	}
	const commit = () => {
		change(normalize({
			...read(),
			bpm: Number.isFinite(bpm.valueAsNumber) ? bpm.valueAsNumber : read().bpm,
			bpm_samples_delay: Number.isFinite(delay.valueAsNumber) ? delay.valueAsNumber : read().bpm_samples_delay,
			loop: loop.checked
		}));
		updateSeconds();
	};
	bpm.addEventListener("input", commit);
	delay.addEventListener("input", commit);
	loop.addEventListener("change", commit);
	for (const input of [bpm, delay]) input.addEventListener("change", () => {
		commit();
		bpm.value = String(read().bpm);
		delay.value = String(read().bpm_samples_delay);
	});
	if (advancedBeatSettings) {
		const advanced = document.createElement("details");
		const summary = document.createElement("summary");
		summary.textContent = "Advanced";
		advanced.append(summary, settings.querySelector("[data-audio-setting=\"bpm\"]"), settings.querySelector("[data-audio-setting=\"delay\"]"), seconds);
		settings.append(advanced);
	}
	return settings;
}
function createAudioSettingsPopup(audioSettings, audioSampleRate, closePopupOnBackdrop) {
	function openAudioSettingsPopup(uniformName, read, change, allowChannel = false) {
		const dialog = document.createElement("dialog");
		dialog.className = "popup sketch-settings-popup";
		dialog.dataset.audioSettingsUniform = uniformName;
		const heading = document.createElement("h2");
		heading.id = "audio-settings-title";
		heading.textContent = "Audio settings";
		dialog.setAttribute("aria-labelledby", heading.id);
		const close = document.createElement("button");
		close.type = "button";
		close.textContent = "CLOSE";
		const actions = document.createElement("div");
		actions.className = "popup-header-actions";
		actions.append(close);
		const header = document.createElement("div");
		header.className = "popup-header";
		header.append(heading, actions);
		const form = document.createElement("form");
		const content = document.createElement("div");
		content.className = "popup-content";
		const settings = createAudioSettingsFields(uniformName, read, change, audioSettings, audioSampleRate, false, allowChannel);
		const name = document.createElement("strong");
		name.textContent = uniformName;
		settings.prepend(name);
		form.addEventListener("submit", (event) => event.preventDefault());
		content.append(settings);
		form.append(content);
		dialog.append(header, form);
		document.body.append(dialog);
		closePopupOnBackdrop(dialog);
		close.addEventListener("click", () => dialog.close());
		dialog.addEventListener("close", () => dialog.remove(), { once: true });
		dialog.showModal();
	}
	return openAudioSettingsPopup;
}
var openAudioSettingsPopup = createAudioSettingsPopup(audioSettings, audioSampleRate, closePopupOnBackdrop);
//#endregion
//#region src/shaderlibrary/utils/audioLibrary.ts
var entries;
var knownEntries = [];
var stopPreview;
var previewRow;
function audioLibraryEntryName(url) {
	return knownEntries.find((entry) => entry.url === url)?.name ?? (url.split("/").pop()?.split(/[?#]/)[0] || url);
}
function createAudioLibraryRow(entry, select, disabled, remove) {
	let stop;
	const row = document.createElement("div");
	row.className = "audio-library-row";
	const play = document.createElement("button");
	play.type = "button";
	play.className = "ui_item ui_button audio-library-play";
	play.textContent = "▶";
	play.setAttribute("aria-label", `Play ${entry.name}`);
	play.onclick = () => {
		if (disabled()) return;
		if (stop) {
			stop();
			return;
		}
		stopPreview?.();
		const audio = new Audio(audioSourceUrl(entry.url));
		play.textContent = "Ⅱ";
		play.setAttribute("aria-label", `Pause ${entry.name}`);
		const timer = window.setInterval(() => {
			if (!row.isConnected || row.hidden || row.closest("[hidden]") || disabled()) stop?.();
		}, 250);
		const finish = () => {
			audio.onended = null;
			audio.onerror = null;
			audio.pause();
			audio.removeAttribute("src");
			audio.load();
			window.clearInterval(timer);
			play.textContent = "▶";
			play.setAttribute("aria-label", `Play ${entry.name}`);
			if (stopPreview === finish) {
				stopPreview = void 0;
				previewRow = void 0;
			}
			stop = void 0;
		};
		stop = finish;
		stopPreview = finish;
		previewRow = row;
		audio.onended = finish;
		audio.onerror = finish;
		audio.play().catch(finish);
	};
	const name = document.createElement("span");
	name.textContent = entry.name;
	name.title = entry.name;
	const choice = document.createElement("button");
	choice.type = "button";
	choice.className = "ui_item ui_button";
	choice.textContent = "Select";
	choice.onclick = () => {
		if (!disabled()) {
			stopPreview?.();
			select(entry.url);
		}
	};
	play.disabled = choice.disabled = disabled();
	row.append(play, name, choice);
	if (remove) {
		const forget = document.createElement("button");
		forget.type = "button";
		forget.className = "ui_item ui_button audio-library-remove";
		forget.textContent = "×";
		forget.setAttribute("aria-label", `Forget ${entry.name}`);
		forget.disabled = disabled();
		forget.onclick = () => {
			if (!disabled()) {
				stop?.();
				remove();
			}
		};
		row.append(forget);
	}
	return row;
}
function createAudioLibrary(select, disabled) {
	const element = document.createElement("div");
	element.className = "audio-library";
	let loaded = false;
	let loading = false;
	const load = async () => {
		if (loaded || loading) return;
		loading = true;
		try {
			entries ??= fetch("/audio-library.json").then((response) => {
				if (!response.ok) throw new Error("Unable to load audio library");
				return response.json();
			}).catch((error) => {
				entries = void 0;
				throw error;
			});
			knownEntries = await entries;
			for (const entry of knownEntries) element.append(createAudioLibraryRow(entry, () => select(entry), disabled));
			loaded = true;
		} catch (error) {
			console.error(error);
		} finally {
			loading = false;
		}
	};
	return {
		element,
		load,
		stop: () => {
			if (previewRow && element.contains(previewRow)) stopPreview?.();
		}
	};
}
//#endregion
//#region src/shaderlibrary/utils/audioSelector.ts
function createAudioSelector(initial) {
	let options = initial;
	let open = initial.expanded ?? false;
	let source = options.read().source;
	let libraryItem = options.read().libraryItem;
	let recentOpen = true;
	const sourceTab = (settings) => settings.source === "microphone" && options.allowMicrophone !== false ? "microphone" : settings.libraryItem ? "library" : "url";
	let tab = source ? sourceTab(options.read()) : initial.defaultSource ?? "library";
	const element = document.createElement("div");
	element.className = "texture_picker audio_picker shared-audio-control";
	const button = (text, action) => {
		const control = document.createElement("button");
		control.type = "button";
		control.className = "ui_item ui_button";
		control.textContent = text;
		control.onclick = action;
		return control;
	};
	const commit = (value) => {
		if (value.source === "microphone" && options.allowMicrophone === false) return;
		options.change(value);
		update();
	};
	const name = document.createElement("span");
	name.className = "texture_name";
	const toggleSource = () => {
		if (options.collapsible === false) return;
		open = !open;
		update();
	};
	const menu = button("", toggleSource);
	menu.append(createIcon("menu"));
	menu.setAttribute("aria-label", "Choose audio source");
	const settings = button("", () => openAudioSettingsPopup(options.uniformName, () => options.read(), commit, options.allowChannel));
	const settingsIcon = document.createElement("span");
	settingsIcon.className = "icon";
	settingsIcon.dataset.icon = "symbol gear settings preferences";
	settings.append(settingsIcon);
	settings.setAttribute("aria-label", "Audio settings");
	const waveform = document.createElement("span");
	waveform.className = "icon";
	waveform.dataset.icon = "audio waveform";
	waveform.dataset.textureSelectorUniform = options.uniformName;
	waveform.setAttribute("role", "img");
	waveform.setAttribute("aria-label", "Audio waveform");
	const preview = initial.collapsible === false ? document.createElement("div") : button("", toggleSource);
	preview.className = "texture_preview";
	preview.append(waveform);
	const actions = document.createElement("div");
	actions.className = "row texture_actions";
	actions.append(menu, settings);
	const controls = document.createElement("div");
	controls.className = "col texture_controls";
	const heading = document.createElement("div");
	heading.className = "row texture_heading";
	const label = document.createElement("span");
	label.className = "label";
	heading.append(label, name);
	controls.append(heading, actions);
	const value = document.createElement("div");
	value.className = "row texture_value";
	value.append(controls, preview);
	const browser = document.createElement("div");
	browser.className = "col texture_browser";
	const tabs = document.createElement("div");
	tabs.className = "row texture_source_header";
	for (const [key, caption] of [
		["library", "Library"],
		["microphone", "Microphone"],
		["url", "URL"]
	]) {
		if (key === "microphone" && initial.allowMicrophone === false) continue;
		const control = button(caption, () => {
			tab = key;
			if (key === "microphone") commit({
				...options.read(),
				source: key,
				libraryItem: void 0
			});
			update();
			if (key === "url") {
				url.focus();
				url.select();
			}
		});
		control.className = "texture_source_button";
		control.dataset.source = key;
		tabs.append(control);
	}
	const urlArea = document.createElement("div");
	urlArea.className = "col texture_url_area";
	const urlControls = document.createElement("div");
	urlControls.className = "row texture_url_controls";
	const url = document.createElement("input");
	url.type = "url";
	url.setAttribute("aria-label", "Audio URL");
	url.onclick = () => url.select();
	url.oninput = () => url.setCustomValidity("");
	const commitUrl = (refresh = false) => {
		const next = url.value.trim();
		if (!next) {
			url.setCustomValidity("Enter an audio URL.");
			url.reportValidity();
			return;
		}
		url.setCustomValidity("");
		if (!/^(https?:|data:|blob:)/i.test(next)) {
			setTextureUrlFailure(options.uniformName, next);
			update();
			return;
		}
		if (refresh) requestTextureUrlRefresh(options.uniformName);
		setTextureUrlFailure(options.uniformName);
		commit({
			...options.read(),
			source: next,
			libraryItem: void 0
		});
	};
	url.onkeydown = (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			event.stopPropagation();
			commitUrl();
		}
	};
	url.onchange = () => commitUrl();
	const recent = button("recent", () => {
		recentOpen = !recentOpen;
		update();
	});
	const recentList = document.createElement("div");
	recentList.className = "col texture_recent_list";
	urlControls.append(url, button("load", () => commitUrl(true)), recent);
	urlArea.append(urlControls, recentList);
	const audioLibrary = createAudioLibrary((entry) => {
		setTextureUrlFailure(options.uniformName);
		commit({
			...options.read(),
			source: entry.url,
			libraryItem: entry.name
		});
	}, () => !!options.disabled);
	const library = audioLibrary.element;
	const microphone = button("Ask for microphone", () => activateAudioSource(options.uniformName));
	const status = document.createElement("div");
	status.className = "texture_source_prompt";
	if (initial.sourceHeading) {
		const sourceHeading = document.createElement("h3");
		sourceHeading.textContent = initial.sourceHeading;
		browser.append(sourceHeading);
	}
	browser.append(tabs, library, urlArea);
	if (initial.allowMicrophone !== false) browser.append(microphone);
	browser.append(status);
	const sourceIndicator = document.createElement("p");
	sourceIndicator.className = "audio-source-status";
	sourceIndicator.setAttribute("role", "status");
	let indicatorTimer = 0;
	const updateIndicator = () => {
		if (!options.showSourceStatus) return;
		const source = options.read().source;
		const failed = !!getTextureUrlFailure(options.uniformName);
		const loaded = !!source && (options.sourceLoaded?.() ?? audioSourceLoaded(options.uniformName)) && !failed;
		const label = !source ? "Set an audio URL" : loaded ? "Audio loaded" : failed ? "The audio source could not be loaded." : "Loading audio...";
		if (sourceIndicator.textContent !== label) sourceIndicator.textContent = label;
		sourceIndicator.classList.toggle("loaded", loaded);
		if (source && (options.sourceLoaded || !loaded && !failed) && !indicatorTimer) indicatorTimer = window.setTimeout(() => {
			indicatorTimer = 0;
			if (element.isConnected) updateIndicator();
		}, 200);
	};
	if (initial.showSourceStatus) element.append(sourceIndicator);
	if (!initial.hideSummary) element.append(value);
	element.append(browser);
	if (initial.inlineSettings) element.append(createAudioSettingsFields(initial.uniformName, () => options.read(), commit, void 0, void 0, initial.advancedBeatSettings));
	function update(next = options) {
		options = next;
		const current = audioSettings(options.read());
		label.textContent = options.label ?? options.uniformName;
		if (current.source !== source || current.libraryItem !== libraryItem) {
			source = current.source;
			libraryItem = current.libraryItem;
			tab = sourceTab(current);
			if (source && source !== "microphone" && !libraryItem) url.value = source;
		} else if (!url.value && source !== "microphone" && !libraryItem) url.value = source;
		name.textContent = source === "microphone" ? "Microphone" : libraryItem || source.split("/").pop()?.split("?")[0] || "audio";
		name.title = name.textContent;
		browser.hidden = options.collapsible !== false && !open;
		menu.hidden = options.collapsible === false;
		actions.hidden = options.collapsible === false && !!options.inlineSettings;
		library.hidden = tab !== "library";
		if (!library.hidden && !browser.hidden) audioLibrary.load();
		else audioLibrary.stop();
		urlArea.hidden = tab !== "url";
		microphone.hidden = tab !== "microphone";
		settings.hidden = !!options.inlineSettings;
		status.hidden = !!options.sourceLoaded;
		status.textContent = getTextureUrlFailure(options.uniformName) ? "The audio source could not be loaded." : audioSourceStatus(options.uniformName);
		updateIndicator();
		recent.setAttribute("aria-pressed", String(recentOpen));
		recentList.hidden = !recentOpen;
		recentList.replaceChildren();
		if (recentOpen) {
			if (!recentAudioUrls.get().length) {
				const empty = document.createElement("div");
				empty.className = "texture_recent_empty";
				empty.textContent = "No recent URLs";
				recentList.append(empty);
			}
			for (const savedUrl of recentAudioUrls.get()) {
				const name = audioLibraryEntryName(savedUrl);
				recentList.append(createAudioLibraryRow({
					name,
					url: savedUrl
				}, (selectedUrl) => {
					url.value = selectedUrl;
					recentOpen = false;
					commitUrl(source === selectedUrl);
				}, () => !!options.disabled, () => {
					recentAudioUrls.forget(savedUrl);
					update();
				}));
			}
		}
		for (const control of element.querySelectorAll("button, input")) control.disabled = !!options.disabled;
		const loop = element.querySelector("[data-audio-setting=\"loop\"] input");
		if (loop) loop.disabled = !!options.disabled || current.source === "microphone";
		element.querySelector(".popup-settings")?.dispatchEvent(new Event("audio-settings-update"));
		for (const control of tabs.querySelectorAll("button")) control.setAttribute("aria-pressed", String(control.dataset.source === tab));
	}
	update();
	return {
		element,
		update
	};
}
//#endregion
//#region src/shaderlibrary/Webcam.ts
var activeWebcam = null;
function askForWebcam() {
	activeWebcam?.ask().catch((error) => {
		console.warn("[Webcam] Could not change camera.", error);
	});
}
var Webcam = class {
	gl;
	reserveTextureUnit;
	uniforms = /* @__PURE__ */ new Set();
	texture = null;
	textureUnit = null;
	video = null;
	stream = null;
	request = null;
	blocked = isShowcasePlaybackSlug(new URLSearchParams(location.search).get("public"));
	unavailable = false;
	frameReady = false;
	generation = 0;
	requestedDeviceId;
	switching = false;
	constructor(gl, reserveTextureUnit) {
		this.gl = gl;
		this.reserveTextureUnit = reserveTextureUnit;
		activeWebcam = this;
	}
	get ready() {
		return this.blocked || this.uniforms.size === 0 || this.unavailable || this.frameReady;
	}
	dispose() {
		this.uniforms.clear();
		this.release(true);
		if (this.texture) this.gl.deleteTexture(this.texture);
		this.texture = null;
		if (activeWebcam === this) activeWebcam = null;
	}
	async ask() {
		if (this.blocked || this.request) return;
		let nextDeviceId;
		if (this.stream && navigator.mediaDevices?.enumerateDevices) {
			const currentDeviceId = this.stream.getVideoTracks()[0]?.getSettings().deviceId;
			const cameras = (await navigator.mediaDevices.enumerateDevices()).filter((device) => device.kind === "videoinput");
			if (cameras.length <= 1) return;
			if (cameras.length > 1) nextDeviceId = cameras[(cameras.findIndex((device) => device.deviceId === currentDeviceId) + 1) % cameras.length]?.deviceId;
		}
		const replacingActiveStream = this.stream !== null;
		this.switching = replacingActiveStream;
		this.release(true);
		this.requestedDeviceId = nextDeviceId;
		if (replacingActiveStream) {
			await new Promise((resolve) => window.setTimeout(resolve, 300));
			this.switching = false;
		}
		this.start(true);
	}
	activate(uniformName) {
		activeWebcam = this;
		this.uniforms.add(uniformName);
		this.start();
	}
	deactivate(uniformName) {
		this.uniforms.delete(uniformName);
		if (this.uniforms.size === 0) this.release(true);
	}
	reset() {
		this.uniforms.clear();
		if (this.texture) this.textureUnit = this.reserveTextureUnit();
	}
	update() {
		if (this.uniforms.size === 0) {
			this.release(true);
			return;
		}
		this.syncPreviews();
		const video = this.video;
		if (!this.stream || !video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
		this.ensureTexture();
		if (!this.texture) return;
		const flipY = this.gl.getParameter(this.gl.UNPACK_FLIP_Y_WEBGL);
		try {
			this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, true);
			this.gl.bindTexture(this.gl.TEXTURE_2D, this.texture);
			this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, video);
			this.frameReady = true;
		} catch (error) {
			console.warn("[Webcam] Could not upload a camera frame.", error);
			this.unavailable = true;
			this.release(false);
		} finally {
			this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, flipY);
		}
	}
	bind(getLocation) {
		if (!this.stream || !this.texture || !this.frameReady || this.textureUnit === null) return;
		this.gl.activeTexture(this.gl.TEXTURE0 + this.textureUnit);
		this.gl.bindTexture(this.gl.TEXTURE_2D, this.texture);
		for (const name of this.uniforms) {
			const location = getLocation(name);
			if (location) this.gl.uniform1i(location, this.textureUnit);
		}
	}
	start(force = false) {
		if (this.blocked || this.stream || this.request || this.switching || this.unavailable || !force && this.uniforms.size === 0) return;
		const mediaDevices = navigator.mediaDevices;
		if (!mediaDevices?.getUserMedia) {
			this.unavailable = true;
			console.warn("[Webcam] Camera access is unavailable. Use HTTPS or localhost and check browser permissions.");
			return;
		}
		console.info("[Webcam] Requesting camera access.");
		const generation = this.generation;
		const videoConstraints = this.requestedDeviceId ? { deviceId: { exact: this.requestedDeviceId } } : true;
		const request = mediaDevices.getUserMedia({
			video: videoConstraints,
			audio: false
		}).then(async (stream) => {
			if (generation !== this.generation || this.uniforms.size === 0) {
				for (const track of stream.getTracks()) track.stop();
				return;
			}
			const video = document.createElement("video");
			video.autoplay = true;
			video.muted = true;
			video.playsInline = true;
			video.srcObject = stream;
			try {
				await video.play();
			} catch (error) {
				video.srcObject = null;
				for (const track of stream.getTracks()) track.stop();
				throw error;
			}
			if (generation !== this.generation || this.uniforms.size === 0) {
				video.pause();
				video.srcObject = null;
				for (const track of stream.getTracks()) track.stop();
				return;
			}
			this.stream = stream;
			this.video = video;
			this.frameReady = false;
			this.requestedDeviceId = stream.getVideoTracks()[0]?.getSettings().deviceId;
			for (const track of stream.getVideoTracks()) track.addEventListener("ended", () => {
				if (this.stream === stream) {
					console.warn("[Webcam] Camera stream ended.");
					this.unavailable = true;
					this.release(false);
				}
			}, { once: true });
			this.ensureTexture();
			this.syncPreviews();
			console.info("[Webcam] Camera initialized.");
		}).catch((error) => {
			if (generation === this.generation) {
				this.unavailable = true;
				console.warn("[Webcam] Camera initialization failed.", error);
			}
		}).finally(() => {
			if (this.request === request) this.request = null;
		});
		this.request = request;
	}
	ensureTexture() {
		if (this.texture) return;
		const texture = this.gl.createTexture();
		if (!texture) {
			console.warn("[Webcam] Could not create the WebGL camera texture.");
			return;
		}
		this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
		this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, new Uint8Array([
			0,
			0,
			0,
			255
		]));
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.REPEAT);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.REPEAT);
		this.texture = texture;
		this.textureUnit = this.reserveTextureUnit();
	}
	syncPreviews() {
		for (const preview of document.querySelectorAll("video[data-webcam-preview]")) {
			if (preview.srcObject === this.stream) continue;
			preview.muted = true;
			preview.playsInline = true;
			preview.srcObject = this.stream;
			if (this.stream) preview.play().catch(() => {});
			else preview.load();
		}
	}
	release(resetAvailability) {
		if (this.request || this.video || this.stream) this.generation++;
		const video = this.video;
		this.video = null;
		this.frameReady = false;
		if (video) {
			video.pause();
			video.srcObject = null;
		}
		if (this.stream) {
			for (const track of this.stream.getTracks()) track.stop();
			this.stream = null;
		}
		this.syncPreviews();
		if (resetAvailability) this.unavailable = false;
	}
};
//#endregion
//#region src/shaderlibrary/utils/tweakTypes.ts
/**
* Custom tweak types beyond the built-ins. Importing this module registers
* their GUI constructors as a side effect (do not tree-shake it away).
*
* Colours use a custom HSV picker (colorPicker.ts) that replaces the built-in
* `Color` type. The value is a vec4 `[r, g, b, a]` in 0..1 — read/written
* directly. The picker assigns a fresh array on each change so tweaks'
* reference-based dirty/save detection works.
*/
function stepKeyFrom(keys, current, dir) {
	if (keys.length === 0) return current;
	const i = keys.indexOf(current);
	if (i < 0) return dir < 0 ? keys[keys.length - 1] : keys[0];
	return keys[(i + dir + keys.length) % keys.length];
}
function stepKey(current, dir) {
	return stepKeyFrom(allKeys, current, dir);
}
function textureUrlFilename(url) {
	try {
		const filename = new URL(url).pathname.split("/").filter(Boolean).pop();
		return filename ? decodeURIComponent(filename) : new URL(url).hostname;
	} catch {
		return url;
	}
}
var categoryByLabel = /* @__PURE__ */ new Map();
var categoryTargetByLabel = /* @__PURE__ */ new Map();
var textureUrlByLabel = /* @__PURE__ */ new Map();
var textureUrlCommitRequests = /* @__PURE__ */ new Set();
var textureLibrarySelectionRequests = /* @__PURE__ */ new Map();
var textureBrowserClosers = /* @__PURE__ */ new Map();
var libraryScrollInitialized = /* @__PURE__ */ new Set();
var libraryScrollRequests = /* @__PURE__ */ new Set();
var textureOptionLists = /* @__PURE__ */ new Map();
function textureOptions(id, keys, label) {
	let cached = textureOptionLists.get(id);
	if (!cached) {
		cached = {
			keys: [],
			options: {}
		};
		textureOptionLists.set(id, cached);
	}
	if (cached.keys.length !== keys.length || cached.keys.some((key, index) => key !== keys[index])) {
		for (const key of cached.keys) delete cached.options[key];
		for (const key of keys) cached.options[key] = label(key);
		cached.keys = [...keys];
	}
	return cached.options;
}
var categoryOptions = () => textureOptions("categories", [
	"all",
	"default",
	...Object.keys(categories)
], (name) => name);
var mousePreviewStorageKey = "restofus:texture-mouse-preview";
var mousePreviewEnabled = localStorage.getItem(mousePreviewStorageKey) !== "false";
var texturePointerX = 0;
var texturePointerY = 0;
var textureScrollFrame = 0;
var previewedTextureUniform;
function updateTexturePreview(target) {
	if (!mousePreviewEnabled) {
		if (previewedTextureUniform) setTexturePreviewOverride(previewedTextureUniform);
		previewedTextureUniform = void 0;
		return;
	}
	const image = previewImage(target);
	const uniformName = image?.dataset.texturePreviewUniform;
	if (previewedTextureUniform && previewedTextureUniform !== uniformName) setTexturePreviewOverride(previewedTextureUniform);
	if (image && uniformName) {
		setTexturePreviewOverride(uniformName, image.dataset.textureKey);
		previewedTextureUniform = uniformName;
	} else previewedTextureUniform = void 0;
}
var updateTexturePointer = (event) => {
	texturePointerX = event.clientX;
	texturePointerY = event.clientY;
	updateTexturePreview(event.target);
};
document.addEventListener("pointermove", updateTexturePointer);
document.addEventListener("mousemove", updateTexturePointer);
document.addEventListener("pointerover", (event) => updateTexturePreview(event.target));
document.addEventListener("pointerout", (event) => updateTexturePreview(event.relatedTarget));
document.addEventListener("scroll", (event) => {
	if (!(event.target instanceof Element) || !event.target.matches(".texture_library")) return;
	cancelAnimationFrame(textureScrollFrame);
	textureScrollFrame = requestAnimationFrame(() => {
		updateTexturePreview(document.elementFromPoint(texturePointerX, texturePointerY));
	});
}, true);
document.addEventListener("pointerdown", (event) => {
	if (!(event.target instanceof Node)) return;
	for (const [uniformName, close] of textureBrowserClosers) if (!document.querySelector(`[data-texture-selector-uniform="${CSS.escape(uniformName)}"]`)?.closest(".texture_picker")?.contains(event.target)) close();
});
document.addEventListener("click", (event) => {
	const image = previewImage(event.target);
	const uniformName = image?.dataset.texturePreviewUniform;
	const key = image?.dataset.textureKey;
	if (uniformName && key) textureLibrarySelectionRequests.set(uniformName, key);
}, true);
function queueTextureUrlCommit(target) {
	if (!(target instanceof HTMLInputElement) || !target.closest(".texture_url_controls")) return;
	const uniformName = target.closest(".texture_picker")?.querySelector("[data-texture-selector-uniform]")?.dataset.textureSelectorUniform;
	if (uniformName) textureUrlCommitRequests.add(uniformName);
}
document.addEventListener("keydown", (event) => {
	if (event.key === "Enter") queueTextureUrlCommit(event.target);
});
document.addEventListener("focusout", (event) => queueTextureUrlCommit(event.target));
function textureFilename(key) {
	if (key.startsWith("data:")) return "URL";
	return key.split("/").at(-1)?.replace(/\.[^.]+$/, "") ?? key;
}
function escapeAttribute(value) {
	return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function isTextureUrl(key) {
	return /^(https?:|data:|blob:)/i.test(key);
}
function textureUniformName(labelKey) {
	const label = String(labelKey);
	return label.match(/::"([^"]+)"/)?.[1] ?? label.split("::", 1)[0];
}
function previewImage(target) {
	return target instanceof Element ? target.closest("img[data-texture-preview-uniform]") : null;
}
/** Build a Texture control descriptor for a schema. Value is a texture key. */
function Texture(defaultKey) {
	return {
		type: "Texture",
		defaultValue: defaultKey,
		list: allKeys
	};
}
function AudioTexture(defaultKey = "") {
	return {
		type: "AudioTexture",
		defaultValue: defaultKey
	};
}
var textureSelector = {
	audio: false,
	liveSource: WEBCAM_TEXTURE_KEY,
	liveLabel: "Webcam",
	liveIcon: "object camera photo picture film",
	preview: (uniformName, value) => value === "webcam" ? `<video data-webcam-preview data-texture-selector-uniform="${escapeAttribute(uniformName)}" autoplay muted playsinline poster="${previewUrl(value)}"></video>` : isTextureUrl(value) ? `<canvas data-url-texture-preview-uniform="${escapeAttribute(uniformName)}" data-texture-selector-uniform="${escapeAttribute(uniformName)}"></canvas>` : `<img src="${escapeAttribute(previewUrl(value))}" alt="${escapeAttribute(value)}" data-texture-selector-uniform="${escapeAttribute(uniformName)}">`,
	activate: askForWebcam
};
var audioSelector = {
	audio: true,
	liveSource: "microphone",
	liveLabel: "Microphone",
	liveIcon: "symbol audio sound volume music",
	preview: (uniformName) => `<span data-icon="audio waveform" role="img" aria-label="Audio waveform" data-texture-selector-uniform="${escapeAttribute(uniformName)}"></span>`,
	activate: activateAudioSource
};
var audioSettingsChanges = /* @__PURE__ */ new WeakSet();
var sharedAudioSelectors = /* @__PURE__ */ new WeakMap();
function registerMediaSelector(type, selector) {
	registerTypeGUI(type, (originalProp, labelKey) => {
		if (selector.audio) {
			const uniformName = textureUniformName(labelKey);
			GUI.PushId(String(labelKey));
			GUI.Html(`div.shared-audio-selector[data-audio-selector=${uniformName}]`, "");
			GUI.PopId();
			queueMicrotask(() => {
				const root = document.querySelector(`[data-audio-selector="${CSS.escape(uniformName)}"]`);
				if (!root) return;
				const options = {
					uniformName,
					allowChannel: true,
					read: () => audioSettings(originalProp.value),
					change: (settings) => {
						originalProp.value = settings;
						audioSettingsChanges.add(originalProp);
						GUI.requestRender();
					}
				};
				const current = sharedAudioSelectors.get(root);
				if (current) current.update(options);
				else {
					const control = createAudioSelector(options);
					root.append(control.element);
					sharedAudioSelectors.set(root, control);
				}
			});
			return audioSettingsChanges.delete(originalProp);
		}
		const prop = selector.audio ? {
			get value() {
				return audioSettings(originalProp.value).source;
			},
			set value(source) {
				originalProp.value = {
					...audioSettings(originalProp.value),
					source
				};
			}
		} : originalProp;
		const uniformName = textureUniformName(labelKey);
		const sourceForValue = () => prop.value === selector.liveSource ? selector.liveSource : prop.value === "upload" ? "upload" : isTextureUrl(prop.value) ? "url" : "library";
		GUI.PushId(typeof labelKey === "string" ? labelKey : String(labelKey));
		GUI.BeginGroup("texture_picker", selector.audio ? "div.col.texture_picker.audio_picker" : "div.col.texture_picker");
		const browserOpen = GUI.Ref("texture_browser_open", false);
		const textureSource = GUI.Ref("texture_source", sourceForValue());
		const libraryTexture = GUI.Ref("texture_library_value", prop.value !== selector.liveSource && prop.value !== "upload" && !isTextureUrl(prop.value) ? prop.value : DEFAULT_TEXTURE_KEY);
		const observedTexture = GUI.Ref("texture_library_observed_value", prop.value);
		const recentUrlsOpen = GUI.Ref("texture_recent_urls_open", false);
		if (prop.value !== observedTexture() && prop.value !== selector.liveSource && prop.value !== "upload" && !isTextureUrl(prop.value)) {
			libraryTexture(prop.value);
			observedTexture(prop.value);
			const category = getTextureCategory(prop.value);
			categoryByLabel.set(uniformName, category);
			const categoryTarget = categoryTargetByLabel.get(uniformName);
			if (categoryTarget) categoryTarget.category = category;
		}
		const setBrowserOpen = (open, scrollToTexture = false) => {
			browserOpen(open);
			if (open) textureSource(sourceForValue());
			if (open && (scrollToTexture || !libraryScrollInitialized.has(uniformName))) {
				libraryScrollInitialized.add(uniformName);
				libraryScrollRequests.add(uniformName);
			}
			if (!open) {
				recentUrlsOpen(false);
				setTexturePreviewOverride(uniformName);
			}
		};
		if (browserOpen() && !libraryScrollInitialized.has(uniformName)) {
			libraryScrollInitialized.add(uniformName);
			libraryScrollRequests.add(uniformName);
		}
		if (!browserOpen() || textureSource() !== "library") setTexturePreviewOverride(uniformName);
		GUI.BeginGroup("texture_value", "div.row.texture_value");
		GUI.BeginGroup("texture_controls", "div.col.texture_controls");
		GUI.BeginGroup("texture_heading", "div.row.texture_heading");
		GUI.Label(labelKey);
		GUI.Html("span.texture_name", escapeAttribute(selector.audio ? prop.value ? textureFilename(prop.value) : "audio" : textureFilename(prop.value)));
		GUI.EndGroup();
		const categoryKey = uniformName;
		const currentCategory = categoryByLabel.get(categoryKey) ?? getTextureCategory(libraryTexture());
		const categoryTarget = categoryTargetByLabel.get(categoryKey) ?? { category: currentCategory };
		categoryTargetByLabel.set(categoryKey, categoryTarget);
		const setLibraryTexture = (key) => {
			const category = getTextureCategory(key);
			prop.value = key;
			libraryTexture(key);
			observedTexture(key);
			categoryByLabel.set(categoryKey, category);
			categoryTarget.category = category;
			textureSource("library");
		};
		const setUrlTexture = (url) => {
			const target = textureUrlByLabel.get(uniformName) ?? { url };
			target.url = url;
			textureUrlByLabel.set(uniformName, target);
			prop.value = url;
			textureSource("url");
		};
		const setLibraryActionTexture = (key) => {
			if (key === "webcam") {
				prop.value = key;
				textureSource("webcam");
			} else setLibraryTexture(key);
		};
		let changed = audioSettingsChanges.delete(originalProp);
		if (!selector.audio) {
			GUI.BeginGroup("category_file_row", "div.row.category_file_row");
			changed = GUI.SelectInput(categoryTarget, "category", categoryOptions());
			if (changed && categoryTarget.category !== currentCategory) {
				categoryByLabel.set(categoryKey, categoryTarget.category);
				const nextKeys = categoryTarget.category === "all" ? allKeys : categoryTarget.category === "default" ? [allKeys[0]] : categories[categoryTarget.category] ?? [];
				if (nextKeys.length && !nextKeys.includes(libraryTexture())) {
					libraryTexture(nextKeys[0]);
					changed = true;
				}
			}
			const fileKeys = categoryTarget.category === "all" ? allKeys : categoryTarget.category === "default" ? [allKeys[0]] : categories[categoryTarget.category] ?? [];
			const fileChanged = GUI.SelectInput(libraryTexture, labelKey, textureOptions(`files:${categoryTarget.category}`, fileKeys, textureFilename));
			if (fileChanged || changed) {
				textureSource("library");
				prop.value = libraryTexture();
				observedTexture(prop.value);
			}
			changed = fileChanged || changed;
			const requestedTexture = textureLibrarySelectionRequests.get(uniformName);
			if (requestedTexture) {
				textureLibrarySelectionRequests.delete(uniformName);
				setLibraryTexture(requestedTexture);
				setBrowserOpen(false);
				changed = true;
			}
			GUI.EndGroup();
		}
		GUI.BeginGroup("texture_actions", "div.row.texture_actions");
		if (GUI.ToggleButtonInput("<{menu}>", browserOpen)) setBrowserOpen(browserOpen());
		if (selector.audio && GUI.ButtonInput("<span class=\"icon-label\" data-icon=\"symbol gear settings preferences\"></span>::[title=Audio settings][aria-label=Audio settings]")) {
			setBrowserOpen(false);
			openAudioSettingsPopup(uniformName, () => audioSettings(originalProp.value), (settings) => {
				originalProp.value = settings;
				audioSettingsChanges.add(originalProp);
				GUI.requestRender();
			}, true);
		}
		if (!selector.audio) {
			const actionSource = textureSource();
			const recentUrls = getRecentTextureUrls();
			const actionsDisabled = actionSource === "webcam" || actionSource === "upload" || actionSource === "url" && recentUrls.length === 0;
			if (GUI.ButtonInput(actionsDisabled ? "<{chevronLeft}>::[disabled]" : "<{chevronLeft}>")) {
				if (actionSource === "url") setUrlTexture(stepKeyFrom(recentUrls, prop.value, -1));
				else setLibraryActionTexture(stepKey(prop.value, -1));
				changed = true;
			}
			if (GUI.ButtonInput(actionsDisabled ? "<{chevronRight}>::[disabled]" : "<{chevronRight}>")) {
				if (actionSource === "url") setUrlTexture(stepKeyFrom(recentUrls, prop.value, 1));
				else setLibraryActionTexture(stepKey(prop.value, 1));
				changed = true;
			}
			if (GUI.ButtonInput(actionsDisabled ? "R::[disabled]" : "R")) {
				if (actionSource === "url") setUrlTexture(recentUrls[Math.random() * recentUrls.length | 0]);
				else {
					const key = allKeys[Math.random() * allKeys.length | 0];
					if (key) setLibraryActionTexture(key);
				}
				changed = true;
			}
		}
		GUI.EndGroup();
		GUI.EndGroup();
		GUI.BeginGroup("texture_preview", "div.texture_preview");
		if (GUI.ButtonInput(selector.preview(uniformName, prop.value))) setBrowserOpen(!browserOpen(), true);
		GUI.EndGroup();
		GUI.EndGroup();
		if (browserOpen()) {
			let selectUrlInput = false;
			GUI.BeginGroup("texture_browser", "div.col.texture_browser");
			GUI.BeginGroup("texture_source_header", "div.row.texture_source_header");
			GUI.BeginToggleGroup("texture_sources", textureSource);
			if (GUI.ToggleButtonInput("library::\"<span class='texture-source-icon' data-icon='symbol thumbnails'></span>Library\".texture_source_button")) {
				textureSource("library");
				recentUrlsOpen(false);
				prop.value = selector.audio ? "" : libraryTexture();
				observedTexture(prop.value);
				changed = true;
			}
			if (GUI.ToggleButtonInput(`${selector.liveSource}::"<span class='texture-source-icon' data-icon='${selector.liveIcon}'></span>${selector.liveLabel}".texture_source_button`)) {
				textureSource(selector.liveSource);
				recentUrlsOpen(false);
			}
			if (GUI.ToggleButtonInput("url::\"<span class='texture-source-icon' data-icon='symbol bang exclamation point punctuation'></span>URL\".texture_source_button")) {
				textureSource("url");
				recentUrlsOpen(false);
				selectUrlInput = true;
				const target = textureUrlByLabel.get(uniformName);
				if (target?.url.trim()) prop.value = target.url.trim();
				changed = true;
			}
			GUI.EndToggleGroup();
			GUI.EndGroup();
			if (selector.audio && textureSource() === "library") GUI.Html("div.texture_source_prompt", "No audio files in the library yet.");
			else if (textureSource() === "library") {
				const mousePreview = GUI.Ref("@texture_mouse_preview", mousePreviewEnabled);
				GUI.BeginGroup("texture_preview_setting", "div.row.texture_preview_setting");
				if (GUI.ToggleButtonInput("<span class=\"icon\" data-icon=\"symbol eye\"></span><span>mouse preview</span>", mousePreview)) {
					mousePreviewEnabled = mousePreview();
					localStorage.setItem(mousePreviewStorageKey, String(mousePreviewEnabled));
					if (!mousePreviewEnabled) updateTexturePreview(null);
				}
				GUI.EndGroup();
				GUI.BeginGroup("texture_library", "div.col.texture_library");
				for (const group of textureGroups) {
					GUI.BeginGroup(`texture_category_${group.category}`, "section.col.texture_category");
					GUI.Html("h3.texture_category_heading", group.category);
					GUI.BeginGroup(`texture_grid_${group.category}`, "div.texture_library_grid");
					for (const key of group.keys) if (GUI.ButtonInput(`<img src="${previewUrl(key)}" alt="${textureFilename(key)}" data-texture-preview-uniform="${uniformName}" data-texture-key="${key}" data-selected="${key === prop.value}" loading="lazy" decoding="async">`)) {
						setLibraryTexture(key);
						setBrowserOpen(false);
						changed = true;
					}
					GUI.EndGroup();
					GUI.EndGroup();
				}
				GUI.EndGroup();
			} else if (textureSource() === "url") {
				const urlTarget = textureUrlByLabel.get(uniformName) ?? { url: isTextureUrl(prop.value) && prop.value !== previewUrl("default/yellow.png") ? prop.value : "" };
				textureUrlByLabel.set(uniformName, urlTarget);
				GUI.BeginGroup("texture_url_area", "div.col.texture_url_area");
				GUI.BeginGroup("texture_url_controls", "div.row.texture_url_controls");
				GUI.TextInput(urlTarget, "url::.width_full");
				const urlInput = (document.querySelector(`[data-texture-selector-uniform="${CSS.escape(uniformName)}"]`)?.closest(".texture_picker"))?.querySelector(".texture_url_controls input");
				if (urlInput) urlInput.onclick = () => urlInput.select();
				if (selectUrlInput) requestAnimationFrame(() => {
					urlInput?.focus();
					urlInput?.select();
				});
				const commitUrl = textureUrlCommitRequests.delete(uniformName);
				const refreshUrl = GUI.ButtonInput("<{restart}>refresh");
				if (!selector.audio) GUI.ToggleButtonInput("recent", recentUrlsOpen);
				if ((commitUrl || refreshUrl) && urlTarget.url.trim()) {
					const url = urlTarget.url.trim();
					if (!isTextureUrl(url)) setTextureUrlFailure(uniformName, url);
					else {
						if (refreshUrl || !selector.audio && prop.value === url) requestTextureUrlRefresh(uniformName);
						prop.value = url;
						changed = true;
					}
				}
				GUI.EndGroup();
				if (selector.audio && audioSourceStatus(uniformName)) GUI.Html("div.texture_source_prompt", audioSourceStatus(uniformName));
				if (getTextureUrlFailure(uniformName) === urlTarget.url.trim()) GUI.Html("div.texture_url_error", "The URL could not be loaded.");
				if (!selector.audio && recentUrlsOpen()) {
					GUI.BeginGroup("texture_recent_list", "div.col.texture_recent_list");
					const recentUrls = getRecentTextureUrls();
					if (!recentUrls.length) GUI.Html("div.texture_recent_empty", "No recent URLs");
					for (const [index, url] of recentUrls.entries()) {
						GUI.BeginGroup(`texture_recent_row_${index}`, "div.row.texture_recent_row");
						const filename = textureUrlFilename(url);
						const selectedRecent = GUI.ButtonInput(`recent_${index}::"${escapeAttribute(filename)}".texture_recent_choice`);
						if (/\.gif(?:$|[?#])/i.test(url)) {
							const recentChoice = document.querySelectorAll(".texture_recent_list .texture_recent_choice")[index];
							if (recentChoice && !recentChoice.querySelector("img")) {
								const thumbnail = document.createElement("img");
								thumbnail.src = url;
								thumbnail.alt = "";
								thumbnail.loading = "lazy";
								recentChoice.prepend(thumbnail);
							}
						}
						if (selectedRecent) {
							urlTarget.url = url;
							if (prop.value === url) requestTextureUrlRefresh(uniformName);
							prop.value = url;
							recentUrlsOpen(false);
							changed = true;
						}
						if (GUI.ButtonInput("<{close}>")) forgetRecentTextureUrl(url);
						GUI.EndGroup();
					}
					GUI.EndGroup();
				}
				GUI.EndGroup();
			} else if (textureSource() === "upload") {
				GUI.BeginGroup("texture_upload_area", "div.col.texture_upload_area");
				GUI.Html("div.texture_source_prompt", "drag an image here");
				GUI.ButtonInput("upload");
				GUI.EndGroup();
			} else if (textureSource() === selector.liveSource) {
				setTexturePreviewOverride(uniformName);
				if (prop.value !== selector.liveSource) {
					prop.value = selector.liveSource;
					changed = true;
				}
				GUI.BeginGroup("texture_webcam_area", "div.col.texture_webcam_area");
				GUI.Html("div.texture_source_prompt", "");
				if (GUI.ButtonInput(`Ask for ${selector.liveLabel.toLowerCase()}`)) selector.activate(uniformName);
				if (selector.audio && getTextureUrlFailure(uniformName) === selector.liveSource) GUI.Html("div.texture_url_error", "Microphone unavailable. Check browser permissions and try again.");
				GUI.EndGroup();
			}
			GUI.EndGroup();
			if (textureSource() === "library" && libraryScrollRequests.delete(uniformName)) requestAnimationFrame(() => {
				document.querySelector(`img[data-texture-preview-uniform="${CSS.escape(uniformName)}"][data-selected="true"]`)?.scrollIntoView({
					block: "center",
					inline: "nearest"
				});
			});
		}
		if (browserOpen()) textureBrowserClosers.set(uniformName, () => setBrowserOpen(false));
		else textureBrowserClosers.delete(uniformName);
		GUI.EndGroup();
		GUI.PopId();
		return changed;
	});
}
registerMediaSelector("Texture", textureSelector);
registerMediaSelector("AudioTexture", audioSelector);
registerColorPicker();
//#endregion
//#region src/shaderlibrary/UniformParser.ts
var AXES = [
	"x",
	"y",
	"z",
	"w"
];
var KEY_CACHE = /* @__PURE__ */ new WeakMap();
/**
* The tweak-group key(s) for a uniform, computed once and cached per meta. The
* per-frame apply paths ({@link ShaderCanvas.applyTweaks},
* {@link Tweakable.applyUniforms}) call this instead of rebuilding
* `folder / name` (and `.x/.y/.z/.w`) strings every frame. `folder`/`name` are
* fixed once a meta is parsed, so the keys never go stale.
*/
function uniformKeys(m) {
	let keys = KEY_CACHE.get(m);
	if (keys) return keys;
	const base = `${m.folder} / ${m.name}`;
	const axes = [];
	if (m.components > 1 && !m.isColor) for (let i = 0; i < m.components; i++) axes.push(`${base}.${AXES[i]}`);
	keys = {
		base,
		axes
	};
	KEY_CACHE.set(m, keys);
	return keys;
}
/**
* Whether a tweak group actually holds this uniform yet.
*
* The parser and the group are both rebuilt from the shader source, but not at
* the same moment: the parser re-reads it as soon as it compiles, while the
* group is re-registered from {@link UniformParser.schema} a beat later. In
* between — every recompile, and continuously while the code editor's scrubber
* is compiling preview sources — `metas` can name a uniform the group has never
* been given. Reading one goes through the group's `get()`, which dereferences
* a `nameSpace` entry that isn't there and throws.
*
* A vecN registers one entry per component and none for the vector itself, so
* its base key is never present; probe its first axis instead.
*/
function groupHasUniform(group, m) {
	const { base, axes } = uniformKeys(m);
	const probe = m.isColor || m.components === 1 ? base : axes[0];
	return group.nameSpace[probe] !== void 0;
}
/**
* Built-in uniforms driven by the engine, never exposed as controls.
*
* Ordered rather than sorted: this is also the order the Debug tab lists them
* in, and the related ones (mouse with its button, each finger next to its
* drag) read better together than alphabetically.
*/
var BUILTIN_UNIFORMS = [
	"u_time",
	"u_duration",
	"u_resolution",
	"u_aspect",
	"u_pixelScale",
	"u_mouse",
	"u_mouseButton",
	"u_keyboard",
	"u_mouseButtons",
	"u_drag",
	"u_scroll",
	"u_zoom_towards_mouse",
	"u_cameraOffset",
	"u_sky1",
	"u_previous_frame",
	"u_audio_all",
	"u_audio_ch1",
	"u_audio_ch2",
	"u_audio_ch3"
];
var BUILTINS = new Set(BUILTIN_UNIFORMS);
function componentCount(type) {
	return type === "vec2" ? 2 : type === "vec3" ? 3 : type === "vec4" ? 4 : 1;
}
function isColorUniform(name, type) {
	return (type === "vec3" || type === "vec4") && name.toLowerCase().includes("col");
}
/**
* Parses a shader's `uniform` declarations into {@link UniformMeta} /
* {@link TextureMeta} and turns them into a folder-nested {@link TweakSchema}.
* Parsing only — applying values to the shader is {@link ShaderCanvas.applyTweaks},
* which reads the tweak group (the single source of truth) using this metadata.
*
* Range/default/folder authoring stays in the shader source:
*   `uniform float u_x;   // 0.7 [0, 2]`
*   `uniform vec3 u_pos;  // (1, 1, 1) [-10, 10]`  inside `// folder name` … `// endfolder`
*/
var UniformParser = class UniformParser {
	/** Folder for uniforms declared outside any `// folder` marker. */
	static DEFAULT_FOLDER = "Uniforms";
	/** Folder runtime uniforms default to — never rendered (kept out of the panel
	*  schema), so their group keys stay hidden. */
	static RUNTIME_FOLDER = "Runtime";
	metas = [];
	textures = [];
	dynamic = [];
	debugFunctions = [];
	constructor(source) {
		this.parse(source);
	}
	/**
	* Add a uniform programmatically, exactly as if it had been parsed from a
	* shader `uniform` declaration. Called by core from an experiment's queued
	* {@link Experiment.addUniform} specs before {@link schema} is built, so the
	* uniform shows up in the panel, is pushed to the shader by
	* {@link ShaderCanvas.applyTweaks}, forwarded to tweakables by
	* {@link Experiment.syncUniforms}, and readable from the tweak group — with a
	* single declaration in the sketch. No-op if a uniform of that name already
	* exists (a real shader declaration wins).
	*/
	addUniform(spec) {
		if (this.metas.some((m) => m.name === spec.name)) return;
		const type = spec.type ?? "float";
		const components = componentCount(type);
		const def = Array.isArray(spec.default) ? spec.default.slice(0, components) : Array(components).fill(spec.default ?? 0);
		while (def.length < components) def.push(0);
		this.metas.push({
			name: spec.name,
			type,
			components,
			defaultValue: def,
			min: spec.min ?? 0,
			max: spec.max ?? 1,
			folder: spec.folder ?? (spec.runtime ? UniformParser.RUNTIME_FOLDER : UniformParser.DEFAULT_FOLDER),
			isColor: spec.isColor ?? isColorUniform(spec.name, type),
			runtime: spec.runtime
		});
	}
	/** Runtime uniforms (added via {@link Experiment.addUniform*} with `runtime`):
	*  in the group and pushed everywhere, but not panel/preset state. */
	runtimeMetas() {
		return this.metas.filter((m) => m.runtime);
	}
	isColorPicker(m) {
		return m.isColor && (m.components === 3 || m.components === 4);
	}
	/** Build the nested schema an experiment returns from `tweaks()`. */
	schema() {
		const out = {};
		const folderOf = (name) => out[name] ??= {};
		for (const m of this.metas) {
			if (m.runtime) continue;
			const folder = folderOf(m.folder);
			if (this.isColorPicker(m)) folder[m.name] = Color(m.defaultValue);
			else if (m.components === 1) folder[m.name] = m.type === "int" ? Int(m.defaultValue[0], m.min, m.max) : Float(m.defaultValue[0], m.min, m.max);
			else for (let i = 0; i < m.components; i++) folder[`${m.name}.${AXES[i]}`] = Float(m.defaultValue[i] ?? 0, m.min, m.max);
		}
		for (const t of this.textures) folderOf(t.folder)[t.name] = t.name.startsWith("u_audio_") ? AudioTexture(t.defaultKey ?? "") : Texture(t.defaultKey ?? "default/yellow.png");
		return out;
	}
	folderMarkers = [];
	parse(source) {
		const scanned = scanShaderComments(source);
		this.parseFolderMarkers(scanned.lineComments);
		for (const declaration of scanUniformDeclarations(source, scanned)) {
			const { name, type, start, comment = "" } = declaration;
			if (declaration.array || BUILTINS.has(name)) continue;
			const folder = this.charToFolder(start) ?? UniformParser.DEFAULT_FOLDER;
			const isDynamic = /no-?edit/.test(comment);
			if (type === "sampler2D") {
				if (isDynamic || name.startsWith("u_pass_")) continue;
				const defaultMatch = comment.match(new RegExp(`//\\s*(${WEBCAM_TEXTURE_KEY}|[\\w][\\w./-]*\\.\\w+)`));
				this.textures.push({
					name,
					folder,
					defaultKey: defaultMatch?.[1]
				});
				continue;
			}
			if (type !== "float" && type !== "int" && type !== "vec2" && type !== "vec3" && type !== "vec4") continue;
			const annotation = comment.match(/^\/\/\s*\(?([\d.,\s-]+)?\)?\s*(?:\[([\d.-]+)\s*,\s*([\d.-]+)\s*\])?/);
			const numComps = componentCount(type);
			const min = annotation?.[2] !== void 0 ? parseFloat(annotation[2]) : 0;
			const max = annotation?.[3] !== void 0 ? parseFloat(annotation[3]) : 1;
			const annotated = annotation?.[1] !== void 0 || annotation?.[2] !== void 0;
			let defaultValue;
			if (annotation?.[1]) {
				const parts = annotation[1].split(",").map((s) => parseFloat(s.trim()));
				defaultValue = parts.length >= numComps ? parts.slice(0, numComps) : Array(numComps).fill(parts[0] ?? 0);
			} else defaultValue = Array(numComps).fill(0);
			const meta = {
				name,
				type,
				components: numComps,
				defaultValue,
				min,
				max,
				folder,
				isColor: isColorUniform(name, type),
				annotated
			};
			if (isDynamic) {
				this.dynamic.push({
					...meta,
					plot: comment.includes("plot")
				});
				continue;
			}
			this.metas.push(meta);
		}
		this.parseDebugFunctions(source);
	}
	parseDebugFunctions(source) {
		const regex = /(\w+\s+\w+\s*\([^)]*\))\s*\/\/\s*debug\s*(?:[\r\n{])/gm;
		let m;
		while ((m = regex.exec(source)) !== null) {
			const name = m[1].match(/\w+(?=\s*\()/)?.[0] ?? "";
			if (name && !this.debugFunctions.some((f) => f.name === name)) this.debugFunctions.push({
				name,
				signature: m[1]
			});
		}
	}
	parseFolderMarkers(comments) {
		this.folderMarkers = [];
		for (const [index, comment] of comments) {
			const marker = comment.match(/^\/\/\s*(?:folder\s+(\S+)|endfolder\b)/);
			if (marker) this.folderMarkers.push({
				index,
				label: marker[1] ?? null
			});
		}
	}
	charToFolder(charIndex) {
		let current = null;
		for (const marker of this.folderMarkers) {
			if (marker.index > charIndex) break;
			current = marker.label;
		}
		return current;
	}
};
//#endregion
//#region src/shaderlibrary/masterVolume.ts
function setupMasterVolume(button) {
	configureMasterVolume(button, {
		audioMuted,
		audioVolume,
		masterChanges,
		setAudioMuted,
		setAudioVolume
	});
}
function configureMasterVolume(button, audio) {
	const control = document.createElement("span");
	control.className = "master-volume";
	button.replaceWith(control);
	const popup = document.createElement("div");
	popup.className = "master-volume-popup";
	popup.popover = "manual";
	const volume = document.createElement("input");
	volume.type = "range";
	volume.min = "0";
	volume.max = "100";
	volume.setAttribute("aria-label", "Master volume");
	volume.setAttribute("aria-orientation", "vertical");
	popup.append(volume);
	control.append(button, popup);
	const icon = button.querySelector("span");
	const sync = () => {
		const muted = audio.audioMuted();
		button.title = muted ? "Unmute audio" : "Mute audio";
		button.setAttribute("aria-label", button.title);
		button.setAttribute("aria-pressed", String(muted));
		icon.dataset.icon = !muted && audio.audioVolume() === 0 ? "symbol audio sound volume music down" : "symbol audio sound volume music";
		volume.value = muted ? "0" : String(Math.round(audio.audioVolume() * 100));
	};
	sync();
	audio.masterChanges.addEventListener("change", sync);
	window.addEventListener("pagehide", (event) => {
		if (!event.persisted) audio.masterChanges.removeEventListener("change", sync);
	});
	const show = () => popup.showPopover();
	control.addEventListener("pointerenter", show);
	control.addEventListener("focusin", show);
	control.addEventListener("pointerleave", () => {
		if (document.activeElement !== volume) popup.hidePopover();
	});
	control.addEventListener("focusout", (event) => {
		if (!control.contains(event.relatedTarget) && !control.matches(":hover")) popup.hidePopover();
	});
	control.addEventListener("keydown", (event) => {
		if (event.key !== "Escape" || !popup.matches(":popover-open")) return;
		event.stopPropagation();
		button.focus();
		popup.hidePopover();
	});
	button.addEventListener("click", () => {
		audio.setAudioMuted(!audio.audioMuted());
		show();
	});
	volume.addEventListener("input", () => audio.setAudioVolume(volume.valueAsNumber / 100));
}
//#endregion
export { Int as C, isShowcasePlaybackSlug as E, Float as S, syncTweaks as T, createSketchMetadataSettings as _, groupHasUniform as a, GUI as b, createAudioSelector as c, confirmUnsavedChanges as d, showDetailsPopup as f, scanUniformDeclarations as g, removeUniformDeclarations as h, UniformParser as i, closePopupOnBackdrop as l, setOnColorEdit as m, setupMasterVolume as n, uniformKeys as o, Color as p, BUILTIN_UNIFORMS as r, Webcam as s, configureMasterVolume as t, confirmPopup as u, normalizeSketchPlayback as v, createTweaks as w, Bool as x, sketchPlaybackFade as y };
