export type Scene = {
  id: string;
  label: string;
  scene: string;
  caption: string;
};

export type Pack = {
  id: string;
  name: string;
  blurb: string;
  scenes: Scene[];
};

const face =
  "The face stays large enough to read, sharply focused, and unobstructed. No sunglasses, hats that shade the eyes, or hands covering the face.";

export const PACKS: Pack[] = [
  {
    id: "mixed",
    name: "Mixed set",
    blurb: "Light, place, and action in one starter sheet.",
    scenes: [
      {
        id: "window",
        label: "Window portrait",
        scene: `Close head-and-shoulders portrait, looking into the lens, soft daylight from a window at camera left, plain warm-gray wall, quiet neutral expression. ${face}`,
        caption:
          "close-up portrait, looking at camera, soft window light, plain warm gray wall, neutral expression, photoreal",
      },
      {
        id: "golden",
        label: "Golden hour",
        scene: `Chest-up three-quarter view outdoors, body turned about thirty degrees, warm late-afternoon sun, soft park bokeh, small natural smile. ${face}`,
        caption:
          "three-quarter portrait, golden hour sunlight, park background, slight smile, photoreal",
      },
      {
        id: "profile",
        label: "Rim profile",
        scene: `Clean side profile in a dark studio, a thin rim light tracing hair and cheek, face still readable, calm expression. ${face}`,
        caption: "side profile, dark studio, rim light, calm expression, photoreal",
      },
      {
        id: "street",
        label: "Overcast street",
        scene: `Waist-up candid on a city sidewalk, walking, overcast daylight, looking just past the camera, everyday clothes different from the reference. ${face}`,
        caption:
          "waist-up, walking on a city sidewalk, overcast daylight, candid, photoreal",
      },
      {
        id: "studio",
        label: "Full studio",
        scene: `Full-body standing portrait, even soft studio light, seamless light-gray backdrop, relaxed arms, plain contemporary clothes, camera at chest height. ${face}`,
        caption:
          "full body standing, soft studio light, seamless gray backdrop, relaxed pose, photoreal",
      },
      {
        id: "cafe",
        label: "Cafe sit",
        scene: `Seated at a small wooden cafe table, warm pendant light, both hands around a ceramic cup, glancing toward a window, face turned enough to identify. ${face}`,
        caption:
          "seated at a cafe table, warm interior light, holding a cup, looking aside, photoreal",
      },
      {
        id: "laugh",
        label: "Open shade",
        scene: `Medium close shot in open shade outdoors, genuine laugh, leafy green background, late morning, natural skin. ${face}`,
        caption: "medium close-up, laughing, open shade, leafy background, photoreal",
      },
      {
        id: "dusk",
        label: "Blue hour",
        scene: `Three-quarter medium shot from a slightly low angle at blue hour, distant city lights as bokeh, wearing a simple coat, calm expression. ${face}`,
        caption:
          "three-quarter medium shot, blue hour, city lights bokeh, coat, low angle, photoreal",
      },
    ],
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
        caption: "chest-up portrait, harsh midday sun, concrete background, photoreal",
      },
      {
        id: "flat",
        label: "Overcast",
        scene: `Chest-up portrait under flat overcast sky in a park, even soft light, true color, slight smile. ${face}`,
        caption: "chest-up portrait, overcast daylight, park, slight smile, photoreal",
      },
      {
        id: "softbox",
        label: "Softbox",
        scene: `Classic headshot, one large softbox at forty-five degrees, dark gray background, neutral expression. ${face}`,
        caption: "studio headshot, single softbox, dark gray background, photoreal",
      },
      {
        id: "highkey",
        label: "High key",
        scene: `Bright high-key portrait beside a large window, airy white wall, gentle fill, calm look to camera. ${face}`,
        caption: "high-key portrait, window light, white wall, looking at camera, photoreal",
      },
      {
        id: "neon",
        label: "Night spill",
        scene: `Night portrait on a quiet street, a little colored neon spill in the background, face lit by a neutral practical so features stay true. ${face}`,
        caption: "night portrait, street, subtle neon background, face clearly lit, photoreal",
      },
      {
        id: "lamp",
        label: "Warm lamp",
        scene: `Indoor portrait lit by a single warm table lamp, dim room, face warmly lit and still detailed. ${face}`,
        caption: "indoor portrait, single warm lamp, dim room, photoreal",
      },
      {
        id: "backlit",
        label: "Backlit",
        scene: `Outdoor portrait with the sun behind, golden rim on the hair, face opened up by bounce from the ground, eyes clear. ${face}`,
        caption: "backlit portrait, golden rim light, face filled by bounce, photoreal",
      },
      {
        id: "north",
        label: "North light",
        scene: `Portrait in soft north light, even and cool, simple interior, true skin color, relaxed expression. ${face}`,
        caption: "portrait, soft north light, simple interior, true color, photoreal",
      },
    ],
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
        caption: "waist-up, library aisle, bookshelves, soft overhead light, photoreal",
      },
      {
        id: "rain",
        label: "Bus stop",
        scene: `Waiting at a rainy bus stop, coat with the hood down, cool wet daylight, glass and street behind, three-quarter view. ${face}`,
        caption: "three-quarter, rainy bus stop, coat, cool daylight, photoreal",
      },
      {
        id: "kitchen",
        label: "Kitchen",
        scene: `Standing in a home kitchen in morning light, simple counter behind, holding a mug, casual clothes. ${face}`,
        caption: "standing in a kitchen, morning light, holding a mug, photoreal",
      },
      {
        id: "boardwalk",
        label: "Boardwalk",
        scene: `On a beach boardwalk, bright overcast coastal light, ocean soft behind, wind in the hair, half-body. ${face}`,
        caption: "half-body, beach boardwalk, coastal light, ocean background, photoreal",
      },
      {
        id: "trail",
        label: "Overlook",
        scene: `Standing at a mountain trail overlook, distant hills, natural afternoon light, full torso, calm. ${face}`,
        caption: "outdoors, mountain overlook, afternoon light, photoreal",
      },
      {
        id: "glass",
        label: "Glass room",
        scene: `In a bright glass-walled room, city soft outside, diffused daylight, seated on a stool, contemporary clothes. ${face}`,
        caption: "seated, bright glass room, diffused daylight, city outside, photoreal",
      },
      {
        id: "platform",
        label: "Platform",
        scene: `On a night train platform, practical station lights, shallow depth, coat, looking slightly off camera. ${face}`,
        caption: "night train platform, station lights, coat, looking aside, photoreal",
      },
      {
        id: "sofa",
        label: "Living room",
        scene: `Seated on a sofa in a lived-in living room, one lamp, evening, relaxed, medium shot. ${face}`,
        caption: "seated on a sofa, evening lamp light, living room, photoreal",
      },
    ],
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
        caption: "walking toward camera, mid-stride, street, daylight, photoreal",
      },
      {
        id: "read",
        label: "Reading",
        scene: `Sitting on outdoor steps with an open paperback, looking up from the page toward camera, afternoon light. ${face}`,
        caption: "sitting on steps, paperback book, looking up, afternoon light, photoreal",
      },
      {
        id: "cook",
        label: "Cooking",
        scene: `Standing at a stove in a home kitchen, glancing aside as if mid-task, wooden spoon in hand, morning light. ${face}`,
        caption: "cooking at a stove, kitchen, morning light, glancing aside, photoreal",
      },
      {
        id: "bike",
        label: "Bicycle",
        scene: `Standing beside a bicycle on a path, one hand on the handlebar, shaded daylight, three-quarter. ${face}`,
        caption: "standing with a bicycle, park path, shaded daylight, photoreal",
      },
      {
        id: "rail",
        label: "At the rail",
        scene: `Leaning lightly on a waterfront railing, looking back over the shoulder toward camera, late day. ${face}`,
        caption: "leaning on a railing, looking over shoulder, waterfront, late day, photoreal",
      },
      {
        id: "talk",
        label: "Mid laugh",
        scene: `Caught mid-conversation outdoors, one hand slightly raised, laughing, friend cropped out of frame so only this person remains. ${face}`,
        caption: "laughing mid-conversation, outdoors, one hand raised, photoreal",
      },
      {
        id: "door",
        label: "Doorway",
        scene: `Standing in an open doorway, half in soft interior shadow and half in daylight, looking at camera. ${face}`,
        caption: "standing in a doorway, mixed daylight and shadow, photoreal",
      },
      {
        id: "market",
        label: "Market",
        scene: `Walking through an outdoor market, produce stalls soft behind, carrying a small paper bag, face to camera. ${face}`,
        caption: "walking through an outdoor market, carrying a bag, daylight, photoreal",
      },
    ],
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
        caption: "tight headshot, front view, eyes to camera, soft light, photoreal",
      },
      {
        id: "threeq",
        label: "Three-quarter",
        scene: `Head and shoulders turned forty-five degrees, eyes still toward the lens, soft light. ${face}`,
        caption: "head and shoulders, three-quarter view, looking at camera, photoreal",
      },
      {
        id: "side",
        label: "Profile",
        scene: `True profile, neutral background, soft light, shoulders included. ${face}`,
        caption: "true profile, shoulders in frame, neutral background, photoreal",
      },
      {
        id: "back",
        label: "Look back",
        scene: `Body facing away, head turned back over the shoulder toward the camera, medium shot, daylight. ${face}`,
        caption: "looking back over the shoulder, medium shot, daylight, photoreal",
      },
      {
        id: "high",
        label: "Slightly above",
        scene: `Camera a little above eye level, head tilted up toward the lens, chest-up, soft light. ${face}`,
        caption: "chest-up, camera slightly above, looking up at lens, photoreal",
      },
      {
        id: "low",
        label: "Slightly below",
        scene: `Camera a little below eye level, chest-up, calm expression, simple outdoor background. ${face}`,
        caption: "chest-up, camera slightly below, outdoor background, photoreal",
      },
      {
        id: "env",
        label: "In the room",
        scene: `Full body, person small enough to show the room but face still clear, natural indoor light, standing. ${face}`,
        caption: "full body environmental portrait, standing indoors, natural light, photoreal",
      },
      {
        id: "away",
        label: "Eyes off",
        scene: `Medium close three-quarter, gaze just off camera, thoughtful, window light. ${face}`,
        caption: "medium close, three-quarter, looking off camera, window light, photoreal",
      },
    ],
  },
];

export const ASPECTS = ["3:4", "2:3", "1:1", "4:3", "16:9", "9:16"] as const;
export type Aspect = (typeof ASPECTS)[number];

export const CLASS_WORDS = ["person", "woman", "man", "character"] as const;
export type ClassWord = (typeof CLASS_WORDS)[number];

export function packById(id: string): Pack {
  return PACKS.find((pack) => pack.id === id) ?? PACKS[0];
}
