import { n as __exportAll } from "./rolldown-runtime-DC62tzP2.js";
//#region src/shaderlibrary/utils/recentUrls.ts
function createRecentUrls(storageKey, limit = 25) {
	let urls = [];
	try {
		const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
		if (Array.isArray(stored)) urls = stored.filter((url) => typeof url === "string" && /^https?:\/\//i.test(url)).slice(0, limit);
	} catch {}
	const save = () => {
		try {
			localStorage.setItem(storageKey, JSON.stringify(urls));
		} catch {}
	};
	return {
		get: () => urls,
		remember(url) {
			if (!/^https?:\/\//i.test(url)) return;
			urls = [url, ...urls.filter((recent) => recent !== url)].slice(0, limit);
			save();
		},
		forget(url) {
			urls = urls.filter((recent) => recent !== url);
			save();
		}
	};
}
var shaderlibrary_assets_default = {
	id: "fernantastic-public",
	baseUrl: "/api/assets/v1",
	"public": true,
	generated: "2026-08-07T15:12:53.888Z",
	packs: {
		"effecttexturemaker": {
			"keyspace": "gradients",
			"title": "EffectTextureMaker output",
			"author": "Fernando Ramallo (generated with EffectTextureMaker)",
			"url": "https://mebiusbox.github.io/contents/EffectTextureMaker/",
			"license": "CC0-1.0",
			"tags": ["gradient"]
		},
		"effecttexturemaker-sprites": {
			"keyspace": "sprites",
			"title": "EffectTextureMaker output",
			"author": "Fernando Ramallo (generated with EffectTextureMaker)",
			"url": "https://mebiusbox.github.io/contents/EffectTextureMaker/",
			"license": "CC0-1.0",
			"tags": ["sprite"]
		},
		"fernantastic-gui": {
			"keyspace": "gui",
			"title": "GUI elements",
			"author": "Fernando Ramallo",
			"url": "",
			"license": "CC0-1.0",
			"tags": ["gui"]
		},
		"fernantastic-math": {
			"keyspace": "math",
			"title": "Math / dither matrices",
			"author": "Fernando Ramallo",
			"url": "",
			"license": "CC0-1.0",
			"tags": ["math"]
		},
		"luke-generic-textures": {
			"keyspace": "lukesgenerictextures",
			"title": "Luke's Generic Textures",
			"author": "Luke Vincent (photos by Luke Vincent and Tiana Young)",
			"url": "https://lukewasthefish.itch.io/lukes-generic-textures",
			"license": "CC0-1.0",
			"tags": ["texture", "photo"]
		},
		"novashader": {
			"keyspace": "color",
			"title": "NOVA Shader sample textures",
			"author": "CyberAgent, Inc.",
			"url": "https://github.com/CyberAgentGameEntertainment/NovaShader",
			"license": "MIT",
			"tags": ["color", "vfx"],
			"requiresNotice": "MIT License, Copyright 2021 CyberAgent, Inc."
		},
		"polyhaven": {
			"keyspace": "hdr",
			"title": "Environment maps",
			"author": "Poly Haven",
			"url": "https://polyhaven.com/hdris",
			"license": "CC0-1.0",
			"tags": ["hdri", "environment"]
		},
		"queerspace": {
			"keyspace": "sprites",
			"title": "QueerSpace SDF stars",
			"author": "Fernando Ramallo",
			"url": "",
			"license": "CC0-1.0",
			"tags": ["sprite", "star"]
		},
		"screamingbrain-noise": {
			"keyspace": "noise",
			"title": "Noise Texture Pack (768 textures, 18 categories)",
			"author": "Screaming Brain Studios",
			"url": "https://opengameart.org/content/700-noise-textures",
			"license": "CC0-1.0",
			"tags": ["noise"]
		}
	},
	assets: /* @__PURE__ */ JSON.parse("{\"gradients/blob.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"b46849202f3845ff\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/blob.webp\"}]}},\"gradients/gradient-noise_x.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"aa2bd7b4cbd58099\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient-noise_x.webp\"}]}},\"gradients/gradient_box_1.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"9aa491857434c5b8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_box_1.webp\"}]}},\"gradients/gradient_circle.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"3ced2acc16854d7e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_circle.webp\"}]}},\"gradients/gradient_mirror.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"18809e17e84d80b7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_mirror.webp\"}]}},\"gradients/gradient_radial.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"4e45b6f1e7886619\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_radial.webp\"}]}},\"gradients/gradient_x.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"7369164bdf9fe639\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_x.webp\"}]}},\"gradients/gradient_x_noisy-blurry.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"ae4d559d25f1f7ce\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_x_noisy-blurry.webp\"}]}},\"gradients/gradient_x_noisy.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"f8f03bc04a2924d4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/gradient_x_noisy.webp\"}]}},\"gradients/trail_flare1.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"4daf1d81524f6fd6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/trail_flare1.webp\"}]}},\"gradients/trail_flare2.png\":{\"pack\":\"effecttexturemaker\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":false,\"master\":true,\"sha256\":\"812af7a5b11dd398\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker/trail_flare2.webp\"}]}},\"sprites/bokeh.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"f8b67d5a5b2c50f4\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/bokeh@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/bokeh@512.webp\"}]}},\"sprites/flare_mid.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"ce155a2c86b183da\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/flare_mid@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/flare_mid@512.webp\"}]}},\"sprites/flare_mid2.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"62cd94faaa99e969\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/flare_mid2@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/flare_mid2@512.webp\"}]}},\"sprites/flare_small.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"2e8de2ff893ff0a1\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/flare_small@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/flare_small@512.webp\"}]}},\"sprites/sprite_glow_big.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"d5800b9b8b5aac9f\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/sprite_glow_big@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/sprite_glow_big@512.webp\"}]}},\"sprites/sprite_glow_mid.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"e968761ea63559f2\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/sprite_glow_mid@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/sprite_glow_mid@512.webp\"}]}},\"sprites/sprite_glow_small.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"b13047da3aadeb2f\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/sprite_glow_small@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/sprite_glow_small@512.webp\"}]}},\"sprites/sprite_glow_smaller.png\":{\"pack\":\"effecttexturemaker-sprites\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"8c0f4658c90e9456\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/effecttexturemaker-sprites/sprite_glow_smaller@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/effecttexturemaker-sprites/sprite_glow_smaller@512.webp\"}]}},\"gui/touch-outline.png\":{\"pack\":\"fernantastic-gui\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"db618c5fdafc0e32\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/fernantastic-gui/touch-outline.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/fernantastic-gui/touch-outline.webp\"}]}},\"math/BayerDither4x4.png\":{\"pack\":\"fernantastic-math\",\"w\":4,\"h\":4,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e7724faa3196a7fa\",\"variants\":{\"webp\":[{\"w\":4,\"path\":\"webp/fernantastic-math/BayerDither4x4.webp\"}]}},\"math/BayerDither8x8.png\":{\"pack\":\"fernantastic-math\",\"w\":8,\"h\":8,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"dc56831cfd1f909c\",\"variants\":{\"webp\":[{\"w\":8,\"path\":\"webp/fernantastic-math/BayerDither8x8.webp\"}]}},\"lukesgenerictextures/asphalt.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"60e59d123eb1e62c\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/asphalt@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/asphalt@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/asphalt@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/asphalt@512.webp\"}]}},\"lukesgenerictextures/bark_seamless.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"cb5bf5411f31d53a\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/bark_seamless@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/bark_seamless@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/bark_seamless@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/bark_seamless@512.webp\"}]}},\"lukesgenerictextures/bark_seamless_2.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"15c81fb8cd9ab650\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/bark_seamless_2@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/bark_seamless_2@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/bark_seamless_2@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/bark_seamless_2@512.webp\"}]}},\"lukesgenerictextures/bark_wood_orange.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"89d4ab0128bb13ca\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/bark_wood_orange@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/bark_wood_orange@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/bark_wood_orange@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/bark_wood_orange@512.webp\"}]}},\"lukesgenerictextures/bathroom_tile.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"b1ea85d351f6538f\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/bathroom_tile@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/bathroom_tile@512.webp\"}]}},\"lukesgenerictextures/brick_bumps.png\":{\"pack\":\"luke-generic-textures\",\"w\":1196,\"h\":738,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"8abf740ce7d37da0\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/brick_bumps@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/brick_bumps@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/brick_bumps@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/brick_bumps@512.webp\"}]}},\"lukesgenerictextures/brick_creative.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"b2fdfbdb0faae5e7\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/brick_creative@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/brick_creative@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/brick_creative@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/brick_creative@512.webp\"}]}},\"lukesgenerictextures/bumpy_sidewalk_thing.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"6d1116766493a498\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/bumpy_sidewalk_thing@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/bumpy_sidewalk_thing@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/bumpy_sidewalk_thing@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/bumpy_sidewalk_thing@512.webp\"}]}},\"lukesgenerictextures/candy_1.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"de7a5d675f274182\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/candy_1@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/candy_1@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/candy_1@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/candy_1@512.webp\"}]}},\"lukesgenerictextures/candy_2.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"f0fb2664b1c8ec07\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/candy_2@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/candy_2@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/candy_2@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/candy_2@512.webp\"}]}},\"lukesgenerictextures/carpet_lemon.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ac7f76183eb30803\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/carpet_lemon@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/carpet_lemon@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/carpet_lemon@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/carpet_lemon@512.webp\"}]}},\"lukesgenerictextures/carpet_moon.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"677c3f2732a0becf\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/carpet_moon@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/carpet_moon@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/carpet_moon@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/carpet_moon@512.webp\"}]}},\"lukesgenerictextures/carpet_salmon.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"68a84b841bf8190f\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/carpet_salmon@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/carpet_salmon@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/carpet_salmon@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/carpet_salmon@512.webp\"}]}},\"lukesgenerictextures/carpet_tan.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"88f0394f84c57d66\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/carpet_tan@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/carpet_tan@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/carpet_tan@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/carpet_tan@512.webp\"}]}},\"lukesgenerictextures/clouds.png\":{\"pack\":\"luke-generic-textures\",\"w\":2930,\"h\":2930,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"45611968e94c8037\",\"variants\":{\"avif\":[{\"w\":2048,\"path\":\"avif/luke-generic-textures/clouds@2048.avif\"},{\"w\":1024,\"path\":\"avif/luke-generic-textures/clouds@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/clouds@512.avif\"}],\"webp\":[{\"w\":2048,\"path\":\"webp/luke-generic-textures/clouds@2048.webp\"},{\"w\":1024,\"path\":\"webp/luke-generic-textures/clouds@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/clouds@512.webp\"}]}},\"lukesgenerictextures/clouds_night.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"2add3382a9163cf0\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/clouds_night@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/clouds_night@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/clouds_night@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/clouds_night@512.webp\"}]}},\"lukesgenerictextures/concrete_crisscross_seam.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1365,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"af1b49d72b17f96f\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/concrete_crisscross_seam@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/concrete_crisscross_seam@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/concrete_crisscross_seam@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/concrete_crisscross_seam@512.webp\"}]}},\"lukesgenerictextures/concrete_lines.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"18062c9abfbd983b\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/concrete_lines@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/concrete_lines@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/concrete_lines@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/concrete_lines@512.webp\"}]}},\"lukesgenerictextures/concrete_packed.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ddcdf7bfc7f96390\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/concrete_packed@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/concrete_packed@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/concrete_packed@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/concrete_packed@512.webp\"}]}},\"lukesgenerictextures/concrete_painted_crisscross.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"dd3a45fa6fa34bdb\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/concrete_painted_crisscross@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/concrete_painted_crisscross@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/concrete_painted_crisscross@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/concrete_painted_crisscross@512.webp\"}]}},\"lukesgenerictextures/concrete_splotchy.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ea49da474180e774\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/concrete_splotchy@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/concrete_splotchy@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/concrete_splotchy@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/concrete_splotchy@512.webp\"}]}},\"lukesgenerictextures/concrete_trim.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":755,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"976a4bb0770b893a\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/concrete_trim@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/concrete_trim@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/concrete_trim@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/concrete_trim@512.webp\"}]}},\"lukesgenerictextures/dark_stone.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"5d5fbb0d3dd5c9fa\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/dark_stone@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/dark_stone@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/dark_stone@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/dark_stone@512.webp\"}]}},\"lukesgenerictextures/dirty_metal_door.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"46c7cc46ad02e1aa\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/dirty_metal_door@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/dirty_metal_door@512.webp\"}]}},\"lukesgenerictextures/error_message.png\":{\"pack\":\"luke-generic-textures\",\"w\":256,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"193c36517a68d735\",\"variants\":{\"avif\":[{\"w\":256,\"path\":\"avif/luke-generic-textures/error_message.avif\"}],\"webp\":[{\"w\":256,\"path\":\"webp/luke-generic-textures/error_message.webp\"}]}},\"lukesgenerictextures/fall_leaves_gloomy.png\":{\"pack\":\"luke-generic-textures\",\"w\":2354,\"h\":2354,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ef1bcd7a6a1e337f\",\"variants\":{\"avif\":[{\"w\":2048,\"path\":\"avif/luke-generic-textures/fall_leaves_gloomy@2048.avif\"},{\"w\":1024,\"path\":\"avif/luke-generic-textures/fall_leaves_gloomy@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/fall_leaves_gloomy@512.avif\"}],\"webp\":[{\"w\":2048,\"path\":\"webp/luke-generic-textures/fall_leaves_gloomy@2048.webp\"},{\"w\":1024,\"path\":\"webp/luke-generic-textures/fall_leaves_gloomy@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/fall_leaves_gloomy@512.webp\"}]}},\"lukesgenerictextures/floral_carpet.png\":{\"pack\":\"luke-generic-textures\",\"w\":778,\"h\":782,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"34e4c5003241a8f2\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/floral_carpet@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/floral_carpet@512.webp\"}]}},\"lukesgenerictextures/flower_wall_statue.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"4e4f088b7caca89c\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/flower_wall_statue@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/flower_wall_statue@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/flower_wall_statue@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/flower_wall_statue@512.webp\"}]}},\"lukesgenerictextures/gem_pile.png\":{\"pack\":\"luke-generic-textures\",\"w\":768,\"h\":1024,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"c556828674367f90\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/gem_pile@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/gem_pile@512.webp\"}]}},\"lukesgenerictextures/generic_painted_concrete_wall.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"84caf64231a29372\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/generic_painted_concrete_wall@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/generic_painted_concrete_wall@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/generic_painted_concrete_wall@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/generic_painted_concrete_wall@512.webp\"}]}},\"lukesgenerictextures/glass_windows_glossy_small.png\":{\"pack\":\"luke-generic-textures\",\"w\":1017,\"h\":1005,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"88aeffb5b32267ce\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/glass_windows_glossy_small@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/glass_windows_glossy_small@512.webp\"}]}},\"lukesgenerictextures/gray_rocks.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"f257dcf25f35925d\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/gray_rocks@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/gray_rocks@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/gray_rocks@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/gray_rocks@512.webp\"}]}},\"lukesgenerictextures/green_glass_patterned_window.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"3b9d584b0cc956b3\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/green_glass_patterned_window@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/green_glass_patterned_window@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/green_glass_patterned_window@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/green_glass_patterned_window@512.webp\"}]}},\"lukesgenerictextures/green_metal_crystals.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"41f452979268ecd8\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/green_metal_crystals@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/green_metal_crystals@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/green_metal_crystals@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/green_metal_crystals@512.webp\"}]}},\"lukesgenerictextures/greenmarbling.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"0f7e60487d8a683e\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/greenmarbling@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/greenmarbling@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/greenmarbling@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/greenmarbling@512.webp\"}]}},\"lukesgenerictextures/ground_stone.png\":{\"pack\":\"luke-generic-textures\",\"w\":2790,\"h\":2790,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"198716b1e5f6ae9b\",\"variants\":{\"avif\":[{\"w\":2048,\"path\":\"avif/luke-generic-textures/ground_stone@2048.avif\"},{\"w\":1024,\"path\":\"avif/luke-generic-textures/ground_stone@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/ground_stone@512.avif\"}],\"webp\":[{\"w\":2048,\"path\":\"webp/luke-generic-textures/ground_stone@2048.webp\"},{\"w\":1024,\"path\":\"webp/luke-generic-textures/ground_stone@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/ground_stone@512.webp\"}]}},\"lukesgenerictextures/hedge.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"5f5ea7f202c1a18f\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/hedge@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/hedge@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/hedge@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/hedge@512.webp\"}]}},\"lukesgenerictextures/hex_tile_white.png\":{\"pack\":\"luke-generic-textures\",\"w\":412,\"h\":412,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"f37e320e716bfb11\",\"variants\":{\"avif\":[{\"w\":412,\"path\":\"avif/luke-generic-textures/hex_tile_white.avif\"}],\"webp\":[{\"w\":412,\"path\":\"webp/luke-generic-textures/hex_tile_white.webp\"}]}},\"lukesgenerictextures/light_bricks.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"067d1ede2abc158a\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/light_bricks@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/light_bricks@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/light_bricks@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/light_bricks@512.webp\"}]}},\"lukesgenerictextures/little_flower_grass.png\":{\"pack\":\"luke-generic-textures\",\"w\":1980,\"h\":1980,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"096071ec39453f55\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/little_flower_grass@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/little_flower_grass@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/little_flower_grass@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/little_flower_grass@512.webp\"}]}},\"lukesgenerictextures/little_flower_grass_2.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"1709e28d9515a43c\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/little_flower_grass_2@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/little_flower_grass_2@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/little_flower_grass_2@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/little_flower_grass_2@512.webp\"}]}},\"lukesgenerictextures/long_metal_grate.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":166,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"0a71ee39e9f218d0\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/long_metal_grate@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/long_metal_grate@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/long_metal_grate@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/long_metal_grate@512.webp\"}]}},\"lukesgenerictextures/low_painted_wall.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1365,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"28529a2e67af0381\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/low_painted_wall@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/low_painted_wall@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/low_painted_wall@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/low_painted_wall@512.webp\"}]}},\"lukesgenerictextures/marbe_jam.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"a8d329cbd6ef8b02\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/marbe_jam@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/marbe_jam@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/marbe_jam@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/marbe_jam@512.webp\"}]}},\"lukesgenerictextures/marble_black.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"d7c8f892618652be\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/marble_black@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/marble_black@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/marble_black@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/marble_black@512.webp\"}]}},\"lukesgenerictextures/marble_diamond_tile.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"037c467e64b721fc\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/marble_diamond_tile@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/marble_diamond_tile@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/marble_diamond_tile@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/marble_diamond_tile@512.webp\"}]}},\"lukesgenerictextures/marble_pillars_curvy.png\":{\"pack\":\"luke-generic-textures\",\"w\":1713,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"5bd6f8c9dee71293\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/marble_pillars_curvy@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/marble_pillars_curvy@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/marble_pillars_curvy@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/marble_pillars_curvy@512.webp\"}]}},\"lukesgenerictextures/marble_salsa.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"8c933f4dc0fa5038\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/marble_salsa@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/marble_salsa@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/marble_salsa@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/marble_salsa@512.webp\"}]}},\"lukesgenerictextures/marble_white.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"24b0663d60f47560\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/marble_white@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/marble_white@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/marble_white@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/marble_white@512.webp\"}]}},\"lukesgenerictextures/metal_bronze.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"c76652b16e791ce4\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_bronze@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_bronze@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_bronze@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_bronze@512.webp\"}]}},\"lukesgenerictextures/metal_bronze_seamless.png\":{\"pack\":\"luke-generic-textures\",\"w\":1035,\"h\":1035,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"fd8dac04a60d3412\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_bronze_seamless@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_bronze_seamless@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_bronze_seamless@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_bronze_seamless@512.webp\"}]}},\"lukesgenerictextures/metal_choco_star.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"80fff385627916e1\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_choco_star@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_choco_star@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_choco_star@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_choco_star@512.webp\"}]}},\"lukesgenerictextures/metal_crisscross.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"eebd0a53de92d55d\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_crisscross@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_crisscross@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_crisscross@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_crisscross@512.webp\"}]}},\"lukesgenerictextures/metal_crisscross_grate.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"a3d5090e9cd114bf\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_crisscross_grate@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_crisscross_grate@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_crisscross_grate@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_crisscross_grate@512.webp\"}]}},\"lukesgenerictextures/metal_floor_light.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"393041f1370bd30a\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_floor_light@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_floor_light@512.webp\"}]}},\"lukesgenerictextures/metal_sign_back.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":738,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"1d3508ce880278ec\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_sign_back@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_sign_back@512.webp\"}]}},\"lukesgenerictextures/metal_strange_markings.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ed778bb5e9908372\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_strange_markings@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_strange_markings@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_strange_markings@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_strange_markings@512.webp\"}]}},\"lukesgenerictextures/metal_strange_markings_not_seamless.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"60c004d097cc765f\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_strange_markings_not_seamless@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_strange_markings_not_seamless@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_strange_markings_not_seamless@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_strange_markings_not_seamless@512.webp\"}]}},\"lukesgenerictextures/metal_trim_pattern.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"7e9bf3e816624856\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_trim_pattern@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_trim_pattern@512.webp\"}]}},\"lukesgenerictextures/metal_water_lid.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"da1484a59d469706\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_water_lid@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_water_lid@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_water_lid@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_water_lid@512.webp\"}]}},\"lukesgenerictextures/metal_water_lid_2.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"38a5b67f34387c48\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_water_lid_2@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_water_lid_2@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_water_lid_2@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_water_lid_2@512.webp\"}]}},\"lukesgenerictextures/metal_waves.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"49093a7addbd53bd\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/metal_waves@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/metal_waves@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/metal_waves@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/metal_waves@512.webp\"}]}},\"lukesgenerictextures/no_parking_allowed.png\":{\"pack\":\"luke-generic-textures\",\"w\":847,\"h\":1265,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"645565d812d25bb4\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/no_parking_allowed@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/no_parking_allowed@512.webp\"}]}},\"lukesgenerictextures/ornate_concrete.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"15e128bc2adffe56\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/ornate_concrete@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/ornate_concrete@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/ornate_concrete@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/ornate_concrete@512.webp\"}]}},\"lukesgenerictextures/painted_wall.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"1f0639258afd8ec1\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/painted_wall@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/painted_wall@512.webp\"}]}},\"lukesgenerictextures/paved_brick_pattern.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"6c593e07141ca35a\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/paved_brick_pattern@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/paved_brick_pattern@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/paved_brick_pattern@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/paved_brick_pattern@512.webp\"}]}},\"lukesgenerictextures/piano_keys.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"23bd00423abb534b\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/piano_keys@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/piano_keys@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/piano_keys@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/piano_keys@512.webp\"}]}},\"lukesgenerictextures/plasterwall.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"18b24dc6697de732\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/plasterwall@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/plasterwall@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/plasterwall@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/plasterwall@512.webp\"}]}},\"lukesgenerictextures/pretty_patterned_tile.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"7dd454feb11d3f8b\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/pretty_patterned_tile@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/pretty_patterned_tile@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/pretty_patterned_tile@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/pretty_patterned_tile@512.webp\"}]}},\"lukesgenerictextures/rusty_metal_grate_squares.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"129ac31daa713467\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/rusty_metal_grate_squares@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/rusty_metal_grate_squares@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/rusty_metal_grate_squares@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/rusty_metal_grate_squares@512.webp\"}]}},\"lukesgenerictextures/seabed.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"07d4f155e0968020\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/seabed@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/seabed@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/seabed@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/seabed@512.webp\"}]}},\"lukesgenerictextures/shaded_grass.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"188db2c010ef1908\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/shaded_grass@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/shaded_grass@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/shaded_grass@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/shaded_grass@512.webp\"}]}},\"lukesgenerictextures/sign_with_tag.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":771,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"406e0554bd94bc78\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/sign_with_tag@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/sign_with_tag@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/sign_with_tag@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/sign_with_tag@512.webp\"}]}},\"lukesgenerictextures/skyscraper_vertical_concrete_stripes.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1332,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"4ce29f22bca94e3b\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/skyscraper_vertical_concrete_stripes@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/skyscraper_vertical_concrete_stripes@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/skyscraper_vertical_concrete_stripes@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/skyscraper_vertical_concrete_stripes@512.webp\"}]}},\"lukesgenerictextures/small_metal_windows.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"bb73835b0cfcd2ef\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/small_metal_windows@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/small_metal_windows@512.webp\"}]}},\"lukesgenerictextures/snake_tile_pattern.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"db0e1d3a83dfa1e6\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/snake_tile_pattern@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/snake_tile_pattern@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/snake_tile_pattern@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/snake_tile_pattern@512.webp\"}]}},\"lukesgenerictextures/spotted_stone.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ee25434325f22550\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/spotted_stone@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/spotted_stone@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/spotted_stone@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/spotted_stone@512.webp\"}]}},\"lukesgenerictextures/stone_a_symbol.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"b140e6d40f3cc98e\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_a_symbol@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_a_symbol@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_a_symbol@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_a_symbol@512.webp\"}]}},\"lukesgenerictextures/stone_balls.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"f79d3bafd1b50311\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_balls@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_balls@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_balls@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_balls@512.webp\"}]}},\"lukesgenerictextures/stone_balls_notile.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"eb1839053eddd191\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_balls_notile@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_balls_notile@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_balls_notile@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_balls_notile@512.webp\"}]}},\"lukesgenerictextures/stone_intricate_trim.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":393,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"266dec9f7170c64f\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_intricate_trim@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_intricate_trim@512.webp\"}]}},\"lukesgenerictextures/stone_lion.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"4a67ce4738e2e3fe\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_lion@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_lion@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_lion@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_lion@512.webp\"}]}},\"lukesgenerictextures/stone_mesa_bricks.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"0d66e5390d23fb87\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_mesa_bricks@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_mesa_bricks@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_mesa_bricks@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_mesa_bricks@512.webp\"}]}},\"lukesgenerictextures/stone_rock_pile.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"03ec49f4f3c2ad28\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_rock_pile@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_rock_pile@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_rock_pile@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_rock_pile@512.webp\"}]}},\"lukesgenerictextures/stone_wall_tall.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1365,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ff28ecba13335655\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/stone_wall_tall@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/stone_wall_tall@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/stone_wall_tall@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/stone_wall_tall@512.webp\"}]}},\"lukesgenerictextures/tall_glossy_wooden_door.png\":{\"pack\":\"luke-generic-textures\",\"w\":1457,\"h\":3775,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"114bc9deb101086c\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/tall_glossy_wooden_door@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/tall_glossy_wooden_door@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/tall_glossy_wooden_door@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/tall_glossy_wooden_door@512.webp\"}]}},\"lukesgenerictextures/tiny_concrete_tile.png\":{\"pack\":\"luke-generic-textures\",\"w\":256,\"h\":256,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"499da2d3ccd1fbba\",\"variants\":{\"avif\":[{\"w\":256,\"path\":\"avif/luke-generic-textures/tiny_concrete_tile.avif\"}],\"webp\":[{\"w\":256,\"path\":\"webp/luke-generic-textures/tiny_concrete_tile.webp\"}]}},\"lukesgenerictextures/vibrant_green_grass.png\":{\"pack\":\"luke-generic-textures\",\"w\":2484,\"h\":2484,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"0a1afb8bd8833741\",\"variants\":{\"avif\":[{\"w\":2048,\"path\":\"avif/luke-generic-textures/vibrant_green_grass@2048.avif\"},{\"w\":1024,\"path\":\"avif/luke-generic-textures/vibrant_green_grass@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/vibrant_green_grass@512.avif\"}],\"webp\":[{\"w\":2048,\"path\":\"webp/luke-generic-textures/vibrant_green_grass@2048.webp\"},{\"w\":1024,\"path\":\"webp/luke-generic-textures/vibrant_green_grass@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/vibrant_green_grass@512.webp\"}]}},\"lukesgenerictextures/weird_hole_decal.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"82161632a081e961\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/weird_hole_decal@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/weird_hole_decal@512.webp\"}]}},\"lukesgenerictextures/wood_checkers.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"b15b9d14895ea239\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/wood_checkers@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/wood_checkers@512.webp\"}]}},\"lukesgenerictextures/wood_finish.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"ea1358b57d6862ca\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/wood_finish@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/wood_finish@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/wood_finish@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/wood_finish@512.webp\"}]}},\"lukesgenerictextures/wood_generic_seamless.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"27de87f9a6a16b9b\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/wood_generic_seamless@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/wood_generic_seamless@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/wood_generic_seamless@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/wood_generic_seamless@512.webp\"}]}},\"lukesgenerictextures/wood_tiny.png\":{\"pack\":\"luke-generic-textures\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"8c6017c53e82aeba\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/wood_tiny@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/wood_tiny@512.webp\"}]}},\"lukesgenerictextures/wooden_door_no_handle.png\":{\"pack\":\"luke-generic-textures\",\"w\":699,\"h\":1458,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"d5124639457f0f51\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/wooden_door_no_handle@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/wooden_door_no_handle@512.webp\"}]}},\"lukesgenerictextures/wooden_panel.png\":{\"pack\":\"luke-generic-textures\",\"w\":675,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"529648cb98f7ecff\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/luke-generic-textures/wooden_panel@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/luke-generic-textures/wooden_panel@512.webp\"}]}},\"lukesgenerictextures/wooden_plank.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":256,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"a1629b802a485575\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/wooden_plank@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/wooden_plank@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/wooden_plank@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/wooden_plank@512.webp\"}]}},\"lukesgenerictextures/yellow_brick.png\":{\"pack\":\"luke-generic-textures\",\"w\":1024,\"h\":1024,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":true,\"master\":true,\"sha256\":\"9eba3c9e2c5236be\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/luke-generic-textures/yellow_brick@1024.avif\"},{\"w\":512,\"path\":\"avif/luke-generic-textures/yellow_brick@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/luke-generic-textures/yellow_brick@1024.webp\"},{\"w\":512,\"path\":\"webp/luke-generic-textures/yellow_brick@512.webp\"}]}},\"color/tex_eff_aura02.png\":{\"pack\":\"novashader\",\"w\":600,\"h\":600,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"1c25c62ac46da0a0\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura02@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura02@512.webp\"}]}},\"color/tex_eff_aura03.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"fa5ce96da5dee464\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura03@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura03@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura03@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura03@512.webp\"}]}},\"color/tex_eff_aura04.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"9128b8c4f93d5e81\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura04@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura04@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura04@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura04@512.webp\"}]}},\"color/tex_eff_aura04_brighter.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"67565d36560d9fb8\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura04_brighter@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura04_brighter@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura04_brighter@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura04_brighter@512.webp\"}]}},\"color/tex_eff_aura05.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"76868ca3b69641a7\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura05@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura05@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura05@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura05@512.webp\"}]}},\"color/tex_eff_aura05_seamless.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"7276b03bc0818787\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura05_seamless@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura05_seamless@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura05_seamless@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura05_seamless@512.webp\"}]}},\"color/tex_eff_aura09.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"6c5510c6199c454b\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura09@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura09@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura09@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura09@512.webp\"}]}},\"color/tex_eff_aura10.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"2393309d7fb50cdb\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura10@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura10@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura10@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura10@512.webp\"}]}},\"color/tex_eff_aura11.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"cb77717532f4e525\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_aura11@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_aura11@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_aura11@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_aura11@512.webp\"}]}},\"color/tex_eff_aura_00011.png\":{\"pack\":\"novashader\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"967a6fdd479ca824\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/novashader/tex_eff_aura_00011.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/novashader/tex_eff_aura_00011.webp\"}]}},\"color/tex_eff_fire02.png\":{\"pack\":\"novashader\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"e5c90ad259e5eeb5\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/novashader/tex_eff_fire02.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/novashader/tex_eff_fire02.webp\"}]}},\"color/tex_eff_fire04.png\":{\"pack\":\"novashader\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"5d6141c10ecddd99\",\"variants\":{\"avif\":[{\"w\":512,\"path\":\"avif/novashader/tex_eff_fire04@512.avif\"}],\"webp\":[{\"w\":512,\"path\":\"webp/novashader/tex_eff_fire04@512.webp\"}]}},\"color/tex_eff_loop_buff01.png\":{\"pack\":\"novashader\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"1f6b9bfc218d1345\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/novashader/tex_eff_loop_buff01.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/novashader/tex_eff_loop_buff01.webp\"}]}},\"color/tex_eff_loop_buff02.png\":{\"pack\":\"novashader\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"9d941bbfe0dc14e6\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/novashader/tex_eff_loop_buff02.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/novashader/tex_eff_loop_buff02.webp\"}]}},\"color/tex_eff_prism_aura01.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"83ec332bef64f013\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_prism_aura01@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_prism_aura01@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_prism_aura01@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_prism_aura01@512.webp\"}]}},\"color/tex_eff_ring06.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"bee0b6ea03f6fb54\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_ring06@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_ring06@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_ring06@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_ring06@512.webp\"}]}},\"color/tex_eff_ring_0006.png\":{\"pack\":\"novashader\",\"w\":2048,\"h\":2048,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"f9ce6c0d3a6def61\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_ring_0006@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_ring_0006@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_ring_0006@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_ring_0006@512.webp\"}]}},\"color/tex_eff_shine01.png\":{\"pack\":\"novashader\",\"w\":4096,\"h\":4096,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"7024552571b4816c\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_shine01@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_shine01@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_shine01@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_shine01@512.webp\"}]}},\"color/tex_eff_shine10.png\":{\"pack\":\"novashader\",\"w\":4096,\"h\":4096,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"87c6910b655f946c\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_shine10@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_shine10@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_shine10@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_shine10@512.webp\"}]}},\"color/tex_eff_shine11.png\":{\"pack\":\"novashader\",\"w\":4096,\"h\":4096,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"3043f66634be65bf\",\"variants\":{\"avif\":[{\"w\":1024,\"path\":\"avif/novashader/tex_eff_shine11@1024.avif\"},{\"w\":512,\"path\":\"avif/novashader/tex_eff_shine11@512.avif\"}],\"webp\":[{\"w\":1024,\"path\":\"webp/novashader/tex_eff_shine11@1024.webp\"},{\"w\":512,\"path\":\"webp/novashader/tex_eff_shine11@512.webp\"}]}},\"hdr/courtyard.png\":{\"pack\":\"polyhaven\",\"w\":2048,\"h\":1024,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":false,\"sha256\":\"ec1c0fbbec98ed00\",\"variants\":{\"avif\":[{\"w\":2048,\"path\":\"avif/polyhaven/courtyard@2048.avif\"}],\"webp\":[{\"w\":2048,\"path\":\"webp/polyhaven/courtyard@2048.webp\"}]}},\"hdr/courtyard_hd.png\":{\"pack\":\"polyhaven\",\"w\":8192,\"h\":4096,\"depth\":8,\"alpha\":false,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":false,\"sha256\":\"b11be77cdeca832d\",\"variants\":{\"avif\":[{\"w\":4096,\"path\":\"avif/polyhaven/courtyard_hd@4096.avif\"},{\"w\":2048,\"path\":\"avif/polyhaven/courtyard_hd@2048.avif\"}],\"webp\":[{\"w\":4096,\"path\":\"webp/polyhaven/courtyard_hd@4096.webp\"},{\"w\":2048,\"path\":\"webp/polyhaven/courtyard_hd@2048.webp\"}]}},\"sprites/star10_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"16310e84b795ba38\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star10_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star10_QS.webp\"}]}},\"sprites/star11_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"d37296e822539179\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star11_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star11_QS.webp\"}]}},\"sprites/star12_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"ba7a6698ecd523b8\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star12_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star12_QS.webp\"}]}},\"sprites/star13_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"e176d81a9fb685b9\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star13_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star13_QS.webp\"}]}},\"sprites/star14_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"facd8eef31520bf8\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star14_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star14_QS.webp\"}]}},\"sprites/star15_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"8adc46d2aa53a132\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star15_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star15_QS.webp\"}]}},\"sprites/star16_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"33a15e5fda2b2e22\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star16_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star16_QS.webp\"}]}},\"sprites/star17_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"de1e8487854758af\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star17_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star17_QS.webp\"}]}},\"sprites/star18_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"14a11a1fa2cb8fa8\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star18_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star18_QS.webp\"}]}},\"sprites/star19_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"0153c4f47cd735a1\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star19_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star19_QS.webp\"}]}},\"sprites/star1_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"9c8674090731fb8c\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star1_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star1_QS.webp\"}]}},\"sprites/star20_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"f33f00ae8304a118\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star20_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star20_QS.webp\"}]}},\"sprites/star21_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"8ea3ebd254c45ed4\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star21_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star21_QS.webp\"}]}},\"sprites/star22_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"ac3354e2072368ef\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star22_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star22_QS.webp\"}]}},\"sprites/star23_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"8ea861669ab74669\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star23_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star23_QS.webp\"}]}},\"sprites/star24_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"081f2ad1b29d2669\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star24_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star24_QS.webp\"}]}},\"sprites/star25_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"2ea90b05b098acd8\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star25_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star25_QS.webp\"}]}},\"sprites/star26_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"1395f6d8a4dd464d\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star26_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star26_QS.webp\"}]}},\"sprites/star2_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"661a1ab5d2efe5ed\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star2_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star2_QS.webp\"}]}},\"sprites/star3_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"43a7b21cca83e2a5\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star3_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star3_QS.webp\"}]}},\"sprites/star4_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"17937178a31902de\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star4_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star4_QS.webp\"}]}},\"sprites/star6_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"3cabcfa4b446648f\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star6_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star6_QS.webp\"}]}},\"sprites/star7_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"c7d9c788343d36de\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star7_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star7_QS.webp\"}]}},\"sprites/star8_QS.png\":{\"pack\":\"queerspace\",\"w\":64,\"h\":64,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"cf4c5874d76057d2\",\"variants\":{\"avif\":[{\"w\":64,\"path\":\"avif/queerspace/star8_QS.avif\"}],\"webp\":[{\"w\":64,\"path\":\"webp/queerspace/star8_QS.webp\"}]}},\"sprites/star9_QS.png\":{\"pack\":\"queerspace\",\"w\":128,\"h\":128,\"depth\":8,\"alpha\":true,\"colorSpace\":\"srgb\",\"tiling\":false,\"master\":true,\"sha256\":\"fb216b3896500ab5\",\"variants\":{\"avif\":[{\"w\":128,\"path\":\"avif/queerspace/star9_QS.avif\"}],\"webp\":[{\"w\":128,\"path\":\"webp/queerspace/star9_QS.webp\"}]}},\"noise/Cracks_Cracks_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"115a89f5ed3f28c1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_1@512.webp\"}]}},\"noise/Cracks_Cracks_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ca60287d3b9e44ea\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_10@512.webp\"}]}},\"noise/Cracks_Cracks_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0ee5a9107af1a7ee\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_11@512.webp\"}]}},\"noise/Cracks_Cracks_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f5b45d54ed53f50a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_12@512.webp\"}]}},\"noise/Cracks_Cracks_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a61b1a78208bbd32\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_13@512.webp\"}]}},\"noise/Cracks_Cracks_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"94608a7d5c46f7d3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_14@512.webp\"}]}},\"noise/Cracks_Cracks_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3ee0387b4fdf0617\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_2@512.webp\"}]}},\"noise/Cracks_Cracks_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3f1a8028415d0b13\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_3@512.webp\"}]}},\"noise/Cracks_Cracks_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"9f9dee853b7083d6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_4@512.webp\"}]}},\"noise/Cracks_Cracks_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"875517f8608546f0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_5@512.webp\"}]}},\"noise/Cracks_Cracks_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a49f91d18a0fae6e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_6@512.webp\"}]}},\"noise/Cracks_Cracks_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ea45a81f22c8ba78\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_7@512.webp\"}]}},\"noise/Cracks_Cracks_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e48ffe04c8a8ecb7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_8@512.webp\"}]}},\"noise/Cracks_Cracks_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"12945969964bcc84\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Cracks_Cracks_9@512.webp\"}]}},\"noise/Craters_Craters_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b0ad3dd3a630c763\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_1@512.webp\"}]}},\"noise/Craters_Craters_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4c277adae371ae42\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_10@512.webp\"}]}},\"noise/Craters_Craters_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2a2b631e23673e0d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_11@512.webp\"}]}},\"noise/Craters_Craters_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f7eb0ac0d30eb810\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_12@512.webp\"}]}},\"noise/Craters_Craters_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5e4ecaead0640dde\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_13@512.webp\"}]}},\"noise/Craters_Craters_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8cdffb56167aab83\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_14@512.webp\"}]}},\"noise/Craters_Craters_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"aa1768b97f605191\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_2@512.webp\"}]}},\"noise/Craters_Craters_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"894cd5dbb0bc53c4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_3@512.webp\"}]}},\"noise/Craters_Craters_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a9216641a55f37db\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_4@512.webp\"}]}},\"noise/Craters_Craters_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"eb2489a269de4cbc\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_5@512.webp\"}]}},\"noise/Craters_Craters_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1cb1edc8d5e332d6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_6@512.webp\"}]}},\"noise/Craters_Craters_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"cf3c8f072934d4cf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_7@512.webp\"}]}},\"noise/Craters_Craters_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f332f2a112b0be4e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_8@512.webp\"}]}},\"noise/Craters_Craters_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c843c60e217bebc0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Craters_Craters_9@512.webp\"}]}},\"noise/Gabor_Gabor_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"126602c9855df8ae\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_1@512.webp\"}]}},\"noise/Gabor_Gabor_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"53ace617f30cdfe1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_10@512.webp\"}]}},\"noise/Gabor_Gabor_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"92bf6514ae629981\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_11@512.webp\"}]}},\"noise/Gabor_Gabor_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5a3909fb910b7dc6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_12@512.webp\"}]}},\"noise/Gabor_Gabor_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ef4b4fe8a1f68e9c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_13@512.webp\"}]}},\"noise/Gabor_Gabor_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0d2f1d9099515c08\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_14@512.webp\"}]}},\"noise/Gabor_Gabor_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"668a016302ebc384\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_2@512.webp\"}]}},\"noise/Gabor_Gabor_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"82fb701d8162823a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_3@512.webp\"}]}},\"noise/Gabor_Gabor_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0f52d1f34ec6fdaa\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_4@512.webp\"}]}},\"noise/Gabor_Gabor_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7f9c33d947ad7559\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_5@512.webp\"}]}},\"noise/Gabor_Gabor_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ea0f2f146a52eceb\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_6@512.webp\"}]}},\"noise/Gabor_Gabor_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"978c3bd0bda4c72d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_7@512.webp\"}]}},\"noise/Gabor_Gabor_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b5dcc7fcfa0aa916\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_8@512.webp\"}]}},\"noise/Gabor_Gabor_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"bc053d4ba27d2e5c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Gabor_Gabor_9@512.webp\"}]}},\"noise/Grainy_Grainy_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b1c3822704313d2b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_1@512.webp\"}]}},\"noise/Grainy_Grainy_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0ffc4527c15ea6ed\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_10@512.webp\"}]}},\"noise/Grainy_Grainy_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0af06d86beff35d8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_11@512.webp\"}]}},\"noise/Grainy_Grainy_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3573ea1ee6f14d6c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_12@512.webp\"}]}},\"noise/Grainy_Grainy_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b1f4bc2f4a2e0ca3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_13@512.webp\"}]}},\"noise/Grainy_Grainy_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5d703d5f96bc3aaa\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_14@512.webp\"}]}},\"noise/Grainy_Grainy_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7dedc9e1555663d8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_2@512.webp\"}]}},\"noise/Grainy_Grainy_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3a84cbbdc17bd7d0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_3@512.webp\"}]}},\"noise/Grainy_Grainy_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"76cd2304d6ab9a07\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_4@512.webp\"}]}},\"noise/Grainy_Grainy_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"06dec84b02e09181\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_5@512.webp\"}]}},\"noise/Grainy_Grainy_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"537afb2b8e4bdd48\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_6@512.webp\"}]}},\"noise/Grainy_Grainy_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3a69f4201921140e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_7@512.webp\"}]}},\"noise/Grainy_Grainy_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"10f1f8c526750d12\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_8@512.webp\"}]}},\"noise/Grainy_Grainy_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b5bd0dc9fc8e5db3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Grainy_Grainy_9@512.webp\"}]}},\"noise/Manifold_Manifold_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"54b101008bcb2441\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_1@512.webp\"}]}},\"noise/Manifold_Manifold_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6782c6e45f08b556\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_10@512.webp\"}]}},\"noise/Manifold_Manifold_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"175d6832ccf4aee7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_11@512.webp\"}]}},\"noise/Manifold_Manifold_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8f66f405457d6f71\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_12@512.webp\"}]}},\"noise/Manifold_Manifold_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"aac97bbbc0ffa8f9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_13@512.webp\"}]}},\"noise/Manifold_Manifold_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2154d79f263ccbd5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_14@512.webp\"}]}},\"noise/Manifold_Manifold_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"9dbe5addb3efc984\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_2@512.webp\"}]}},\"noise/Manifold_Manifold_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ae2e6eb4817d9db7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_3@512.webp\"}]}},\"noise/Manifold_Manifold_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"fb7f312ba9e9a40d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_4@512.webp\"}]}},\"noise/Manifold_Manifold_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"74f21840270bde48\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_5@512.webp\"}]}},\"noise/Manifold_Manifold_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c4fe318e70a846f4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_6@512.webp\"}]}},\"noise/Manifold_Manifold_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"78310f8d4ff3f1b9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_7@512.webp\"}]}},\"noise/Manifold_Manifold_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"bf51a7f95b426fc1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_8@512.webp\"}]}},\"noise/Manifold_Manifold_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"bb3b8c29c9889cd5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Manifold_Manifold_9@512.webp\"}]}},\"noise/Marble_Marble_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5acdae10f91dd0c6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_1@512.webp\"}]}},\"noise/Marble_Marble_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8dac180377d55442\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_10@512.webp\"}]}},\"noise/Marble_Marble_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1b2cb7219eb843d1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_11@512.webp\"}]}},\"noise/Marble_Marble_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d47ba812973015c0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_12@512.webp\"}]}},\"noise/Marble_Marble_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"483821b0b7d7613d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_13@512.webp\"}]}},\"noise/Marble_Marble_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"62876c6a701b6fa3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_14@512.webp\"}]}},\"noise/Marble_Marble_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d42dd2b0865a6e57\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_2@512.webp\"}]}},\"noise/Marble_Marble_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8f28d215c45dffbf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_3@512.webp\"}]}},\"noise/Marble_Marble_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2fb2eb1a644caac3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_4@512.webp\"}]}},\"noise/Marble_Marble_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a6e9ce4405876599\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_5@512.webp\"}]}},\"noise/Marble_Marble_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"47052767527e48ca\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_6@512.webp\"}]}},\"noise/Marble_Marble_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"55c2454f5e9bc85a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_7@512.webp\"}]}},\"noise/Marble_Marble_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2538882504767eda\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_8@512.webp\"}]}},\"noise/Marble_Marble_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e61d2f954e8a42bf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Marble_Marble_9@512.webp\"}]}},\"noise/Melt_Melt_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c0f17bece83e1b2e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_1@512.webp\"}]}},\"noise/Melt_Melt_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"be26eb596be895dc\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_10@512.webp\"}]}},\"noise/Melt_Melt_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8b8ce47b87e98f86\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_11@512.webp\"}]}},\"noise/Melt_Melt_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ef203f6bc0eada12\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_12@512.webp\"}]}},\"noise/Melt_Melt_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"946465249d81d949\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_13@512.webp\"}]}},\"noise/Melt_Melt_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ddb3efaa8bf83119\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_14@512.webp\"}]}},\"noise/Melt_Melt_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3c3c52767b8d5ea3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_2@512.webp\"}]}},\"noise/Melt_Melt_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f5e1729a3a077448\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_3@512.webp\"}]}},\"noise/Melt_Melt_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4e3b97399ce46e88\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_4@512.webp\"}]}},\"noise/Melt_Melt_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7ad25ad7ff84a0e1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_5@512.webp\"}]}},\"noise/Melt_Melt_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c024f7ea9eff5c19\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_6@512.webp\"}]}},\"noise/Melt_Melt_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"41fbcbb83cf701e4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_7@512.webp\"}]}},\"noise/Melt_Melt_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4d05a9262ef29098\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_8@512.webp\"}]}},\"noise/Melt_Melt_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"50e6e43638acf933\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Melt_Melt_9@512.webp\"}]}},\"noise/Milky_Milky_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"da7437a5f57f93fe\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_1@512.webp\"}]}},\"noise/Milky_Milky_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b4eea5dfcb483f3f\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_10@512.webp\"}]}},\"noise/Milky_Milky_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b8b3d7e0509c0c0e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_11@512.webp\"}]}},\"noise/Milky_Milky_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f48d387b280b5492\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_12@512.webp\"}]}},\"noise/Milky_Milky_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4e0a47eab3a895b0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_13@512.webp\"}]}},\"noise/Milky_Milky_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6a7320e39cc79a7a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_14@512.webp\"}]}},\"noise/Milky_Milky_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"260f960b7e0dab9b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_2@512.webp\"}]}},\"noise/Milky_Milky_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1e9a9dd50e7ee054\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_3@512.webp\"}]}},\"noise/Milky_Milky_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"9c12586bc819ad80\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_4@512.webp\"}]}},\"noise/Milky_Milky_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7bfa89b52251c2cd\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_5@512.webp\"}]}},\"noise/Milky_Milky_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6b4814e0b7841fbd\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_6@512.webp\"}]}},\"noise/Milky_Milky_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1ba163b71e061a0d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_7@512.webp\"}]}},\"noise/Milky_Milky_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5253b5f16ee70b9e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_8@512.webp\"}]}},\"noise/Milky_Milky_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5c713ed0cd0245d5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Milky_Milky_9@512.webp\"}]}},\"noise/Perlin_Perlin_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"12cf00187c166609\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_1@512.webp\"}]}},\"noise/Perlin_Perlin_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"98fb32738b356cf3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_10@512.webp\"}]}},\"noise/Perlin_Perlin_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7508bad399dddf23\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_11@512.webp\"}]}},\"noise/Perlin_Perlin_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6b0dfc4ea52849e9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_12@512.webp\"}]}},\"noise/Perlin_Perlin_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6dda46a619bcc74d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_13@512.webp\"}]}},\"noise/Perlin_Perlin_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ab793a5767676dc0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_14@512.webp\"}]}},\"noise/Perlin_Perlin_15.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"34110deacdd5f148\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_15@512.webp\"}]}},\"noise/Perlin_Perlin_16.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3dc97c339783095e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_16@512.webp\"}]}},\"noise/Perlin_Perlin_17.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d95e13b0139d19c5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_17@512.webp\"}]}},\"noise/Perlin_Perlin_18.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6195ff6b9c1af0f5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_18@512.webp\"}]}},\"noise/Perlin_Perlin_19.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"dce8afb90701b2c1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_19@512.webp\"}]}},\"noise/Perlin_Perlin_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"50c674fb2ff22bea\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_2@512.webp\"}]}},\"noise/Perlin_Perlin_20.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f2d96ec6a7826120\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_20@512.webp\"}]}},\"noise/Perlin_Perlin_21.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6c411a8eeb6e3cd0\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_21@512.webp\"}]}},\"noise/Perlin_Perlin_22.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7cdeb343d356670d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_22@512.webp\"}]}},\"noise/Perlin_Perlin_23.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5ae61df44e07baa6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_23@512.webp\"}]}},\"noise/Perlin_Perlin_24.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"089d9f5693091845\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_24@512.webp\"}]}},\"noise/Perlin_Perlin_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"45d2f184099870b2\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_3@512.webp\"}]}},\"noise/Perlin_Perlin_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ab304e88cb955a87\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_4@512.webp\"}]}},\"noise/Perlin_Perlin_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5252a5e53fe32f9c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_5@512.webp\"}]}},\"noise/Perlin_Perlin_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1f0b8ff92f00bcfe\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_6@512.webp\"}]}},\"noise/Perlin_Perlin_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"02f1af26a21963bd\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_7@512.webp\"}]}},\"noise/Perlin_Perlin_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7696caf558968616\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_8@512.webp\"}]}},\"noise/Perlin_Perlin_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"21f72ce4cc136ccf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Perlin_Perlin_9@512.webp\"}]}},\"noise/Spokes_Spokes_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1f73406c71192d3a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_1@512.webp\"}]}},\"noise/Spokes_Spokes_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2d64f3287e556aa5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_10@512.webp\"}]}},\"noise/Spokes_Spokes_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6c2d17bf9537b6c7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_11@512.webp\"}]}},\"noise/Spokes_Spokes_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d50694cffdc99fd3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_12@512.webp\"}]}},\"noise/Spokes_Spokes_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6c0ee95bf522e04d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_13@512.webp\"}]}},\"noise/Spokes_Spokes_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4697f8a969074165\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_14@512.webp\"}]}},\"noise/Spokes_Spokes_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7a4c84723dbeae1c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_2@512.webp\"}]}},\"noise/Spokes_Spokes_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"bbc65e29558e0f6e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_3@512.webp\"}]}},\"noise/Spokes_Spokes_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"650cf93348b4654e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_4@512.webp\"}]}},\"noise/Spokes_Spokes_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"bbb3b62888b3c254\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_5@512.webp\"}]}},\"noise/Spokes_Spokes_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"cad8d7be7dac525f\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_6@512.webp\"}]}},\"noise/Spokes_Spokes_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e2e59cdb434264e6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_7@512.webp\"}]}},\"noise/Spokes_Spokes_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ddbcca6d7e0d8e57\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_8@512.webp\"}]}},\"noise/Spokes_Spokes_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8aea650569f8bbae\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Spokes_Spokes_9@512.webp\"}]}},\"noise/Streak_Streak_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"996ebb2273361a26\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_1@512.webp\"}]}},\"noise/Streak_Streak_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2762bf6baa514439\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_10@512.webp\"}]}},\"noise/Streak_Streak_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f6f09929b61e03b6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_11@512.webp\"}]}},\"noise/Streak_Streak_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6a937d27f2ea6463\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_12@512.webp\"}]}},\"noise/Streak_Streak_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e997a7d6bae274be\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_13@512.webp\"}]}},\"noise/Streak_Streak_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d9152715cd9b93bb\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_14@512.webp\"}]}},\"noise/Streak_Streak_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"ba39939e4a5ac8c6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_2@512.webp\"}]}},\"noise/Streak_Streak_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a7487ccf08f074a1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_3@512.webp\"}]}},\"noise/Streak_Streak_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"908926f67eaecba9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_4@512.webp\"}]}},\"noise/Streak_Streak_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"fad27de608f8541b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_5@512.webp\"}]}},\"noise/Streak_Streak_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"619d8d0d36f46f0a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_6@512.webp\"}]}},\"noise/Streak_Streak_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"916578f63953a2e5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_7@512.webp\"}]}},\"noise/Streak_Streak_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"62ffb143049a113c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_8@512.webp\"}]}},\"noise/Streak_Streak_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3d149e99673389c2\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Streak_Streak_9@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"aa1be7111d94e142\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_1@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"74f4dc2bab8bf6f1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_10@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f14b225003191387\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_11@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"9ff063fb973d076a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_12@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"35cc2e6a178a7be9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_13@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"55022430c01b2156\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_14@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8adec26768bc3c7c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_2@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"abf8b6a6c46b3754\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_3@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2630b14eea383af3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_4@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"056857cf912a7f15\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_5@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d5a61cfdfc23f839\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_6@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6c0916e2f5686e4b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_7@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"cb2909e7dbe6ac7d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_8@512.webp\"}]}},\"noise/Super_Noise_Super_Noise_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3e1bcc9a381da82c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Noise_Super_Noise_9@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d227d87f419862d3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_1@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8f4ef44505dd3382\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_10@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6dd1bfa797ca1804\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_11@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b1ad53c1e3791f6c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_12@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2fb5e28875af88f6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_13@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b7cba19ccca239e4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_14@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"98379e8f9602a5ae\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_2@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0ac8e4a378553f26\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_3@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d1ea722916a64d9f\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_4@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6a9dd85033ce718a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_5@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4d9070225acb9edf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_6@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"395769b09c8d81c6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_7@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b59043c1b66625f1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_8@512.webp\"}]}},\"noise/Super_Perlin_Super_Perlin_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7894fe7e38fce0da\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Super_Perlin_Super_Perlin_9@512.webp\"}]}},\"noise/Swirl_Swirl_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1379e5b26c17e8c4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_1@512.webp\"}]}},\"noise/Swirl_Swirl_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"5442822900607dba\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_10@512.webp\"}]}},\"noise/Swirl_Swirl_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"490ef5c065068dc4\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_11@512.webp\"}]}},\"noise/Swirl_Swirl_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6252816a86a67ae1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_12@512.webp\"}]}},\"noise/Swirl_Swirl_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"51d88eeb1ef3b9e1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_13@512.webp\"}]}},\"noise/Swirl_Swirl_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e1b0e6163cf6663a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_14@512.webp\"}]}},\"noise/Swirl_Swirl_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"cb5ece99fda016bd\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_2@512.webp\"}]}},\"noise/Swirl_Swirl_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b81ec2953a9cc7c3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_3@512.webp\"}]}},\"noise/Swirl_Swirl_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7d3c2fd535ace37b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_4@512.webp\"}]}},\"noise/Swirl_Swirl_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"48fbf23cae357941\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_5@512.webp\"}]}},\"noise/Swirl_Swirl_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"328fe60bb50f8b3e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_6@512.webp\"}]}},\"noise/Swirl_Swirl_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f60543093d9fadd2\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_7@512.webp\"}]}},\"noise/Swirl_Swirl_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"8314a21ea4e35841\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_8@512.webp\"}]}},\"noise/Swirl_Swirl_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"06997940513e9ce7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Swirl_Swirl_9@512.webp\"}]}},\"noise/Techno_Techno_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"44a7eef642370601\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_1@512.webp\"}]}},\"noise/Techno_Techno_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e8f1c1e91de0c23d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_10@512.webp\"}]}},\"noise/Techno_Techno_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a8ba968bac0df403\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_11@512.webp\"}]}},\"noise/Techno_Techno_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4345caa14a450aaf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_12@512.webp\"}]}},\"noise/Techno_Techno_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c9c382ef3bd5866e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_13@512.webp\"}]}},\"noise/Techno_Techno_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"247054268deada00\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_14@512.webp\"}]}},\"noise/Techno_Techno_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3bdcdbdb06fabd26\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_2@512.webp\"}]}},\"noise/Techno_Techno_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"80117f2e3b6a4684\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_3@512.webp\"}]}},\"noise/Techno_Techno_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b3624ce9006f5139\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_4@512.webp\"}]}},\"noise/Techno_Techno_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"59a9f2d47f62fff5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_5@512.webp\"}]}},\"noise/Techno_Techno_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"12082ebeede791b7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_6@512.webp\"}]}},\"noise/Techno_Techno_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d9dd17384c0583a2\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_7@512.webp\"}]}},\"noise/Techno_Techno_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"6ed6df7ae5b2ee3b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_8@512.webp\"}]}},\"noise/Techno_Techno_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0bf2b26285a0f8a5\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Techno_Techno_9@512.webp\"}]}},\"noise/Turbulence_Turbulence_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7ef3379f00eb81c3\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_1@512.webp\"}]}},\"noise/Turbulence_Turbulence_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4b31c03f350fb0dc\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_10@512.webp\"}]}},\"noise/Turbulence_Turbulence_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"57607f3657eb0a87\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_11@512.webp\"}]}},\"noise/Turbulence_Turbulence_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3e4603a0deb1bcd9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_12@512.webp\"}]}},\"noise/Turbulence_Turbulence_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"815988d02fb948e7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_13@512.webp\"}]}},\"noise/Turbulence_Turbulence_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"cf7eda992e35a911\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_14@512.webp\"}]}},\"noise/Turbulence_Turbulence_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"86948c773bbb2b62\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_2@512.webp\"}]}},\"noise/Turbulence_Turbulence_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c559a2f7150f842c\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_3@512.webp\"}]}},\"noise/Turbulence_Turbulence_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"61532e79c3eea034\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_4@512.webp\"}]}},\"noise/Turbulence_Turbulence_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"3b5252450f27652e\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_5@512.webp\"}]}},\"noise/Turbulence_Turbulence_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"07d50fdd3e3732c7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_6@512.webp\"}]}},\"noise/Turbulence_Turbulence_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"fa30a6deff7b41b8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_7@512.webp\"}]}},\"noise/Turbulence_Turbulence_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"823f82cbd6fb64e9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_8@512.webp\"}]}},\"noise/Turbulence_Turbulence_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"459aab1195f69d96\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Turbulence_Turbulence_9@512.webp\"}]}},\"noise/Vein_Vein_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b32e3d2d5a61a0d9\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_1@512.webp\"}]}},\"noise/Vein_Vein_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"243c32b146f897c8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_10@512.webp\"}]}},\"noise/Vein_Vein_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"c07ecc4eedc60302\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_11@512.webp\"}]}},\"noise/Vein_Vein_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"f214b1bb58b10d55\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_12@512.webp\"}]}},\"noise/Vein_Vein_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"34d5a29339d940af\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_13@512.webp\"}]}},\"noise/Vein_Vein_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"66d9eb2b209fb2fd\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_14@512.webp\"}]}},\"noise/Vein_Vein_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"0dee1f026548cc3a\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_2@512.webp\"}]}},\"noise/Vein_Vein_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"38df62ad21fbaabe\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_3@512.webp\"}]}},\"noise/Vein_Vein_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"1153a14604a33841\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_4@512.webp\"}]}},\"noise/Vein_Vein_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d893c77a0ae77465\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_5@512.webp\"}]}},\"noise/Vein_Vein_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"60c89f0982a83d7d\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_6@512.webp\"}]}},\"noise/Vein_Vein_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"4613b281b25fe96b\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_7@512.webp\"}]}},\"noise/Vein_Vein_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"7e58ec288e93c7e6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_8@512.webp\"}]}},\"noise/Vein_Vein_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"fb18e9fdcd849886\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Vein_Vein_9@512.webp\"}]}},\"noise/Voronoi_Voronoi_1.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"64a28bce5b9548c7\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_1@512.webp\"}]}},\"noise/Voronoi_Voronoi_10.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"63ce50f6fbf2bfd8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_10@512.webp\"}]}},\"noise/Voronoi_Voronoi_11.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"23b226539dfe5cf2\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_11@512.webp\"}]}},\"noise/Voronoi_Voronoi_12.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"d5b3a0aa02341a14\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_12@512.webp\"}]}},\"noise/Voronoi_Voronoi_13.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"2194f42af245c99f\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_13@512.webp\"}]}},\"noise/Voronoi_Voronoi_14.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"25c2dab1d7f3a633\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_14@512.webp\"}]}},\"noise/Voronoi_Voronoi_2.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"cf68604fd39ec3cc\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_2@512.webp\"}]}},\"noise/Voronoi_Voronoi_3.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"acef3e8b7f6728b8\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_3@512.webp\"}]}},\"noise/Voronoi_Voronoi_4.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"a21273dd33d97baf\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_4@512.webp\"}]}},\"noise/Voronoi_Voronoi_5.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"bff68c2d92f503aa\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_5@512.webp\"}]}},\"noise/Voronoi_Voronoi_6.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"db7bf0b4ae84a1e1\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_6@512.webp\"}]}},\"noise/Voronoi_Voronoi_7.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"b2088f1a982cebf6\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_7@512.webp\"}]}},\"noise/Voronoi_Voronoi_8.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":true,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"e7818722fd297ffe\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_8@512.webp\"}]}},\"noise/Voronoi_Voronoi_9.png\":{\"pack\":\"screamingbrain-noise\",\"w\":512,\"h\":512,\"depth\":8,\"alpha\":false,\"colorSpace\":\"data\",\"tiling\":true,\"master\":true,\"sha256\":\"9308aebb311d3115\",\"variants\":{\"webp\":[{\"w\":512,\"path\":\"webp/screamingbrain-noise/Voronoi_Voronoi_9@512.webp\"}]}}}")
};
var local_assets_default = {
	baseUrl: "",
	packs: {},
	assets: {}
};
//#endregion
//#region src/shaderlibrary/assets/nowebcam.jpg?url
var nowebcam_default = "" + new URL("nowebcam-BwENRFS8.jpg", import.meta.url).href;
//#endregion
//#region src/shaderlibrary/utils/textureVariants.ts
function textureAssetUrl(base, path) {
	if (/^(https?:|data:|blob:)/i.test(path)) return path;
	return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
function textureVariantUrl(variants, minWidth = Infinity) {
	for (const format of [
		"hdr",
		"avif",
		"webp",
		"jpg",
		"png"
	]) {
		const available = [...variants[format] ?? []].sort((a, b) => a.w - b.w);
		const selected = available.find((variant) => variant.w >= minWidth) ?? available.at(-1);
		if (selected) return selected.path;
	}
}
//#endregion
//#region src/shaderlibrary/utils/textures.ts
var manifests = [shaderlibrary_assets_default, local_assets_default];
var assets = /* @__PURE__ */ new Map();
var depotPacks = {};
for (const manifest of manifests) for (const [key, asset] of Object.entries(manifest.assets)) if (!assets.has(key)) assets.set(key, {
	asset,
	baseUrl: manifest.baseUrl
});
var categories = {};
var textureGroups = [];
var DEFAULT_TEXTURE_KEY = "default/yellow.png";
var WEBCAM_TEXTURE_KEY = "webcam";
var UPLOAD_TEXTURE_KEY = "upload";
var NO_WEBCAM_URL = nowebcam_default;
var allKeys = [DEFAULT_TEXTURE_KEY];
var previewOverrides = /* @__PURE__ */ new Map();
var textureUrlFailures = /* @__PURE__ */ new Map();
var textureUrlRefreshes = /* @__PURE__ */ new Map();
var recentTextureUrls = createRecentUrls("restofus:recent-texture-urls");
var getRecentTextureUrls = recentTextureUrls.get;
var rememberRecentTextureUrl = recentTextureUrls.remember;
var forgetRecentTextureUrl = recentTextureUrls.forget;
var assetPreviewUrls = /* @__PURE__ */ new Map();
var storedCategoryByKey = /* @__PURE__ */ new Map();
function requestTextureUrlRefresh(uniformName) {
	textureUrlRefreshes.set(uniformName, (textureUrlRefreshes.get(uniformName) ?? 0) + 1);
}
function getTextureUrlRefresh(uniformName) {
	return textureUrlRefreshes.get(uniformName) ?? 0;
}
function setTextureUrlFailure(uniformName, url) {
	if (url) textureUrlFailures.set(uniformName, url);
	else textureUrlFailures.delete(uniformName);
}
function getTextureUrlFailure(uniformName) {
	return textureUrlFailures.get(uniformName);
}
for (const key of assets.keys()) allKeys.push(key);
function getTextureCategory(key) {
	const entry = assets.get(key);
	if (!entry) return key.split("/")[0];
	return (depotPacks[entry.asset.pack] ?? manifests.find((manifest) => manifest.assets[key])?.packs[entry.asset.pack])?.keyspace ?? storedCategoryByKey.get(key) ?? key.split("/")[0];
}
function rebuildTextureGroups() {
	for (const category of Object.keys(categories)) delete categories[category];
	textureGroups.splice(0, textureGroups.length);
	const groups = /* @__PURE__ */ new Map();
	for (const key of assets.keys()) {
		const category = getTextureCategory(key);
		const group = groups.get(category) ?? {
			category,
			keys: []
		};
		group.keys.push(key);
		groups.set(category, group);
	}
	for (const group of groups.values()) {
		group.keys.sort((a, b) => a.localeCompare(b));
		categories[group.category] = group.keys;
		textureGroups.push(group);
	}
}
rebuildTextureGroups();
function setTexturePreviewOverride(uniformName, key) {
	if (key) previewOverrides.set(uniformName, key);
	else previewOverrides.delete(uniformName);
}
function getTexturePreviewOverride(uniformName) {
	return previewOverrides.get(uniformName);
}
function getAsset(key) {
	return assets.get(key)?.asset;
}
function previewUrl(key) {
	const packaged = packagedTextures.get(key);
	if (packaged) return packaged.url;
	if (/^(https?:|data:|blob:)/i.test(key)) return key;
	if (key === "upload") return urlByKey[DEFAULT_TEXTURE_KEY];
	if (key === "webcam") return NO_WEBCAM_URL;
	const candidate = candidates(key)[0];
	if (assetPreviewUrls.has(candidate)) return assetPreviewUrls.get(candidate);
	if (urlByKey[candidate]) return urlByKey[candidate];
	const entry = assets.get(candidate);
	if (!entry) return urlByKey[DEFAULT_TEXTURE_KEY];
	for (const format of [
		"avif",
		"webp",
		"png"
	]) {
		const variant = [...entry.asset.variants[format] ?? []].sort((a, b) => a.w - b.w).at(-1);
		if (variant) return textureAssetUrl(entry.baseUrl, variant.path);
	}
	return urlByKey[DEFAULT_TEXTURE_KEY];
}
var urlByKey = { [DEFAULT_TEXTURE_KEY]: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4/58BAAT/Af9dfQKHAAAAAElFTkSuQmCC" };
var loaderByKey = {};
var packagedTextures = /* @__PURE__ */ new Map();
function registerPackagedTexture(key, texture) {
	packagedTextures.set(key, texture);
}
function textureColorSpace(key) {
	return packagedTextures.get(key)?.colorSpace ?? getAsset(key)?.colorSpace;
}
function candidates(key) {
	const normalized = key.replace(/\.(webp|avif|jpe?g)$/i, ".png");
	return [normalized, normalized.endsWith(".png") ? normalized : `${normalized}.png`];
}
async function splatSpriteUrl(key, minWidth = Infinity) {
	const packaged = packagedTextures.get(key);
	if (packaged) return packaged.url;
	if (/^(https?:|data:|blob:)/i.test(key)) return key;
	if (key === "upload") return urlByKey[DEFAULT_TEXTURE_KEY];
	if (key === "webcam") return NO_WEBCAM_URL;
	for (const candidate of candidates(key)) {
		if (urlByKey[candidate]) return urlByKey[candidate];
		const entry = assets.get(candidate);
		if (entry) {
			const path = textureVariantUrl(entry.asset.variants, minWidth);
			if (path) return textureAssetUrl(entry.baseUrl, path);
		}
		if (loaderByKey[candidate]) return loaderByKey[candidate]();
	}
	return urlByKey[DEFAULT_TEXTURE_KEY];
}
//#endregion
//#region src/shaderlibrary/utils/audioWindow.ts
function createAudioWindow() {
	const SIZE = 1024;
	const reversed = new Uint16Array(SIZE);
	const windowCoefficients = new Float64Array(SIZE);
	const cosine = new Float64Array(SIZE / 2);
	const sine = new Float64Array(SIZE / 2);
	for (let i = 0; i < SIZE; i++) {
		let value = i;
		let reverse = 0;
		for (let bit = 0; bit < 10; bit++) {
			reverse = reverse << 1 | value & 1;
			value >>= 1;
		}
		reversed[i] = reverse;
		windowCoefficients[i] = .42 - .5 * Math.cos(2 * Math.PI * i / SIZE) + .08 * Math.cos(4 * Math.PI * i / SIZE);
	}
	for (let i = 0; i < SIZE / 2; i++) {
		cosine[i] = Math.cos(-2 * Math.PI * i / SIZE);
		sine[i] = Math.sin(-2 * Math.PI * i / SIZE);
	}
	class AudioWindow {
		buffer;
		channels;
		real = new Float64Array(SIZE);
		imaginary = new Float64Array(SIZE);
		constructor(buffer) {
			this.buffer = buffer;
			this.channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
		}
		sample(time, loop, waveform, frequency, magnitudes, minDecibels, maxDecibels) {
			const start = Math.floor(time * this.buffer.sampleRate) - SIZE / 2;
			const length = this.buffer.length;
			this.imaginary.fill(0);
			for (let i = 0; i < SIZE; i++) {
				let index = start + i;
				if (loop && length > 0) index = (index % length + length) % length;
				let sample = 0;
				if (index >= 0 && index < length) {
					for (const channel of this.channels) sample += channel[index];
					sample /= this.channels.length;
				}
				waveform[i] = sample;
				this.real[reversed[i]] = sample * windowCoefficients[i];
			}
			for (let size = 2; size <= SIZE; size *= 2) {
				const half = size / 2;
				const stride = SIZE / size;
				for (let block = 0; block < SIZE; block += size) for (let i = 0; i < half; i++) {
					const a = block + i;
					const b = a + half;
					const twiddle = i * stride;
					const real = this.real[b] * cosine[twiddle] - this.imaginary[b] * sine[twiddle];
					const imaginary = this.real[b] * sine[twiddle] + this.imaginary[b] * cosine[twiddle];
					this.real[b] = this.real[a] - real;
					this.imaginary[b] = this.imaginary[a] - imaginary;
					this.real[a] += real;
					this.imaginary[a] += imaginary;
				}
			}
			for (let i = 0; i < SIZE / 2; i++) {
				const amplitude = Math.hypot(this.real[i], this.imaginary[i]) / SIZE;
				const decibels = amplitude > 0 ? 20 * Math.log10(amplitude) : -Infinity;
				magnitudes[i] = decibels;
				frequency[i] = Math.floor(Math.max(0, Math.min(255, 255 * (decibels - minDecibels) / (maxDecibels - minDecibels))));
			}
		}
	}
	return AudioWindow;
}
var AudioWindow = createAudioWindow();
//#endregion
//#region \0offline-audio-reader
var AudioReader = globalThis.restofusAudioReader.AudioReader;
//#endregion
//#region src/shaderlibrary/utils/audioTextures.ts
var audioTextures_exports = /* @__PURE__ */ __exportAll({
	AudioTextureSource: () => AudioTextureSource,
	AudioTransport: () => AudioTransport,
	CombinedAudioTexture: () => CombinedAudioTexture,
	MIXED_AUDIO_UNIFORMS: () => MIXED_AUDIO_UNIFORMS,
	activateAudioSource: () => activateAudioSource,
	audioMuted: () => audioMuted,
	audioSampleRate: () => audioSampleRate,
	audioSettings: () => audioSettings,
	audioSourceLoaded: () => audioSourceLoaded,
	audioSourceStatus: () => audioSourceStatus,
	audioVolume: () => audioVolume,
	createAudioRuntime: () => createAudioRuntime,
	masterChanges: () => masterChanges,
	recentAudioUrls: () => recentAudioUrls,
	resumeAudioSources: () => resumeAudioSources,
	setAudioMuted: () => setAudioMuted,
	setAudioVolume: () => setAudioVolume
});
var recentAudioUrls = createRecentUrls("restofus:recent-audio-urls");
var MIXED_AUDIO_UNIFORMS = [
	"u_audio_all",
	"u_audio_ch1",
	"u_audio_ch2",
	"u_audio_ch3"
];
function createAudioRuntime(Window, setTextureUrlFailure, Reader, rememberMaster = false, rememberSource) {
	function audioSettings(value) {
		const data = value && typeof value === "object" ? value : {};
		return {
			source: typeof value === "string" ? value : typeof data.source === "string" ? data.source : "",
			...typeof data.libraryItem === "string" && data.libraryItem && data.source && data.source !== "microphone" ? { libraryItem: data.libraryItem } : {},
			volume: typeof data.volume === "number" && Number.isFinite(data.volume) ? Math.min(1, Math.max(0, data.volume)) : .85,
			bpm: typeof data.bpm === "number" && Number.isFinite(data.bpm) ? Math.min(1e3, Math.max(1, data.bpm)) : 120,
			bpm_samples_delay: typeof data.bpm_samples_delay === "number" && Number.isFinite(data.bpm_samples_delay) ? Math.max(0, Math.round(data.bpm_samples_delay)) : 0,
			loop: data.loop !== false,
			...data.channel === 1 || data.channel === 2 || data.channel === 3 ? { channel: data.channel } : {}
		};
	}
	const sources = /* @__PURE__ */ new Map();
	const allSources = /* @__PURE__ */ new Set();
	const masterKey = "restofus:master-audio";
	let muted = false;
	let volume = 1;
	const masterChanges = new EventTarget();
	function readMaster(value) {
		let settings;
		try {
			settings = JSON.parse(value ?? "null");
		} catch {}
		muted = settings?.muted === true;
		volume = typeof settings?.volume === "number" && Number.isFinite(settings.volume) ? Math.max(0, Math.min(1, settings.volume)) : 1;
	}
	function updateMaster() {
		for (const source of allSources) source.setMuted(muted);
		masterChanges.dispatchEvent(new Event("change"));
	}
	if (rememberMaster) {
		try {
			readMaster(localStorage.getItem(masterKey));
		} catch {}
		window.addEventListener("storage", (event) => {
			if (event.key !== masterKey && event.key !== null) return;
			try {
				readMaster(localStorage.getItem(masterKey));
			} catch {
				return;
			}
			updateMaster();
		});
	}
	function saveMaster() {
		if (rememberMaster) try {
			localStorage.setItem(masterKey, JSON.stringify({
				muted,
				volume
			}));
		} catch {}
		updateMaster();
	}
	function audioMuted() {
		return muted;
	}
	function setAudioMuted(value) {
		muted = value;
		saveMaster();
	}
	function audioVolume() {
		return volume;
	}
	function setAudioVolume(value) {
		if (!Number.isFinite(value)) return;
		volume = Math.max(0, Math.min(1, value));
		muted = false;
		saveMaster();
	}
	function activateAudioSource(uniformName) {
		sources.get(uniformName)?.start();
	}
	function audioSourceStatus(uniformName) {
		return sources.get(uniformName)?.status ?? "";
	}
	function audioSourceLoaded(uniformName) {
		return sources.get(uniformName)?.loaded ?? false;
	}
	const resumeAudioSources = async () => {
		await Promise.all([...allSources].map((source) => source.resumeFromInteraction()));
	};
	for (const event of [
		"pointerdown",
		"keydown",
		"touchend"
	]) document.addEventListener(event, resumeAudioSources, { capture: true });
	function audioSampleRate(uniformName) {
		return sources.get(uniformName)?.sampleRate ?? null;
	}
	class AudioTransport {
		context = null;
		tracks = /* @__PURE__ */ new Set();
		readers = /* @__PURE__ */ new Map();
		anchorTime = 0;
		anchorClock = 0;
		duration = 120;
		requested = false;
		running = false;
		scheduledUntil = 0;
		loading = false;
		epoch = 0;
		controller = new AbortController();
		joining = /* @__PURE__ */ new Set();
		timer = null;
		preparedStart = null;
		preparation = 0;
		visibilityChange = () => {
			if (!this.context) return;
			if (document.hidden) this.context.suspend().catch(() => {});
			else this.resume();
		};
		constructor() {
			document.addEventListener("visibilitychange", this.visibilityChange);
		}
		get ctx() {
			if (!this.context) {
				this.context = new AudioContext({ sampleRate: 48e3 });
				this.context.onstatechange = () => this.service();
			}
			return this.context;
		}
		acquire(key, refresh) {
			const cacheKey = JSON.stringify([key, refresh]);
			let entry = this.readers.get(cacheKey);
			if (!entry) {
				entry = {
					reader: new Reader(key, this.ctx.sampleRate),
					references: 0
				};
				this.readers.set(cacheKey, entry);
			}
			entry.references++;
			const current = entry;
			let released = false;
			return {
				reader: current.reader,
				release: () => {
					if (released) return;
					released = true;
					if (--current.references === 0) {
						current.reader.dispose();
						if (this.readers.get(cacheKey) === current) this.readers.delete(cacheKey);
					}
				}
			};
		}
		add(source) {
			this.tracks.add(source);
		}
		remove(source) {
			this.tracks.delete(source);
			if (this.preparedStart?.tracks.some((track) => track.source === source)) this.preparedStart = null;
			this.joining.delete(source);
			if (![...this.tracks].some((track) => track.key)) {
				this.pause();
				this.context?.close();
				this.context = null;
			}
		}
		dispose() {
			document.removeEventListener("visibilitychange", this.visibilityChange);
			this.pause();
			for (const entry of this.readers.values()) entry.reader.dispose();
			this.readers.clear();
			this.context?.close();
			this.context = null;
		}
		resume() {
			if (!this.context || document.hidden) return Promise.resolve();
			if (this.context.state === "running") {
				this.service();
				return Promise.resolve();
			}
			return this.context.resume().then(() => this.service()).catch(() => {});
		}
		files() {
			return [...this.tracks].filter((source) => source.key && source.key !== "microphone" && !source.failed);
		}
		get status() {
			const files = this.files();
			if (files.some((source) => !source.ready)) return "Loading audio...";
			if (this.requested && files.length && !this.running) return this.context?.state === "running" ? "Buffering audio..." : "Tap to enable audio";
			if (!this.requested && files.some((source) => source.analysisPending)) return "Loading audio analysis...";
			if (!this.requested && files.some((source) => source.analysisUnavailable)) return "Audio analysis unavailable";
			if ([...this.tracks].some((source) => source.failed)) return "Audio unavailable";
			return "";
		}
		wrap(time, duration = this.duration) {
			const wrapped = (time % duration + duration) % duration;
			return wrapped < 1e-7 || duration - wrapped < 1e-7 ? 0 : wrapped;
		}
		position(clock = this.context?.currentTime ?? this.anchorClock) {
			return this.wrap(this.anchorTime + (this.running ? Math.max(0, clock - this.anchorClock) : 0));
		}
		tick(time, playing, duration, followTime = false) {
			const nextDuration = Math.max(.01, duration);
			if (nextDuration !== this.duration) {
				const position = this.running ? this.position() : time;
				this.duration = nextDuration;
				this.seek(position);
			}
			if (!this.files().length) {
				this.pause();
				this.anchorTime = time;
				return null;
			}
			if (!playing) {
				if (this.requested || this.running) this.pause();
				this.anchorTime = Math.max(0, time);
			} else if (!this.requested) {
				this.anchorTime = Math.max(0, time);
				this.requested = true;
				if (this.timer === null) this.timer = setInterval(() => this.service(), 100);
			}
			if (followTime && playing && this.running && Math.abs(this.position() - this.wrap(time)) > .15) this.seek(time);
			this.service();
			return this.running ? this.position() : this.anchorTime;
		}
		reset(time) {
			this.epoch++;
			this.controller.abort();
			this.controller = new AbortController();
			this.anchorTime = Math.max(0, Number.isFinite(time) ? time : 0);
			this.running = false;
			this.loading = false;
			this.joining.clear();
			for (const source of this.tracks) source.stopPlayback();
		}
		seek(time) {
			this.reset(time);
			this.service();
		}
		pause() {
			const time = this.running ? this.position() : this.anchorTime;
			this.requested = false;
			this.reset(time);
			if (this.timer !== null) clearInterval(this.timer);
			this.timer = null;
		}
		ready(source) {
			if (this.running && source.ready && !source.scheduled && !this.joining.has(source)) this.join(source);
			else this.service();
		}
		async prepare(source, position, duration, signal, clipDuration = this.duration) {
			const result = [];
			let offset = 0;
			while (offset < duration - 1e-7) {
				signal.throwIfAborted();
				const time = this.wrap(position + offset, clipDuration);
				const length = Math.min(duration - offset, clipDuration - time);
				const chunks = await source.preparePlayback(time, length, signal);
				if (!chunks) return null;
				for (const chunk of chunks) result.push({
					...chunk,
					start: chunk.start + offset,
					fadeIn: chunk.fadeIn || time === 0 && chunk.start === 0,
					fadeOut: chunk.fadeOut || Math.abs(time + chunk.start + chunk.duration - clipDuration) < 1e-4
				});
				offset += length;
			}
			return result;
		}
		demoReady(time, duration) {
			const files = this.files();
			const prepared = this.preparedStart;
			return !files.length || !!prepared && prepared.duration === Math.max(.01, duration) && time >= prepared.time - 1e-6 && time - prepared.time <= .1 && time - prepared.time < prepared.lead && files.length === prepared.tracks.length && prepared.tracks.every(({ source, loop }) => files.includes(source) && source.settings.loop === loop);
		}
		get demoStalled() {
			return this.requested && this.files().length > 0 && (!this.running || this.context?.state !== "running");
		}
		get demoNeedsInteraction() {
			return this.files().length > 0 && this.context?.state === "suspended" && !navigator.userActivation.hasBeenActive;
		}
		async prepareDemoStart(time, duration, signal) {
			const files = this.files();
			if (this.demoReady(time, duration)) return;
			const preparation = ++this.preparation;
			const clipDuration = Math.max(.01, duration);
			const lead = Math.min(3, clipDuration - this.wrap(time, clipDuration));
			const tracks = await Promise.all(files.map(async (source) => {
				await source.start();
				signal.throwIfAborted();
				const loop = source.settings.loop;
				const chunks = await this.prepare(source, time, lead, signal, clipDuration);
				if (!chunks) throw new Error(source.status || "Audio unavailable");
				return {
					source,
					loop,
					chunks
				};
			}));
			signal.throwIfAborted();
			if (preparation === this.preparation) this.preparedStart = {
				time,
				duration: clipDuration,
				lead,
				tracks
			};
		}
		async join(source) {
			const epoch = this.epoch;
			const signal = this.controller.signal;
			this.joining.add(source);
			let from = this.ctx.currentTime + .05;
			try {
				while (this.running && epoch === this.epoch && from < this.scheduledUntil - 1e-7) {
					const until = this.scheduledUntil;
					const chunks = await this.prepare(source, this.position(from), until - from, signal);
					if (!chunks || epoch !== this.epoch || !this.running) return;
					source.schedule(chunks, from, Math.max(0, this.ctx.currentTime + .05 - from));
					from = until;
				}
			} catch {} finally {
				if (epoch === this.epoch) this.joining.delete(source);
			}
		}
		service() {
			if (!this.requested || document.hidden || this.context?.state !== "running") return;
			const now = this.context.currentTime;
			if (this.running && this.scheduledUntil - now < .1) this.reset(this.position(Math.min(now, this.scheduledUntil)));
			if (this.loading || this.running && this.scheduledUntil - now >= 4) return;
			const files = this.files().filter((source) => !this.joining.has(source));
			if (!files.length || !this.running && files.some((source) => !source.ready)) return;
			const epoch = this.epoch;
			const signal = this.controller.signal;
			const starting = !this.running;
			const position = starting ? this.wrap(this.anchorTime) : this.position(this.scheduledUntil);
			const prepared = this.preparedStart;
			if (starting && prepared && this.demoReady(position, this.duration)) {
				const skip = Math.max(0, position - prepared.time);
				const start = now + .015;
				this.preparedStart = null;
				this.anchorTime = position;
				this.anchorClock = start;
				this.running = true;
				this.scheduledUntil = start + prepared.lead - skip;
				for (const { source, chunks } of prepared.tracks) source.schedule(chunks, start - skip, skip);
				return;
			}
			const duration = starting ? 5 : 1;
			const when = this.scheduledUntil;
			this.loading = true;
			Promise.all(files.filter((source) => source.ready).map(async (source) => ({
				source,
				chunks: await this.prepare(source, position, duration, signal)
			}))).then((prepared) => {
				if (epoch !== this.epoch || !this.requested || document.hidden || this.context?.state !== "running") return;
				if (!prepared.some((entry) => entry.chunks !== null)) return;
				if (!starting && this.ctx.currentTime >= when - .01) {
					this.reset(this.position(Math.min(this.ctx.currentTime, this.scheduledUntil)));
					return;
				}
				const start = starting ? this.ctx.currentTime + .05 : when;
				if (starting) {
					this.anchorTime = position;
					this.anchorClock = start;
					this.running = true;
				}
				for (const entry of prepared) if (entry.chunks) entry.source.schedule(entry.chunks, start);
				this.scheduledUntil = start + duration;
			}).catch(() => {}).finally(() => {
				if (epoch === this.epoch) this.loading = false;
			});
		}
	}
	class AudioAnalysis {
		pixels = /* @__PURE__ */ new Float32Array(4096);
		frequency = /* @__PURE__ */ new Uint8Array(512);
		magnitudes = /* @__PURE__ */ new Float32Array(512);
		waveform = /* @__PURE__ */ new Float32Array(1024);
		smoothVolume = 0;
		constructor() {
			this.magnitudes.fill(-Infinity);
			for (let i = 0; i < 512; i++) this.pixels[(512 + i) * 4] = .5;
		}
		update(position, settings, rate, active, gain, playing, reset, delta, fileDuration = 0, minDecibels = -100, maxDecibels = -30, volumeLimit = 1) {
			const decibelGain = gain > 0 ? 20 * Math.log10(gain) : -Infinity;
			const spectrum = (index) => {
				const decibels = this.magnitudes[index] + decibelGain;
				const min = minDecibels;
				const max = maxDecibels;
				return Math.floor(Math.max(0, Math.min(255, 255 * (decibels - min) / (max - min)))) / 255;
			};
			let volumeRaw = 0;
			let peak = 0;
			let bass = 0;
			let mids = 0;
			let treble = 0;
			let brightness = 0;
			if (active) {
				let squares = 0;
				for (const sample of this.waveform) {
					squares += sample * sample;
					peak = Math.max(peak, Math.abs(sample));
				}
				volumeRaw = Math.min(volumeLimit, Math.sqrt(squares / this.waveform.length));
				peak = Math.min(1, peak * gain);
				const counts = [
					0,
					0,
					0
				];
				const bands = [
					0,
					0,
					0
				];
				let weight = 0;
				let weightedFrequency = 0;
				for (let i = 0; i < 512; i++) {
					const hz = i * rate / 1024;
					const amplitude = Math.pow(10, this.magnitudes[i] / 20) * gain;
					weight += amplitude;
					weightedFrequency += amplitude * hz;
					const band = hz >= 20 && hz < 250 ? 0 : hz >= 250 && hz < 4e3 ? 1 : hz >= 4e3 && hz <= 2e4 ? 2 : -1;
					if (band >= 0) {
						counts[band]++;
						bands[band] += spectrum(i);
					}
				}
				[bass, mids, treble] = bands.map((value, i) => counts[i] ? value / counts[i] : 0);
				brightness = weight > 0 ? Math.min(1, weightedFrequency / weight / (rate / 2)) : 0;
			}
			if (!active || reset) this.smoothVolume = volumeRaw;
			else if (playing) this.smoothVolume += (volumeRaw - this.smoothVolume) * (1 - Math.exp(-delta / .15));
			for (let i = 0; i < 512; i++) {
				this.pixels[i * 4] = active ? spectrum(i) : 0;
				this.pixels[(512 + i) * 4] = active ? Math.max(0, Math.min(1, this.waveform[i * 2] * gain * .5 + .5)) : .5;
			}
			const beatPosition = (position - settings.bpm_samples_delay / rate) * settings.bpm / 60;
			const hasBeat = active && beatPosition >= 0;
			const beat = hasBeat ? beatPosition : 0;
			const phase = hasBeat ? beat - Math.floor(beat) : 0;
			const pulse = hasBeat ? Math.exp(-phase * 12) : 0;
			this.pixels.set([
				volumeRaw * gain,
				this.smoothVolume * gain,
				peak
			], 1);
			this.pixels.set([
				bass,
				mids,
				treble
			], 5);
			this.pixels.set([
				brightness,
				active ? 1 : 0,
				settings.bpm
			], 9);
			this.pixels.set([
				beat,
				phase,
				pulse
			], 13);
			this.pixels.set([
				fileDuration,
				fileDuration > 0 ? position : 0,
				volumeRaw
			], 17);
			return this.pixels;
		}
	}
	class AudioTextureSource {
		uniformName;
		key;
		refresh;
		transport;
		context = null;
		analyser = null;
		outputGain = null;
		playbackGain = 1;
		stream = null;
		playback = /* @__PURE__ */ new Set();
		failed = false;
		failure = "";
		disposed = false;
		loading = false;
		loadingTask = null;
		enabled = false;
		time = 0;
		playing = true;
		lastTime = null;
		lastUpdate = 0;
		analysis = new AudioAnalysis();
		pixels = this.analysis.pixels;
		frequency = this.analysis.frequency;
		magnitudes = this.analysis.magnitudes;
		waveform = this.analysis.waveform;
		metadataReady = false;
		reader = null;
		captureReader = null;
		releaseReader = null;
		analysisOpen = null;
		windowTime = null;
		windowLoop = false;
		requestedWindow = null;
		analysisErrorTime = null;
		audioWindow = null;
		analysisLoad = null;
		analysisError = false;
		sampledTime = null;
		sampledLoop = false;
		_settings;
		clipMuted = false;
		constructor(uniformName, key, refresh, settings, transport) {
			this.uniformName = uniformName;
			this.key = key;
			this.refresh = refresh;
			this.transport = transport;
			this.transport.add(this);
			this._settings = settings;
			sources.set(uniformName, this);
			allSources.add(this);
		}
		get settings() {
			return this._settings;
		}
		set settings(value) {
			const previousVolume = this._settings.volume;
			const previousLoop = this._settings.loop;
			this._settings = value;
			if (previousVolume !== value.volume) this.setMuted(muted);
			if (previousLoop !== value.loop && this.scheduled) {
				this.stopPlayback();
				this.transport.ready(this);
			}
		}
		setMuted(value) {
			if (this.context && this.outputGain) this.outputGain.gain.setTargetAtTime(value || this.clipMuted ? 0 : volume * this.playbackGain * this.settings.volume, this.context.currentTime, .01);
		}
		setClipMuted(value) {
			if (this.clipMuted === value) return;
			this.clipMuted = value;
			this.setMuted(muted);
		}
		setPlaybackGain(value) {
			if (this.playbackGain === value) return;
			this.playbackGain = value;
			this.setMuted(muted);
		}
		get sampleRate() {
			return this.context?.sampleRate ?? null;
		}
		get playbackReady() {
			return this.loaded && this.context?.state === "running";
		}
		get loaded() {
			return this.ready && !this.failed && (this.key !== "microphone" || !!this.stream?.active);
		}
		get status() {
			if (this.disposed) return "";
			if (this.failed) return this.failure ? `Audio unavailable: ${this.failure}` : "Audio unavailable. Refresh the source to retry.";
			if (this.loading) return "Loading and decoding audio...";
			if (this.analysisLoad) return "Loading audio analysis...";
			if (!this.playing && this.analysisUnavailable) return "Audio analysis unavailable for this position or format in this browser.";
			if (this.context && this.context.state !== "running") return "Audio will start on your next interaction.";
			return "";
		}
		get scheduled() {
			return [...this.playback].some((entry) => !entry.stopping);
		}
		get audible() {
			const now = this.context?.currentTime ?? 0;
			return [...this.playback].some((entry) => !entry.stopping && entry.when <= now && entry.end > now);
		}
		get ready() {
			return this.enabled && !this.disposed && this.metadataReady;
		}
		get analysisPending() {
			return this.analysisOpen !== null || this.analysisLoad !== null;
		}
		get analysisUnavailable() {
			return this.analysisError && (this.windowTime !== this.position() || this.windowLoop !== (this.key !== "microphone" && this.settings.loop));
		}
		resumeFromInteraction() {
			if (!this.enabled || this.disposed) return Promise.resolve();
			return this.transport.resume();
		}
		start() {
			if (this.loadingTask) return this.loadingTask;
			this.loadingTask = this.initialize().finally(() => {
				this.loadingTask = null;
			});
			return this.loadingTask;
		}
		async initialize() {
			if (this.disposed || !this.key || this.failed) return;
			if (this.enabled) {
				this.transport.resume();
				return;
			}
			this.loading = true;
			try {
				this.context = this.transport.ctx;
				this.analyser = this.context.createAnalyser();
				this.analyser.fftSize = 1024;
				if (this.key === "microphone") {
					const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
					if (this.disposed) {
						stream.getTracks().forEach((track) => track.stop());
						return;
					}
					this.stream = stream;
					this.context.createMediaStreamSource(stream).connect(this.analyser);
				} else {
					this.outputGain = this.context.createGain();
					this.outputGain.gain.value = muted || this.clipMuted ? 0 : volume * this.playbackGain * this.settings.volume;
					this.analyser.connect(this.outputGain);
					this.outputGain.connect(this.context.destination);
				}
				this.enabled = true;
				setTextureUrlFailure(this.uniformName);
				this.transport.resume();
				if (this.key !== "microphone") {
					const acquired = this.transport.acquire(this.key, this.refresh);
					this.reader = acquired.reader;
					this.releaseReader = acquired.release;
					this.analysisOpen = acquired.reader.ready;
					await this.analysisOpen;
					this.analysisOpen = null;
					if (!this.disposed) {
						this.metadataReady = true;
						if (!this.settings.libraryItem) rememberSource?.(this.key);
					}
				}
			} catch (error) {
				if (!this.disposed) {
					this.failed = true;
					this.failure = error instanceof Error ? error.message : String(error);
					this.release();
					setTextureUrlFailure(this.uniformName, this.key);
				}
			} finally {
				this.loading = false;
				this.transport.ready(this);
			}
		}
		async preparePlayback(position, duration, signal) {
			if (!this.reader || this.disposed || this.failed) return null;
			try {
				return await this.reader.chunks(position, duration, this.settings.loop, signal);
			} catch (error) {
				if (!signal.aborted && !this.disposed) {
					this.failed = true;
					this.failure = error instanceof Error ? error.message : String(error);
					this.stopPlayback();
					setTextureUrlFailure(this.uniformName, this.key);
				}
				return null;
			}
		}
		schedule(chunks, when, skip = 0) {
			if (!this.ready || !this.context || !this.analyser) return;
			const starting = !this.scheduled;
			let first = true;
			for (const chunk of chunks) {
				const skipped = Math.max(0, skip - chunk.start);
				const length = chunk.duration - skipped;
				if (length <= 1e-7) continue;
				const start = when + chunk.start + skipped;
				const source = this.context.createBufferSource();
				source.buffer = chunk.buffer;
				const gain = this.context.createGain();
				const fade = Math.min(.005, length / 2);
				gain.gain.setValueAtTime(1, start);
				if (chunk.fadeIn || starting && first) {
					gain.gain.setValueAtTime(0, start);
					gain.gain.linearRampToValueAtTime(1, start + fade);
				}
				if (chunk.fadeOut) {
					gain.gain.setValueAtTime(1, start + length - fade);
					gain.gain.linearRampToValueAtTime(0, start + length);
				}
				source.connect(gain);
				gain.connect(this.analyser);
				const entry = {
					source,
					gain,
					when: start,
					end: start + length,
					stopping: false
				};
				this.playback.add(entry);
				source.onended = () => {
					this.playback.delete(entry);
					source.disconnect();
					gain.disconnect();
					source.buffer = null;
				};
				source.start(start, chunk.offset + skipped, length);
				first = false;
			}
		}
		stopPlayback() {
			const now = this.context?.currentTime ?? 0;
			for (const entry of this.playback) {
				if (entry.stopping) continue;
				entry.stopping = true;
				if (entry.when > now || this.disposed || this.context?.state !== "running") {
					entry.source.onended = null;
					entry.source.stop();
					entry.source.disconnect();
					entry.gain.disconnect();
					this.playback.delete(entry);
				} else {
					const parameter = entry.gain.gain;
					if (typeof parameter.cancelAndHoldAtTime === "function") parameter.cancelAndHoldAtTime(now);
					else {
						const value = parameter.value;
						parameter.cancelScheduledValues(now);
						parameter.setValueAtTime(value, now);
					}
					entry.gain.gain.linearRampToValueAtTime(0, now + .005);
					entry.source.stop(now + .005);
				}
			}
		}
		requestAnalysis(time, loop) {
			if (this.disposed || this.windowTime === time && this.windowLoop === loop) return;
			const reader = this.captureReader ?? this.reader;
			if (!reader || this.analysisOpen || this.analysisUnavailable && this.analysisErrorTime === time) return;
			this.requestedWindow = {
				time,
				loop
			};
			if (this.analysisLoad) return;
			this.analysisLoad = (async () => {
				while (this.requestedWindow && !this.disposed) {
					const request = this.requestedWindow;
					this.requestedWindow = null;
					try {
						const buffer = await reader.window(request.time, request.loop);
						if (this.disposed) return;
						const latest = this.requestedWindow;
						if (latest && (latest.time !== request.time || latest.loop !== request.loop)) continue;
						if (this.position() !== request.time || (this.key !== "microphone" && this.settings.loop) !== request.loop) continue;
						this.audioWindow = new Window(buffer);
						this.windowTime = request.time;
						this.windowLoop = request.loop;
						this.sampledTime = null;
						this.analysisError = false;
						this.analysisErrorTime = null;
						if (latest?.time === request.time && latest.loop === request.loop) this.requestedWindow = null;
					} catch {
						if (!this.disposed) {
							this.analysisError = true;
							this.analysisErrorTime = request.time;
						}
					}
				}
			})().finally(() => {
				this.analysisLoad = null;
			});
		}
		async waitFor(task, signal) {
			let timer;
			try {
				return await Promise.race([task, new Promise((_, reject) => {
					const check = () => {
						if (signal?.cancelled || this.disposed) reject(new DOMException("Capture cancelled", "AbortError"));
					};
					check();
					timer = setInterval(check, 50);
				})]);
			} finally {
				clearInterval(timer);
			}
		}
		async fileWaveformReader() {
			if (this.key === "microphone" || this.disposed) return null;
			await this.start();
			const reader = this.reader;
			if (!reader || this.failed) return null;
			await reader.ready;
			return this.disposed ? null : reader;
		}
		async captureAudio(duration, signal) {
			await this.waitFor(this.start(), signal);
			if (signal?.cancelled) throw new DOMException("Capture cancelled", "AbortError");
			if (this.key !== "microphone") {
				const reader = this.reader;
				if (!reader || this.failed) throw new Error(`Unable to read audio for ${this.uniformName}. Check the source URL, codec support, and CORS permissions.`);
				await this.waitFor(reader.ready, signal);
				const loop = this.settings.loop;
				return {
					read: (time, frames) => this.waitFor(reader.read(time, frames, loop, 48e3), signal),
					loop,
					volume: this.settings.volume,
					restore() {}
				};
			}
			if (!this.stream?.active || !this.context) throw new Error(`Microphone input is unavailable for ${this.uniformName}.`);
			const mimeType = ["audio/webm;codecs=opus", "audio/mp4"].find((type) => MediaRecorder.isTypeSupported(type));
			const recorder = new MediaRecorder(this.stream, mimeType ? { mimeType } : void 0);
			const chunks = [];
			let timer;
			let cancellation;
			try {
				await new Promise((resolve, reject) => {
					recorder.ondataavailable = (event) => {
						if (event.data.size) chunks.push(event.data);
					};
					recorder.onerror = () => reject(/* @__PURE__ */ new Error(`Microphone recording failed for ${this.uniformName}.`));
					recorder.onstop = () => resolve();
					recorder.onstart = () => {
						timer = setTimeout(() => {
							if (recorder.state !== "inactive") recorder.stop();
						}, duration * 1e3);
					};
					cancellation = setInterval(() => {
						if ((signal?.cancelled || this.disposed) && recorder.state !== "inactive") recorder.stop();
					}, 50);
					recorder.start();
				});
			} finally {
				clearTimeout(timer);
				clearInterval(cancellation);
				if (recorder.state !== "inactive") recorder.stop();
			}
			if (signal?.cancelled || this.disposed) throw new DOMException("Capture cancelled", "AbortError");
			const reader = new Reader(new Blob(chunks, { type: recorder.mimeType }), this.context.sampleRate);
			try {
				await this.waitFor(reader.ready, signal);
			} catch (error) {
				reader.dispose();
				throw error;
			}
			const previous = this.captureReader;
			this.captureReader = reader;
			this.audioWindow = null;
			this.windowTime = null;
			this.sampledTime = null;
			return {
				read: (time, frames) => this.waitFor(reader.read(time, frames, false, 48e3), signal),
				loop: false,
				volume: this.settings.volume,
				restore: () => {
					reader.dispose();
					this.captureReader = previous;
					this.audioWindow = null;
					this.windowTime = null;
					this.sampledTime = null;
				}
			};
		}
		async preparePaused(time) {
			await this.start();
			if (this.disposed) return;
			this.update(time, false);
			while (this.analysisLoad && !this.disposed) await this.analysisLoad;
			if (!this.disposed && !this.playing && this.time === time) this.update(time, false);
			if (this.key && this.key !== "microphone" && (this.failed || this.analysisUnavailable)) throw new Error(`Audio data is unavailable for ${this.uniformName}.`);
		}
		position() {
			const duration = this.reader?.duration;
			if (this.key !== "microphone" && duration && Number.isFinite(duration)) return this.settings.loop ? this.time % duration : Math.min(this.time, duration);
			return this.time;
		}
		update(time = this.time, playing = this.playing) {
			if (!this.disposed) sources.set(this.uniformName, this);
			const now = performance.now() / 1e3;
			const delta = this.lastUpdate ? Math.max(0, now - this.lastUpdate) : 0;
			const jumped = this.lastTime !== null && (time < this.lastTime || Math.abs(time - this.lastTime) > Math.max(.15, delta * 2));
			this.time = Number.isFinite(time) ? Math.max(0, time) : 0;
			this.playing = playing;
			const duration = this.reader?.duration;
			const ended = this.key !== "microphone" && !this.settings.loop && duration !== void 0 && Number.isFinite(duration) && this.time >= duration;
			const position = this.position();
			const loop = this.key !== "microphone" && this.settings.loop;
			const needsAnalysis = !playing || this.key !== "microphone" && !this.audible;
			if (needsAnalysis && (this.reader || this.captureReader) && !ended) this.requestAnalysis(position, loop);
			const offline = needsAnalysis && this.audioWindow !== null && this.windowTime === position && this.windowLoop === loop;
			const active = this.enabled && !ended && (offline || !needsAnalysis && this.context?.state === "running" && (this.key === "microphone" ? this.stream?.active : this.audible));
			if (!active) this.sampledTime = null;
			const sampled = offline && (this.sampledTime !== position || this.sampledLoop !== loop);
			if (active && this.analyser && (!offline && playing || sampled)) {
				if (sampled) {
					this.audioWindow.sample(512.5 / (this.sampleRate ?? 48e3), false, this.waveform, this.frequency, this.magnitudes, this.analyser.minDecibels, this.analyser.maxDecibels);
					this.sampledTime = position;
					this.sampledLoop = loop;
				} else {
					this.analyser.getByteFrequencyData(this.frequency);
					this.analyser.getFloatFrequencyData(this.magnitudes);
					this.analyser.getFloatTimeDomainData(this.waveform);
					this.sampledTime = null;
				}
			}
			const fileDuration = this.key !== "microphone" && duration !== void 0 && Number.isFinite(duration) && duration > 0 ? duration : 0;
			this.analysis.update(position, this.settings, this.sampleRate ?? 48e3, !!active && !this.clipMuted, this.settings.volume * this.playbackGain, playing, !!sampled || jumped && playing, delta, fileDuration, this.analyser?.minDecibels, this.analyser?.maxDecibels);
			this.lastTime = this.time;
			this.lastUpdate = now;
			return this.pixels;
		}
		mixInto(waveform, raw) {
			if (this.clipMuted || !this.pixels[10]) return false;
			const gain = this.settings.volume * this.playbackGain;
			for (let i = 0; i < this.waveform.length; i++) {
				waveform[i] += this.waveform[i] * gain;
				raw[i] += this.waveform[i];
			}
			return true;
		}
		release() {
			this.enabled = false;
			this.releaseReader?.();
			this.releaseReader = null;
			this.reader = null;
			this.captureReader?.dispose();
			this.captureReader = null;
			this.requestedWindow = null;
			this.audioWindow = null;
			this.windowTime = null;
			this.sampledTime = null;
			this.stopPlayback();
			this.stream?.getTracks().forEach((track) => track.stop());
			this.stream = null;
			this.context = null;
			this.analyser?.disconnect();
			this.outputGain?.disconnect();
			this.analyser = null;
			this.outputGain = null;
		}
		dispose() {
			this.disposed = true;
			allSources.delete(this);
			if (sources.get(this.uniformName) === this) sources.delete(this.uniformName);
			this.release();
			this.transport.remove(this);
		}
	}
	class CombinedAudioTexture {
		compressLevels;
		analysis = new AudioAnalysis();
		raw = /* @__PURE__ */ new Float32Array(1024);
		window = new Window({
			numberOfChannels: 1,
			length: 1024,
			sampleRate: 48e3,
			getChannelData: () => this.analysis.waveform
		});
		settings = {
			...audioSettings({
				volume: 1,
				loop: false
			}),
			bpm: 0
		};
		lastTime = null;
		lastUpdate = 0;
		constructor(compressLevels = false) {
			this.compressLevels = compressLevels;
		}
		compressLevel(level) {
			const knee = .5;
			const headroom = .5;
			return level <= knee ? level : knee - headroom * Math.expm1(-(level - knee) / headroom);
		}
		update(sources, time, playing, sampleRate = 48e3) {
			const now = performance.now() / 1e3;
			const delta = this.lastUpdate ? Math.max(0, now - this.lastUpdate) : 0;
			const jumped = this.lastTime !== null && (time < this.lastTime || Math.abs(time - this.lastTime) > Math.max(.15, delta * 2));
			this.analysis.waveform.fill(0);
			this.raw.fill(0);
			let active = false;
			for (const source of sources) active = source.mixInto(this.analysis.waveform, this.raw) || active;
			const silent = this.analysis.waveform.every((sample) => sample === 0);
			if (active && !silent) this.window.sample(512.5 / 48e3, false, this.analysis.waveform, this.analysis.frequency, this.analysis.magnitudes, -100, -30);
			else this.analysis.magnitudes.fill(-Infinity);
			const volumeLimit = this.compressLevels ? Infinity : 1;
			const pixels = this.analysis.update(0, this.settings, sampleRate, active, 1, playing, !playing || jumped || silent, delta, 0, -100, -30, volumeLimit);
			if (this.compressLevels) {
				pixels[1] = this.compressLevel(pixels[1]);
				pixels[2] = this.compressLevel(pixels[2]);
			}
			let squares = 0;
			for (const sample of this.raw) squares += sample * sample;
			pixels[19] = Math.min(1, Math.sqrt(squares / this.raw.length));
			pixels[13] = 0;
			pixels[14] = 0;
			pixels[15] = 0;
			this.lastTime = time;
			this.lastUpdate = now;
			return pixels;
		}
	}
	return {
		AudioTransport,
		AudioTextureSource,
		CombinedAudioTexture,
		audioSettings,
		audioMuted,
		setAudioMuted,
		audioVolume,
		setAudioVolume,
		masterChanges,
		activateAudioSource,
		audioSourceStatus,
		audioSourceLoaded,
		audioSampleRate,
		resumeAudioSources
	};
}
var { AudioTransport, AudioTextureSource, CombinedAudioTexture, audioSettings, audioMuted, setAudioMuted, audioVolume, setAudioVolume, masterChanges, activateAudioSource, audioSourceStatus, audioSourceLoaded, audioSampleRate, resumeAudioSources } = createAudioRuntime(AudioWindow, setTextureUrlFailure, AudioReader, true, (url) => recentAudioUrls.remember(url));
//#endregion
//#region src/shaderlibrary/utils/audioSourceUrl.ts
function audioSourceUrl(source) {
	if (!/^https?:\/\/drive\.google\.com\//i.test(source)) return source;
	const url = new URL(source);
	const id = url.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]+)/)?.[1] ?? (url.pathname === "/uc" ? url.searchParams.get("id") : null);
	return id ? new URL(`/api/audio-source?id=${encodeURIComponent(id)}`, location.origin).href : source;
}
function demoAudioSourceUrl(source) {
	const url = new URL(audioSourceUrl(source), location.href);
	if (/^https?:$/.test(url.protocol) && url.origin !== location.origin) {
		const proxy = new URL("/api/audio-source", location.origin);
		proxy.searchParams.set("url", source);
		const scope = location.pathname.match(/^\/(demo|sketch)\/[^/]+\/?$/)?.[1];
		const token = new URLSearchParams(location.search).get("public");
		if (scope && token) proxy.searchParams.set(scope, token);
		return proxy.href;
	}
	return url.href;
}
//#endregion
export { getTexturePreviewOverride as A, textureColorSpace as B, UPLOAD_TEXTURE_KEY as C, forgetRecentTextureUrl as D, categories as E, rememberRecentTextureUrl as F, requestTextureUrlRefresh as I, setTexturePreviewOverride as L, getTextureUrlRefresh as M, previewUrl as N, getRecentTextureUrls as O, registerPackagedTexture as P, setTextureUrlFailure as R, NO_WEBCAM_URL as S, allKeys as T, textureGroups as V, resumeAudioSources as _, CombinedAudioTexture as a, AudioReader as b, audioMuted as c, audioSourceLoaded as d, audioSourceStatus as f, recentAudioUrls as g, masterChanges as h, AudioTransport as i, getTextureUrlFailure as j, getTextureCategory as k, audioSampleRate as l, audioVolume as m, demoAudioSourceUrl as n, MIXED_AUDIO_UNIFORMS as o, audioTextures_exports as p, AudioTextureSource as r, activateAudioSource as s, audioSourceUrl as t, audioSettings as u, setAudioMuted as v, WEBCAM_TEXTURE_KEY as w, DEFAULT_TEXTURE_KEY as x, setAudioVolume as y, splatSpriteUrl as z };
