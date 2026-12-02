import type { ThreeSceneConfig } from "@/types/scene.types";

export const threeConfig: ThreeSceneConfig = {
  character: {
    modelPath: "/models/character/developer.glb",
    useGltfIfAvailable: false,
    scale: 1.0,
    position: [0, -1.35, 0],
    rotation: [0, -0.22, 0],
    headFollowSpeed: 4.5,
    bodyFollowSpeed: 2.8,
    maxHeadYaw: 0.42,
    maxHeadPitch: 0.24,
    maxBodyYaw: 0.25,
    breathingSpeed: 1.65,
    breathingAmplitude: 0.018,
  },
  camera: {
    position: [0, 0.35, 4.4],
    fov: 42,
    lookAt: [0, 0.15, 0],
    parallaxStrength: 0.28,
    damping: 3.5,
  },
  lighting: {
    ambientIntensity: 0.45,
    keyLightIntensity: 2.2,
    rimLightIntensity: 3.4,
    fillLightIntensity: 0.85,
    rimColor: "#FF6B24",
    keyColor: "#FFF2E6",
  },
  particles: {
    desktopCount: 220,
    tabletCount: 130,
    mobileCount: 65,
    spread: [11, 7, 8],
    speed: 0.22,
  },
  rendering: {
    desktopDpr: [1, 2],
    tabletDpr: [1, 1.5],
    mobileDpr: [1, 1.25],
    enablePostprocessing: false,
    bloomIntensity: 0.45,
  },
};
