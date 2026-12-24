// Growth Monster: the EyeLevel mascot in 3D. The pictures are in public/monster, one per expression.
// Only the face differs between them, so they can be stacked and switched without a jump.
export type Mood = "idle" | "thinking" | "talking" | "happy" | "sorry";
export const FACES = ["idle", "blink", "thinking", "talking", "sorry"] as const;
