import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/imagine-B264xRUg.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ASPECTS = /* @__PURE__ */ new Set([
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
	if (typeof aspectRatio !== "string" || !ASPECTS.has(aspectRatio)) throw new Error("Unsupported aspect ratio.");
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
function mimeFromDataUrl(value) {
	return /^data:(image\/[a-zA-Z0-9.+-]+);base64,/.exec(value)?.[1] ?? null;
}
function stripDataUrl(value) {
	const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/.exec(value);
	if (!match) return {
		mime: "image/jpeg",
		b64: value
	};
	return {
		mime: match[1],
		b64: match[2]
	};
}
async function errorText(res) {
	const text = await res.text();
	try {
		const body = JSON.parse(text);
		if (typeof body.error === "string" && body.error) return body.error;
		if (body.error && typeof body.error === "object" && body.error.message) return body.error.message;
		if (body.message) return body.message;
	} catch {}
	return text.slice(0, 280) || `Image request failed (${res.status}).`;
}
function editBody(data) {
	return {
		model: "grok-imagine-image-2.0",
		prompt: data.prompt,
		image: {
			type: "image_url",
			url: data.imageDataUrl
		},
		aspect_ratio: data.aspectRatio,
		resolution: data.resolution,
		quality: data.quality,
		response_format: "b64_json",
		n: 1
	};
}
async function decodeImage(payload) {
	if (payload.b64_json) {
		const decoded = stripDataUrl(payload.b64_json);
		return {
			mime: payload.mime_type || mimeFromDataUrl(payload.b64_json) || decoded.mime,
			b64: decoded.b64
		};
	}
	if (payload.url) {
		const img = await fetch(payload.url);
		if (!img.ok) return null;
		const bytes = new Uint8Array(await img.arrayBuffer());
		let binary = "";
		const chunk = 32768;
		for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
		return {
			mime: img.headers.get("content-type")?.split(";")[0] || payload.mime_type || "image/jpeg",
			b64: btoa(binary)
		};
	}
	return null;
}
async function postEdit(apiKey, body) {
	return fetch("https://api.x.ai/v1/images/edits", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify(body),
		signal: AbortSignal.timeout(11e4)
	});
}
var ORBIT_PROMPT = [
	"One continuous shot. The camera makes a single smooth 360-degree orbit around the person, constant speed, no zoom, no cuts.",
	"Start on this exact framing. End on this exact same camera position, pose, expression, clothes, lighting, and background so the clip loops seamlessly.",
	"The person stays centered and full in frame. Only small natural motion: a breath, a blink, a slight weight shift. Do not walk, do not spin in place, do not change identity.",
	"Silent. No speech, music, or sound effects. No text, watermark, or extra people."
].join(" ");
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
var startOrbit_createServerFn_handler = createServerRpc({
	id: "9e3c4ce4fb2b812567abb85baf8a87882509b116b830b563ba3d66684089d517",
	name: "startOrbit",
	filename: "src/lib/imagine.ts"
}, (opts) => startOrbit.__executeServer(opts));
var startOrbit = createServerFn({ method: "POST" }).validator((input) => validateStill(input)).handler(startOrbit_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "Video is not available in this environment."
	};
	const still = { url: data.imageDataUrl };
	let res;
	try {
		res = await fetch("https://api.x.ai/v1/videos/generations", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			body: JSON.stringify({
				model: "grok-imagine-video-1.5",
				prompt: ORBIT_PROMPT,
				image: still,
				last_frame: still,
				duration: 10,
				resolution: "720p"
			}),
			signal: AbortSignal.timeout(6e4)
		});
	} catch {
		return {
			ok: false,
			error: "The video request timed out before it started."
		};
	}
	if (!res.ok) return {
		ok: false,
		error: await errorText(res)
	};
	const json = await res.json();
	if (!json.request_id) return {
		ok: false,
		error: "The video service did not start."
	};
	return {
		ok: true,
		requestId: json.request_id
	};
});
var pollOrbit_createServerFn_handler = createServerRpc({
	id: "0f60f3096b3e87bb6b0e20949093137ef317fe7c2d5b5fb882c30c4323b24a5a",
	name: "pollOrbit",
	filename: "src/lib/imagine.ts"
}, (opts) => pollOrbit.__executeServer(opts));
var pollOrbit = createServerFn({ method: "POST" }).validator((input) => validateRequestId(input)).handler(pollOrbit_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "Video is not available in this environment."
	};
	let res;
	try {
		res = await fetch(`https://api.x.ai/v1/videos/${data.requestId}`, {
			headers: { Authorization: `Bearer ${apiKey}` },
			signal: AbortSignal.timeout(3e4)
		});
	} catch {
		return {
			ok: true,
			status: "pending",
			progress: 0
		};
	}
	let json;
	try {
		json = await res.json();
	} catch {
		return {
			ok: false,
			error: "The video status could not be read."
		};
	}
	if (json.status === "failed" || !res.ok && res.status !== 202) return {
		ok: false,
		error: typeof json.error === "string" ? json.error : json.error?.message || await Promise.resolve(`Video request failed (${res.status}).`)
	};
	if (json.status === "done") {
		const url = json.video?.url;
		if (!url) return {
			ok: false,
			error: "The orbit finished without a video."
		};
		return {
			ok: true,
			status: "done",
			url
		};
	}
	return {
		ok: true,
		status: "pending",
		progress: typeof json.progress === "number" ? json.progress : 0
	};
});
var imagineReady_createServerFn_handler = createServerRpc({
	id: "b6b6882cd6032a61184adadbac0807f319d69fd01aee08765046d64715b9a0c2",
	name: "imagineReady",
	filename: "src/lib/imagine.ts"
}, (opts) => imagineReady.__executeServer(opts));
var imagineReady = createServerFn({ method: "GET" }).handler(imagineReady_createServerFn_handler, () => {
	return { ok: Boolean(process.env.XAI_API_KEY) };
});
var editIdentity_createServerFn_handler = createServerRpc({
	id: "4117701b912ef2c4b42480c73c99ee47f8afe2f2e10bad0e22da4015738963d7",
	name: "editIdentity",
	filename: "src/lib/imagine.ts"
}, (opts) => editIdentity.__executeServer(opts));
var editIdentity = createServerFn({ method: "POST" }).validator((input) => validate(input)).handler(editIdentity_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "Image generation is not available in this environment."
	};
	const body = editBody(data);
	let lastError = "The image edit failed.";
	for (let attempt = 0; attempt < 2; attempt += 1) {
		let res;
		try {
			res = await postEdit(apiKey, body);
		} catch {
			lastError = "The image request timed out. Try that frame again.";
			continue;
		}
		if (res.status === 429) {
			lastError = "The image service is busy. Wait a moment and fire again.";
			await new Promise((resolve) => setTimeout(resolve, 1500));
			continue;
		}
		if (!res.ok) {
			lastError = await errorText(res);
			if (res.status >= 500 && attempt === 0) continue;
			return {
				ok: false,
				error: lastError
			};
		}
		const first = (await res.json()).data?.[0];
		if (!first) return {
			ok: false,
			error: "The image service returned an empty frame."
		};
		try {
			const image = await decodeImage(first);
			if (!image?.b64) return {
				ok: false,
				error: "The image service returned a frame that could not be read."
			};
			return {
				ok: true,
				mime: image.mime,
				b64: image.b64
			};
		} catch {
			return {
				ok: false,
				error: "The finished frame could not be downloaded."
			};
		}
	}
	return {
		ok: false,
		error: lastError
	};
});
export { editIdentity_createServerFn_handler, imagineReady_createServerFn_handler, pollOrbit_createServerFn_handler, startOrbit_createServerFn_handler };
