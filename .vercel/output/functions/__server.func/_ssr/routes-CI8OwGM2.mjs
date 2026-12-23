import { r as __toESM } from "../_runtime.mjs";
import { d as require_jsx_runtime, f as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Orbit, i as RefreshCw, o as ImagePlus, r as Trash2, s as Download, t as X } from "../_libs/lucide-react.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CI8OwGM2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ASPECTS$1 = /* @__PURE__ */ new Set([
	"1:1",
	"16:9",
	"9:16",
	"4:3",
	"3:4",
	"3:2",
	"2:3",
	"2:1",
	"1:2"
]);
var MAX_IMAGE = 55e5;
var MAX_PROMPT = 4e3;
function validate(input) {
	if (!input || typeof input !== "object") throw new Error("Missing request.");
	const raw = input;
	const imageDataUrl = raw.imageDataUrl;
	const prompt = raw.prompt;
	const aspectRatio = raw.aspectRatio;
	const quality = raw.quality;
	const resolution = raw.resolution;
	if (typeof imageDataUrl !== "string" || !/^data:image\/(jpeg|png|webp);base64,/.test(imageDataUrl)) throw new Error("Reference photo must be a JPEG, PNG, or WebP.");
	if (imageDataUrl.length > MAX_IMAGE) throw new Error("That photo is too large. Try a smaller image.");
	if (typeof prompt !== "string" || prompt.trim().length < 8 || prompt.length > MAX_PROMPT) throw new Error("Prompt is missing or too long.");
	if (typeof aspectRatio !== "string" || !ASPECTS$1.has(aspectRatio)) throw new Error("Unsupported aspect ratio.");
	if (quality !== "low" && quality !== "medium") throw new Error("Unsupported quality.");
	if (resolution !== "1k" && resolution !== "2k") throw new Error("Unsupported resolution.");
	return {
		imageDataUrl,
		prompt: prompt.trim(),
		aspectRatio,
		quality,
		resolution
	};
}
function validateStill(input) {
	if (!input || typeof input !== "object") throw new Error("Missing request.");
	const imageDataUrl = input.imageDataUrl;
	if (typeof imageDataUrl !== "string" || !/^data:image\/(jpeg|png|webp);base64,/.test(imageDataUrl)) throw new Error("That frame could not be sent.");
	if (imageDataUrl.length > MAX_IMAGE) throw new Error("That frame is too large to orbit.");
	return { imageDataUrl };
}
function validateRequestId(input) {
	if (!input || typeof input !== "object") throw new Error("Missing video request.");
	const requestId = input.requestId;
	if (typeof requestId !== "string" || !/^[A-Za-z0-9-]{8,80}$/.test(requestId)) throw new Error("Missing video request.");
	return { requestId };
}
var startOrbit = createServerFn({ method: "POST" }).validator((input) => validateStill(input)).handler(createSsrRpc("9e3c4ce4fb2b812567abb85baf8a87882509b116b830b563ba3d66684089d517"));
var pollOrbit = createServerFn({ method: "POST" }).validator((input) => validateRequestId(input)).handler(createSsrRpc("0f60f3096b3e87bb6b0e20949093137ef317fe7c2d5b5fb882c30c4323b24a5a"));
var imagineReady = createServerFn({ method: "GET" }).handler(createSsrRpc("b6b6882cd6032a61184adadbac0807f319d69fd01aee08765046d64715b9a0c2"));
var editIdentity = createServerFn({ method: "POST" }).validator((input) => validate(input)).handler(createSsrRpc("4117701b912ef2c4b42480c73c99ee47f8afe2f2e10bad0e22da4015738963d7"));
var SALTS = [
	"A distinct moment, not a duplicate of any previous frame.",
	"A few seconds later, weight shifted, a new shutter click.",
	"Another genuine instant from the same setup.",
	"Fresh timing, same situation, not a copy."
];
function buildEditPrompt(opts) {
	const traits = opts.notes.trim();
	const direction = opts.direction.trim();
	const salt = SALTS[Math.abs(opts.variant) % SALTS.length];
	return [
		"Create a new photoreal photograph of the exact same person shown in the reference image.",
		"Lock facial identity. Keep the same face shape, eye shape and color, eyebrows, nose, lips, jawline, ears, skin tone, age, facial hair, moles, scars, freckles, and natural asymmetry.",
		"Do not beautify, de-age, reshape, change ethnicity, or swap in a similar-looking person.",
		"Do not copy the reference pose, crop, background, lighting, or clothing.",
		"Keep the same body type and age.",
		traits ? `Stable traits that must stay true: ${traits}.` : "",
		`New photograph: ${opts.scene}`,
		direction ? `Additional direction: ${direction}.` : "",
		"Exactly one person. No second face, no mirror twin, no collage, no contact sheet.",
		"Natural skin with pores, not plastic or airbrushed. No text, watermark, logo, or border.",
		salt
	].filter(Boolean).join(" ");
}
function buildCaption(opts) {
	const parts = [opts.trigger.trim(), opts.classWord];
	const notes = opts.notes.trim();
	if (notes) parts.push(notes);
	parts.push(opts.caption);
	return parts.join(", ");
}
function safeToken(trigger) {
	return trigger.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "subject";
}
var face = "The face stays large enough to read, sharply focused, and unobstructed. No sunglasses, hats that shade the eyes, or hands covering the face.";
var PACKS = [
	{
		id: "mixed",
		name: "Mixed set",
		blurb: "Light, place, and action in one starter sheet.",
		scenes: [
			{
				id: "window",
				label: "Window portrait",
				scene: `Close head-and-shoulders portrait, looking into the lens, soft daylight from a window at camera left, plain warm-gray wall, quiet neutral expression. ${face}`,
				caption: "close-up portrait, looking at camera, soft window light, plain warm gray wall, neutral expression, photoreal"
			},
			{
				id: "golden",
				label: "Golden hour",
				scene: `Chest-up three-quarter view outdoors, body turned about thirty degrees, warm late-afternoon sun, soft park bokeh, small natural smile. ${face}`,
				caption: "three-quarter portrait, golden hour sunlight, park background, slight smile, photoreal"
			},
			{
				id: "profile",
				label: "Rim profile",
				scene: `Clean side profile in a dark studio, a thin rim light tracing hair and cheek, face still readable, calm expression. ${face}`,
				caption: "side profile, dark studio, rim light, calm expression, photoreal"
			},
			{
				id: "street",
				label: "Overcast street",
				scene: `Waist-up candid on a city sidewalk, walking, overcast daylight, looking just past the camera, everyday clothes different from the reference. ${face}`,
				caption: "waist-up, walking on a city sidewalk, overcast daylight, candid, photoreal"
			},
			{
				id: "studio",
				label: "Full studio",
				scene: `Full-body standing portrait, even soft studio light, seamless light-gray backdrop, relaxed arms, plain contemporary clothes, camera at chest height. ${face}`,
				caption: "full body standing, soft studio light, seamless gray backdrop, relaxed pose, photoreal"
			},
			{
				id: "cafe",
				label: "Cafe sit",
				scene: `Seated at a small wooden cafe table, warm pendant light, both hands around a ceramic cup, glancing toward a window, face turned enough to identify. ${face}`,
				caption: "seated at a cafe table, warm interior light, holding a cup, looking aside, photoreal"
			},
			{
				id: "laugh",
				label: "Open shade",
				scene: `Medium close shot in open shade outdoors, genuine laugh, leafy green background, late morning, natural skin. ${face}`,
				caption: "medium close-up, laughing, open shade, leafy background, photoreal"
			},
			{
				id: "dusk",
				label: "Blue hour",
				scene: `Three-quarter medium shot from a slightly low angle at blue hour, distant city lights as bokeh, wearing a simple coat, calm expression. ${face}`,
				caption: "three-quarter medium shot, blue hour, city lights bokeh, coat, low angle, photoreal"
			}
		]
	},
	{
		id: "light",
		name: "Lighting",
		blurb: "Same kind of frame, eight different lights.",
		scenes: [
			{
				id: "noon",
				label: "Hard noon",
				scene: `Chest-up outdoor portrait in hard midday sun, crisp but not crushed shadows, pale concrete behind, neutral expression. ${face}`,
				caption: "chest-up portrait, harsh midday sun, concrete background, photoreal"
			},
			{
				id: "flat",
				label: "Overcast",
				scene: `Chest-up portrait under flat overcast sky in a park, even soft light, true color, slight smile. ${face}`,
				caption: "chest-up portrait, overcast daylight, park, slight smile, photoreal"
			},
			{
				id: "softbox",
				label: "Softbox",
				scene: `Classic headshot, one large softbox at forty-five degrees, dark gray background, neutral expression. ${face}`,
				caption: "studio headshot, single softbox, dark gray background, photoreal"
			},
			{
				id: "highkey",
				label: "High key",
				scene: `Bright high-key portrait beside a large window, airy white wall, gentle fill, calm look to camera. ${face}`,
				caption: "high-key portrait, window light, white wall, looking at camera, photoreal"
			},
			{
				id: "neon",
				label: "Night spill",
				scene: `Night portrait on a quiet street, a little colored neon spill in the background, face lit by a neutral practical so features stay true. ${face}`,
				caption: "night portrait, street, subtle neon background, face clearly lit, photoreal"
			},
			{
				id: "lamp",
				label: "Warm lamp",
				scene: `Indoor portrait lit by a single warm table lamp, dim room, face warmly lit and still detailed. ${face}`,
				caption: "indoor portrait, single warm lamp, dim room, photoreal"
			},
			{
				id: "backlit",
				label: "Backlit",
				scene: `Outdoor portrait with the sun behind, golden rim on the hair, face opened up by bounce from the ground, eyes clear. ${face}`,
				caption: "backlit portrait, golden rim light, face filled by bounce, photoreal"
			},
			{
				id: "north",
				label: "North light",
				scene: `Portrait in soft north light, even and cool, simple interior, true skin color, relaxed expression. ${face}`,
				caption: "portrait, soft north light, simple interior, true color, photoreal"
			}
		]
	},
	{
		id: "places",
		name: "Places",
		blurb: "Eight backgrounds. The person does not change.",
		scenes: [
			{
				id: "library",
				label: "Library",
				scene: `Standing in a quiet library aisle, warm wood and books behind, soft overhead light, waist-up, looking at camera. ${face}`,
				caption: "waist-up, library aisle, bookshelves, soft overhead light, photoreal"
			},
			{
				id: "rain",
				label: "Bus stop",
				scene: `Waiting at a rainy bus stop, coat with the hood down, cool wet daylight, glass and street behind, three-quarter view. ${face}`,
				caption: "three-quarter, rainy bus stop, coat, cool daylight, photoreal"
			},
			{
				id: "kitchen",
				label: "Kitchen",
				scene: `Standing in a home kitchen in morning light, simple counter behind, holding a mug, casual clothes. ${face}`,
				caption: "standing in a kitchen, morning light, holding a mug, photoreal"
			},
			{
				id: "boardwalk",
				label: "Boardwalk",
				scene: `On a beach boardwalk, bright overcast coastal light, ocean soft behind, wind in the hair, half-body. ${face}`,
				caption: "half-body, beach boardwalk, coastal light, ocean background, photoreal"
			},
			{
				id: "trail",
				label: "Overlook",
				scene: `Standing at a mountain trail overlook, distant hills, natural afternoon light, full torso, calm. ${face}`,
				caption: "outdoors, mountain overlook, afternoon light, photoreal"
			},
			{
				id: "glass",
				label: "Glass room",
				scene: `In a bright glass-walled room, city soft outside, diffused daylight, seated on a stool, contemporary clothes. ${face}`,
				caption: "seated, bright glass room, diffused daylight, city outside, photoreal"
			},
			{
				id: "platform",
				label: "Platform",
				scene: `On a night train platform, practical station lights, shallow depth, coat, looking slightly off camera. ${face}`,
				caption: "night train platform, station lights, coat, looking aside, photoreal"
			},
			{
				id: "sofa",
				label: "Living room",
				scene: `Seated on a sofa in a lived-in living room, one lamp, evening, relaxed, medium shot. ${face}`,
				caption: "seated on a sofa, evening lamp light, living room, photoreal"
			}
		]
	},
	{
		id: "motion",
		name: "Activities",
		blurb: "Doing something, face still readable.",
		scenes: [
			{
				id: "walk",
				label: "Walking",
				scene: `Walking toward the camera on a quiet street, mid-stride, daylight, arms natural, face lifted toward the lens. ${face}`,
				caption: "walking toward camera, mid-stride, street, daylight, photoreal"
			},
			{
				id: "read",
				label: "Reading",
				scene: `Sitting on outdoor steps with an open paperback, looking up from the page toward camera, afternoon light. ${face}`,
				caption: "sitting on steps, paperback book, looking up, afternoon light, photoreal"
			},
			{
				id: "cook",
				label: "Cooking",
				scene: `Standing at a stove in a home kitchen, glancing aside as if mid-task, wooden spoon in hand, morning light. ${face}`,
				caption: "cooking at a stove, kitchen, morning light, glancing aside, photoreal"
			},
			{
				id: "bike",
				label: "Bicycle",
				scene: `Standing beside a bicycle on a path, one hand on the handlebar, shaded daylight, three-quarter. ${face}`,
				caption: "standing with a bicycle, park path, shaded daylight, photoreal"
			},
			{
				id: "rail",
				label: "At the rail",
				scene: `Leaning lightly on a waterfront railing, looking back over the shoulder toward camera, late day. ${face}`,
				caption: "leaning on a railing, looking over shoulder, waterfront, late day, photoreal"
			},
			{
				id: "talk",
				label: "Mid laugh",
				scene: `Caught mid-conversation outdoors, one hand slightly raised, laughing, friend cropped out of frame so only this person remains. ${face}`,
				caption: "laughing mid-conversation, outdoors, one hand raised, photoreal"
			},
			{
				id: "door",
				label: "Doorway",
				scene: `Standing in an open doorway, half in soft interior shadow and half in daylight, looking at camera. ${face}`,
				caption: "standing in a doorway, mixed daylight and shadow, photoreal"
			},
			{
				id: "market",
				label: "Market",
				scene: `Walking through an outdoor market, produce stalls soft behind, carrying a small paper bag, face to camera. ${face}`,
				caption: "walking through an outdoor market, carrying a bag, daylight, photoreal"
			}
		]
	},
	{
		id: "angles",
		name: "Angles",
		blurb: "Distance and turn, for a model that knows the head.",
		scenes: [
			{
				id: "tight",
				label: "Tight front",
				scene: `Tight headshot, straight on, eyes to lens, soft even light, simple background. ${face}`,
				caption: "tight headshot, front view, eyes to camera, soft light, photoreal"
			},
			{
				id: "threeq",
				label: "Three-quarter",
				scene: `Head and shoulders turned forty-five degrees, eyes still toward the lens, soft light. ${face}`,
				caption: "head and shoulders, three-quarter view, looking at camera, photoreal"
			},
			{
				id: "side",
				label: "Profile",
				scene: `True profile, neutral background, soft light, shoulders included. ${face}`,
				caption: "true profile, shoulders in frame, neutral background, photoreal"
			},
			{
				id: "back",
				label: "Look back",
				scene: `Body facing away, head turned back over the shoulder toward the camera, medium shot, daylight. ${face}`,
				caption: "looking back over the shoulder, medium shot, daylight, photoreal"
			},
			{
				id: "high",
				label: "Slightly above",
				scene: `Camera a little above eye level, head tilted up toward the lens, chest-up, soft light. ${face}`,
				caption: "chest-up, camera slightly above, looking up at lens, photoreal"
			},
			{
				id: "low",
				label: "Slightly below",
				scene: `Camera a little below eye level, chest-up, calm expression, simple outdoor background. ${face}`,
				caption: "chest-up, camera slightly below, outdoor background, photoreal"
			},
			{
				id: "env",
				label: "In the room",
				scene: `Full body, person small enough to show the room but face still clear, natural indoor light, standing. ${face}`,
				caption: "full body environmental portrait, standing indoors, natural light, photoreal"
			},
			{
				id: "away",
				label: "Eyes off",
				scene: `Medium close three-quarter, gaze just off camera, thoughtful, window light. ${face}`,
				caption: "medium close, three-quarter, looking off camera, window light, photoreal"
			}
		]
	}
];
var ASPECTS = [
	"3:4",
	"2:3",
	"1:1",
	"4:3",
	"16:9",
	"9:16"
];
var CLASS_WORDS = [
	"person",
	"woman",
	"man",
	"character"
];
function packById(id) {
	return PACKS.find((pack) => pack.id === id) ?? PACKS[0];
}
var CRC_TABLE = (() => {
	const table = /* @__PURE__ */ new Uint32Array(256);
	for (let n = 0; n < 256; n += 1) {
		let c = n;
		for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ c >>> 1 : c >>> 1;
		table[n] = c >>> 0;
	}
	return table;
})();
function crc32(data) {
	let c = 0xffffffff;
	for (let i = 0; i < data.length; i += 1) c = CRC_TABLE[(c ^ data[i]) & 255] ^ c >>> 8;
	return (c ^ 0xffffffff) >>> 0;
}
function dosDateTime(date) {
	const year = Math.max(1980, date.getFullYear());
	return {
		time: date.getHours() << 11 | date.getMinutes() << 5 | date.getSeconds() >> 1,
		date: year - 1980 << 9 | date.getMonth() + 1 << 5 | date.getDate()
	};
}
function u16(view, offset, value) {
	view.setUint16(offset, value, true);
}
function u32(view, offset, value) {
	view.setUint32(offset, value, true);
}
function zipStore(entries) {
	const now = dosDateTime(/* @__PURE__ */ new Date());
	const encoded = entries.map((entry) => {
		return {
			name: new TextEncoder().encode(entry.name),
			data: entry.data,
			crc: crc32(entry.data)
		};
	});
	let size = 0;
	for (const entry of encoded) {
		size += 30 + entry.name.length + entry.data.length;
		size += 46 + entry.name.length;
	}
	size += 22;
	const out = new Uint8Array(size);
	const view = new DataView(out.buffer);
	let offset = 0;
	const centrals = [];
	for (const entry of encoded) {
		centrals.push(offset);
		u32(view, offset, 67324752);
		u16(view, offset + 4, 20);
		u16(view, offset + 6, 2048);
		u16(view, offset + 8, 0);
		u16(view, offset + 10, now.time);
		u16(view, offset + 12, now.date);
		u32(view, offset + 14, entry.crc);
		u32(view, offset + 18, entry.data.length);
		u32(view, offset + 22, entry.data.length);
		u16(view, offset + 26, entry.name.length);
		u16(view, offset + 28, 0);
		out.set(entry.name, offset + 30);
		out.set(entry.data, offset + 30 + entry.name.length);
		offset += 30 + entry.name.length + entry.data.length;
	}
	const centralStart = offset;
	for (let i = 0; i < encoded.length; i += 1) {
		const entry = encoded[i];
		u32(view, offset, 33639248);
		u16(view, offset + 4, 20);
		u16(view, offset + 6, 20);
		u16(view, offset + 8, 2048);
		u16(view, offset + 10, 0);
		u16(view, offset + 12, now.time);
		u16(view, offset + 14, now.date);
		u32(view, offset + 16, entry.crc);
		u32(view, offset + 20, entry.data.length);
		u32(view, offset + 24, entry.data.length);
		u16(view, offset + 28, entry.name.length);
		u16(view, offset + 30, 0);
		u16(view, offset + 32, 0);
		u16(view, offset + 34, 0);
		u16(view, offset + 36, 0);
		u32(view, offset + 38, 0);
		u32(view, offset + 42, centrals[i]);
		out.set(entry.name, offset + 46);
		offset += 46 + entry.name.length;
	}
	const centralSize = offset - centralStart;
	u32(view, offset, 0x6054b50);
	u16(view, offset + 4, 0);
	u16(view, offset + 6, 0);
	u16(view, offset + 8, encoded.length);
	u16(view, offset + 10, encoded.length);
	u32(view, offset + 12, centralSize);
	u32(view, offset + 16, centralStart);
	u16(view, offset + 20, 0);
	return new Blob([out], { type: "application/zip" });
}
var SETTINGS_KEY = "kiln-settings";
var DEFAULT_SETTINGS = {
	trigger: "ohwx",
	classWord: "person",
	notes: "",
	packId: "mixed",
	aspect: "3:4",
	quality: "medium",
	resolution: "1k",
	direction: ""
};
function loadSettings() {
	try {
		const raw = localStorage.getItem(SETTINGS_KEY);
		if (!raw) return DEFAULT_SETTINGS;
		const parsed = JSON.parse(raw);
		const classWord = CLASS_WORDS.includes(parsed.classWord) ? parsed.classWord : DEFAULT_SETTINGS.classWord;
		const aspect = ASPECTS.includes(parsed.aspect) ? parsed.aspect : DEFAULT_SETTINGS.aspect;
		return {
			...DEFAULT_SETTINGS,
			...parsed,
			classWord,
			aspect,
			quality: parsed.quality === "low" ? "low" : "medium",
			resolution: parsed.resolution === "2k" ? "2k" : "1k",
			trigger: typeof parsed.trigger === "string" ? parsed.trigger : DEFAULT_SETTINGS.trigger,
			notes: typeof parsed.notes === "string" ? parsed.notes : "",
			direction: typeof parsed.direction === "string" ? parsed.direction : "",
			packId: typeof parsed.packId === "string" ? parsed.packId : "mixed"
		};
	} catch {
		return DEFAULT_SETTINGS;
	}
}
function extFor(mime) {
	if (mime.includes("png")) return "png";
	if (mime.includes("webp")) return "webp";
	return "jpg";
}
async function prepareReference(file) {
	if (!/^image\/(jpeg|png|webp)$/.test(file.type) && !/\.(jpe?g|png|webp)$/i.test(file.name)) throw new Error("Use a JPEG, PNG, or WebP photo.");
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
	const width = Math.max(1, Math.round(bitmap.width * scale));
	const height = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Could not read that photo.");
	ctx.drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .88));
	if (!blob) throw new Error("Could not prepare that photo.");
	return await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read that photo."));
		reader.readAsDataURL(blob);
	});
}
function b64ToBlob(b64, mime) {
	const binary = atob(b64);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
	return new Blob([bytes], { type: mime });
}
function Studio() {
	const [settings, setSettings] = (0, import_react.useState)(DEFAULT_SETTINGS);
	const [ready, setReady] = (0, import_react.useState)(null);
	const [reference, setReference] = (0, import_react.useState)(null);
	const [photoError, setPhotoError] = (0, import_react.useState)("");
	const [frames, setFrames] = (0, import_react.useState)([]);
	const [references, setReferences] = (0, import_react.useState)({});
	const [variant, setVariant] = (0, import_react.useState)(0);
	const [armClear, setArmClear] = (0, import_react.useState)(false);
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const [zipping, setZipping] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const nextIndex = (0, import_react.useRef)(1);
	const queue = (0, import_react.useRef)([]);
	const activeJobs = (0, import_react.useRef)(0);
	const urls = (0, import_react.useRef)([]);
	const orbitLock = (0, import_react.useRef)(false);
	const referenceStore = (0, import_react.useRef)({});
	(0, import_react.useEffect)(() => {
		setSettings(loadSettings());
		let cancelled = false;
		imagineReady().then((result) => {
			if (!cancelled) setReady(result.ok);
		}).catch(() => {
			if (!cancelled) setReady(false);
		});
		return () => {
			cancelled = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
	}, [settings]);
	(0, import_react.useEffect)(() => {
		const held = urls.current;
		return () => {
			for (const url of held) URL.revokeObjectURL(url);
		};
	}, []);
	const pack = packById(settings.packId);
	const doneCount = frames.filter((frame) => frame.status === "done").length;
	const running = frames.some((frame) => frame.status === "queued" || frame.status === "running");
	const openFrame = frames.find((frame) => frame.id === openId) ?? null;
	function patch(partial) {
		setSettings((current) => ({
			...current,
			...partial
		}));
	}
	function pump() {
		while (activeJobs.current < 2 && queue.current.length > 0) {
			const job = queue.current.shift();
			if (!job) return;
			activeJobs.current += 1;
			job().finally(() => {
				activeJobs.current -= 1;
				pump();
			});
		}
	}
	function enqueue(frame) {
		queue.current.push(async () => {
			setFrames((current) => current.map((item) => item.id === frame.id ? {
				...item,
				status: "running",
				error: void 0
			} : item));
			const source = referenceStore.current[frame.referenceId];
			if (!source) {
				setFrames((current) => current.map((item) => item.id === frame.id ? {
					...item,
					status: "error",
					error: "The reference photo is missing."
				} : item));
				return;
			}
			let result;
			try {
				result = await editIdentity({ data: {
					imageDataUrl: source,
					prompt: buildEditPrompt({
						scene: frame.scene,
						notes: frame.notes,
						direction: frame.direction,
						variant: frame.variant
					}),
					aspectRatio: frame.aspect,
					quality: frame.quality,
					resolution: frame.resolution
				} });
			} catch (error) {
				result = {
					ok: false,
					error: error instanceof Error ? error.message : "That frame failed."
				};
			}
			if (!result.ok) {
				setFrames((current) => current.map((item) => item.id === frame.id ? {
					...item,
					status: "error",
					error: result.error
				} : item));
				return;
			}
			const blob = b64ToBlob(result.b64, result.mime);
			const url = URL.createObjectURL(blob);
			urls.current.push(url);
			setFrames((current) => current.map((item) => {
				if (item.id !== frame.id) return item;
				if (item.url) URL.revokeObjectURL(item.url);
				return {
					...item,
					status: "done",
					url,
					blob,
					ext: extFor(result.mime),
					error: void 0
				};
			}));
		});
		pump();
	}
	async function onFile(file) {
		if (!file) return;
		setPhotoError("");
		try {
			const dataUrl = await prepareReference(file);
			const id = crypto.randomUUID();
			referenceStore.current[id] = dataUrl;
			setReference({
				id,
				dataUrl
			});
			setReferences((current) => ({
				...current,
				[id]: dataUrl
			}));
		} catch (error) {
			setPhotoError(error instanceof Error ? error.message : "Could not use that photo.");
		}
	}
	function fire() {
		if (!reference || running) return;
		const trigger = settings.trigger.trim();
		if (!/^[a-zA-Z0-9][a-zA-Z0-9 _-]{0,40}$/.test(trigger)) {
			setPhotoError("Trigger token: letters, numbers, spaces. Start with a letter or number.");
			return;
		}
		setPhotoError("");
		setArmClear(false);
		const batchVariant = variant;
		setVariant((value) => value + 1);
		const created = pack.scenes.map((scene) => {
			const index = nextIndex.current;
			nextIndex.current += 1;
			return {
				id: crypto.randomUUID(),
				index,
				label: scene.label,
				caption: buildCaption({
					trigger,
					classWord: settings.classWord,
					notes: settings.notes,
					caption: scene.caption
				}),
				scene: scene.scene,
				status: "queued",
				referenceId: reference.id,
				variant: batchVariant,
				aspect: settings.aspect,
				quality: settings.quality,
				resolution: settings.resolution,
				notes: settings.notes,
				direction: settings.direction
			};
		});
		setFrames((current) => [...current, ...created]);
		for (const frame of created) enqueue(frame);
	}
	function release(url) {
		if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
	}
	async function orbit(frame) {
		if (!frame.blob || frame.videoStatus === "running" || orbitLock.current) return;
		orbitLock.current = true;
		const id = frame.id;
		setFrames((current) => current.map((item) => item.id === id ? {
			...item,
			videoStatus: "running",
			videoError: void 0,
			videoProgress: 0
		} : item));
		const fail = (message) => {
			setFrames((current) => current.map((item) => item.id === id ? {
				...item,
				videoStatus: "error",
				videoError: message
			} : item));
		};
		try {
			const bitmap = await createImageBitmap(frame.blob);
			const scale = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
			const width = Math.max(1, Math.round(bitmap.width * scale));
			const height = Math.max(1, Math.round(bitmap.height * scale));
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;
			const ctx = canvas.getContext("2d");
			if (!ctx) throw new Error("Could not read that frame.");
			ctx.drawImage(bitmap, 0, 0, width, height);
			bitmap.close();
			const still = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .9));
			if (!still) throw new Error("Could not read that frame.");
			const started = await startOrbit({ data: { imageDataUrl: await new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = () => resolve(String(reader.result));
				reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read that frame."));
				reader.readAsDataURL(still);
			}) } });
			if (!started.ok) {
				fail(started.error);
				return;
			}
			for (let attempt = 0; attempt < 45; attempt += 1) {
				await new Promise((resolve) => setTimeout(resolve, 4e3));
				const polled = await pollOrbit({ data: { requestId: started.requestId } });
				if (!polled.ok) {
					fail(polled.error);
					return;
				}
				if (polled.status === "pending") {
					setFrames((current) => current.map((item) => item.id === id ? {
						...item,
						videoStatus: "running",
						videoProgress: polled.progress
					} : item));
					continue;
				}
				let playUrl = polled.url;
				try {
					const media = await fetch(polled.url);
					if (media.ok) {
						const blob = await media.blob();
						playUrl = URL.createObjectURL(blob);
						urls.current.push(playUrl);
					}
				} catch {
					playUrl = polled.url;
				}
				setFrames((current) => current.map((item) => {
					if (item.id !== id) return item;
					release(item.videoUrl);
					return {
						...item,
						videoStatus: "done",
						videoUrl: playUrl,
						videoError: void 0,
						videoProgress: 100
					};
				}));
				return;
			}
			fail("The orbit is taking too long. Open the frame and try again.");
		} catch (error) {
			fail(error instanceof Error ? error.message : "The orbit failed.");
		} finally {
			orbitLock.current = false;
		}
	}
	function retry(frame) {
		if (frame.status === "running" || frame.status === "queued") return;
		const next = {
			...frame,
			variant: frame.variant + 4
		};
		setFrames((current) => current.map((item) => item.id === frame.id ? {
			...next,
			status: "queued",
			error: void 0
		} : item));
		enqueue(next);
	}
	function removeFrame(frame) {
		release(frame.url);
		release(frame.videoUrl);
		setFrames((current) => current.filter((item) => item.id !== frame.id));
		if (openId === frame.id) setOpenId(null);
	}
	function clearSet() {
		if (!armClear) {
			setArmClear(true);
			return;
		}
		for (const frame of frames) {
			release(frame.url);
			release(frame.videoUrl);
		}
		setFrames([]);
		setArmClear(false);
		setOpenId(null);
		nextIndex.current = 1;
	}
	async function download() {
		const readyFrames = frames.filter((frame) => frame.status === "done" && frame.blob);
		if (readyFrames.length === 0) return;
		setZipping(true);
		try {
			const token = safeToken(settings.trigger);
			const entries = [];
			const manifest = [];
			for (const frame of readyFrames) {
				const stem = `${token}_${String(frame.index).padStart(4, "0")}`;
				const ext = frame.ext ?? "jpg";
				const bytes = new Uint8Array(await frame.blob.arrayBuffer());
				entries.push({
					name: `${stem}.${ext}`,
					data: bytes
				});
				const caption = new TextEncoder().encode(frame.caption);
				entries.push({
					name: `${stem}.txt`,
					data: caption
				});
				manifest.push({
					file: `${stem}.${ext}`,
					caption: frame.caption,
					label: frame.label
				});
			}
			const readme = new TextEncoder().encode([
				"Kiln set",
				`Trigger: ${settings.trigger.trim()}`,
				`Class: ${settings.classWord}`,
				"",
				"Each image is paired with a .txt caption of the same name.",
				"Delete frames whose face drifted before you train.",
				"Repeat is up to your trainer. This zip is the dataset, not a trained LoRA.",
				""
			].join("\n"));
			entries.push({
				name: "README.txt",
				data: readme
			});
			entries.push({
				name: "manifest.json",
				data: new TextEncoder().encode(JSON.stringify({
					trigger: settings.trigger.trim(),
					class: settings.classWord,
					frames: manifest
				}, null, 2))
			});
			const blob = zipStore(entries);
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.download = `kiln-${token}.zip`;
			link.click();
			URL.revokeObjectURL(url);
		} finally {
			setZipping(false);
		}
	}
	const triggerOk = /^[a-zA-Z0-9][a-zA-Z0-9 _-]{0,40}$/.test(settings.trigger.trim());
	const canFire = Boolean(reference) && triggerOk && ready === true && !running;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto flex w-full max-w-6xl shrink-0 items-end justify-between gap-4 px-4 pt-5 pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-muted uppercase",
					children: "Identity sets"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-4xl text-fg",
					children: "Kiln"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-56 text-right text-sm text-muted tabular-nums",
					children: doneCount > 0 ? `${doneCount} kept ${doneCount === 1 ? "frame" : "frames"}` : "No frames yet"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 pb-28 lg:min-h-0 lg:grid-cols-12 lg:overflow-hidden lg:pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "flex flex-col gap-5 lg:col-span-4 lg:overflow-y-auto lg:pr-2 lg:pb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "One photo in. Eight new photographs out — different light, places, and actions, face held still. Each frame is an edit of your picture, not a new person invented from a description."
						}),
						ready === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl border border-line bg-surface px-3 py-3 text-sm text-danger",
							children: "Image generation is not available in this environment."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => fileRef.current?.click(),
							onDragOver: (event) => event.preventDefault(),
							onDrop: (event) => {
								event.preventDefault();
								onFile(event.dataTransfer.files[0]);
							},
							className: "flex min-h-36 items-center gap-4 rounded-3xl border border-dashed border-line bg-surface p-3 text-left",
							children: [reference ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: reference.dataUrl,
								alt: "Reference portrait",
								className: "h-28 w-20 rounded-xl object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-28 w-20 items-center justify-center rounded-xl bg-elevated text-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { strokeWidth: 1.5 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium text-fg",
								children: reference ? "Replace reference" : "Upload one photo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm text-muted",
								children: "A clear face, JPEG, PNG, or WebP. It is sent to make this batch and not stored."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileRef,
							type: "file",
							accept: "image/jpeg,image/png,image/webp",
							className: "sr-only",
							onChange: (event) => {
								onFile(event.target.files?.[0]);
								event.target.value = "";
							}
						}),
						photoError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-danger",
							children: photoError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-fg",
									children: "Trigger token"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field",
									value: settings.trigger,
									maxLength: 41,
									spellCheck: false,
									onChange: (event) => patch({ trigger: event.target.value }),
									"aria-describedby": "token-help"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									id: "token-help",
									className: "text-muted",
									children: [
										"A rare word the trainer will bind to this face. Captions start with it. Files use",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-fg",
											children: safeToken(settings.trigger)
										}),
										"."
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-sm font-medium",
								children: "Class word"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: CLASS_WORDS.map((word) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "chip",
									"data-on": settings.classWord === word,
									onClick: () => patch({ classWord: word }),
									children: word
								}, word))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden flex-col gap-2 lg:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-primary w-full",
								disabled: !canFire,
								onClick: fire,
								children: running ? "Developing 8 frames" : "Fire 8 frames"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: "Eight image edits on your xAI quota. Another fire is a new moment of the same sheet."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: "Stable traits"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "field",
									value: settings.notes,
									placeholder: "short brown hair, round glasses",
									onChange: (event) => patch({ notes: event.target.value })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: "Optional. Repeated in every caption and locked in the edit."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium",
									children: "Sheet"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										"mixed",
										"light",
										"places",
										"motion",
										"angles"
									].map((id) => {
										const item = packById(id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "chip",
											"data-on": settings.packId === id,
											onClick: () => patch({ packId: id }),
											children: item.name
										}, id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: pack.blurb
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium",
									children: "Frame"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: ASPECTS.map((aspect) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "chip",
										"data-on": settings.aspect === aspect,
										onClick: () => patch({ aspect }),
										children: aspect
									}, aspect))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "chip",
											"data-on": settings.quality === "medium",
											onClick: () => patch({ quality: "medium" }),
											children: "Studio"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "chip",
											"data-on": settings.quality === "low",
											onClick: () => patch({ quality: "low" }),
											children: "Draft"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "chip",
											"data-on": settings.resolution === "1k",
											onClick: () => patch({ resolution: "1k" }),
											children: "1K"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "chip",
											"data-on": settings.resolution === "2k",
											onClick: () => patch({ resolution: "2k" }),
											children: "2K"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: "Extra direction"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "field min-h-20 py-2",
								value: settings.direction,
								placeholder: "plain clothes, no jewelry, indoor only",
								onChange: (event) => patch({ direction: event.target.value })
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:col-span-8 lg:overflow-y-auto lg:pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl",
							children: "Contact sheet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "btn btn-ghost",
								disabled: frames.length === 0 || running,
								onClick: clearSet,
								children: armClear ? "Confirm clear" : "Clear"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn btn-primary",
								disabled: doneCount === 0 || zipping,
								onClick: () => void download(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									size: 16,
									strokeWidth: 1.75
								}), zipping ? "Packing" : "Download zip"]
							})]
						})]
					}), frames.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
						children: pack.scenes.map((scene, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex min-h-40 flex-col justify-between rounded-2xl border border-line bg-surface p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted tabular-nums",
								children: String(index + 1).padStart(2, "0")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-fg",
								children: scene.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 line-clamp-3 text-xs text-muted",
								children: buildCaption({
									trigger: settings.trigger.trim() || "token",
									classWord: settings.classWord,
									notes: settings.notes,
									caption: scene.caption
								})
							})] })]
						}, scene.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
						children: frames.map((frame) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "frame-in flex flex-col rounded-2xl border border-line bg-surface p-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: `relative block w-full overflow-hidden rounded-lg bg-elevated text-left ${frame.status === "queued" || frame.status === "running" ? "animate-pulse" : ""}`,
									style: { aspectRatio: frame.aspect.replace(":", " / ") },
									onClick: () => frame.url && setOpenId(frame.id),
									disabled: !frame.url,
									children: frame.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: frame.url,
										alt: frame.label,
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex h-full items-end p-2 text-xs text-muted",
										children: frame.status === "error" ? "Failed" : frame.status === "running" ? "Developing" : "Queued"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-start justify-between gap-2 px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted tabular-nums",
										children: String(frame.index).padStart(4, "0")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-fg",
										children: frame.label
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn btn-ghost btn-icon",
											"aria-label": `Redo ${frame.label}`,
											disabled: frame.status === "running" || frame.status === "queued",
											onClick: () => retry(frame),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
												size: 16,
												strokeWidth: 1.75
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "btn btn-ghost btn-icon",
											"aria-label": `Remove ${frame.label}`,
											onClick: () => removeFrame(frame),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												size: 16,
												strokeWidth: 1.75
											})
										})]
									})]
								}),
								frame.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-1 text-xs text-danger",
									children: frame.error
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mt-1 flex flex-col gap-1 px-1 pb-1 text-xs text-muted",
									children: ["Caption", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: "field min-h-20 py-2 text-sm text-fg",
										value: frame.caption,
										onChange: (event) => setFrames((current) => current.map((item) => item.id === frame.id ? {
											...item,
											caption: event.target.value
										} : item))
									})]
								})
							]
						}, frame.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn btn-primary w-full",
					disabled: !canFire,
					onClick: fire,
					children: running ? "Developing 8 frames" : "Fire 8 frames"
				})
			}),
			openFrame?.url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-30 flex items-end justify-center bg-bg/90 p-4 sm:items-center",
				role: "dialog",
				"aria-modal": "true",
				"aria-label": openFrame.label,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn btn-ghost btn-icon absolute top-4 right-4",
					"aria-label": "Close",
					onClick: () => setOpenId(null),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full max-w-4xl flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-[8rem_1fr] sm:items-start",
							children: [references[openFrame.referenceId] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: references[openFrame.referenceId],
								alt: "Reference used for this frame",
								className: "h-28 w-20 rounded-xl object-cover sm:h-auto sm:w-full"
							}), openFrame.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: openFrame.videoUrl,
								className: "max-h-[70dvh] w-full rounded-2xl bg-elevated object-contain",
								controls: true,
								loop: true,
								muted: true,
								autoPlay: true,
								playsInline: true
							}, openFrame.videoUrl) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: openFrame.url,
								alt: openFrame.label,
								className: "max-h-[70dvh] w-full rounded-2xl object-contain"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn btn-primary",
								disabled: openFrame.videoStatus === "running" || !openFrame.blob || ready === false,
								onClick: () => void orbit(openFrame),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orbit, {
									size: 16,
									strokeWidth: 1.75
								}), openFrame.videoStatus === "running" ? "Circling" : openFrame.videoUrl ? "Orbit again" : "Orbit 360"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: openFrame.videoStatus === "running" ? `Camera is circling${openFrame.videoProgress ? `, ${Math.round(openFrame.videoProgress)}%` : ""}.` : "One 10-second loop. The camera circles the person and lands back on this frame."
							})]
						}),
						openFrame.videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-danger",
							children: openFrame.videoError
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				"aria-live": "polite",
				children: running ? `Developing frames. ${doneCount} ready.` : `${doneCount} frames ready.`
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {});
}
export { Home as component };
