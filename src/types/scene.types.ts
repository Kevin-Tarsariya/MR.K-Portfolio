export type QualityPreset = "desktop" | "tablet" | "mobile";

export interface ThreeSceneConfig {
  character: {
    modelPath: string;
    useGltfIfAvailable: boolean;
    scale: number;
    position: [number, number, number];
    rotation: [number, number, number];
    headFollowSpeed: number;
    bodyFollowSpeed: number;
    maxHeadYaw: number;
    maxHeadPitch: number;
    maxBodyYaw: number;
    breathingSpeed: number;
    breathingAmplitude: number;
  };
  camera: {
    position: [number, number, number];
    fov: number;
    lookAt: [number, number, number];
    parallaxStrength: number;
    damping: number;
  };
  lighting: {
    ambientIntensity: number;
    keyLightIntensity: number;
    rimLightIntensity: number;
    fillLightIntensity: number;
    rimColor: string;
    keyColor: string;
  };
  particles: {
    desktopCount: number;
    tabletCount: number;
    mobileCount: number;
    spread: [number, number, number];
    speed: number;
  };
  rendering: {
    desktopDpr: [number, number];
    tabletDpr: [number, number];
    mobileDpr: [number, number];
    enablePostprocessing: boolean;
    bloomIntensity: number;
  };
}
