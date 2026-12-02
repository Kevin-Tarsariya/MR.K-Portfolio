"use client";

import React from "react";
import { SceneFallback } from "./SceneFallback";

export function CharacterFallback({ reason }: { reason?: string }) {
  return <SceneFallback reason={reason} />;
}
