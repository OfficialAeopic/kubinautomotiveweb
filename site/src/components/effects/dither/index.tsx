"use client";

import { lazyEffect } from "../_shared/lazy-effect";
import type { DitherFieldProps } from "./dither-field.client";

export type { DitherFieldProps, DitherVariant } from "./dither-field.client";
export { DitherReveal, type DitherRevealProps } from "./dither-reveal";

/** Procedural dither texture. Fills its box; the code loads when the box nears the viewport. */
export const DitherField = lazyEffect<DitherFieldProps>(() => import("./dither-field.client"));
