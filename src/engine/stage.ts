import {Application, Container} from 'pixi.js';
import {gsap} from 'gsap';
import {Howl} from 'howler';
import WaveSurfer from 'wavesurfer.js';

export type EngineStage = {
  app: Application;
  world: Container;
  moveCamera: (x: number, y: number, zoom: number, seconds?: number) => void;
  playSfx: (url: string, volume?: number) => Howl;
  createWaveform: (host: HTMLElement, audioUrl: string) => WaveSurfer;
  destroy: () => void;
};

/** Interactive browser preview only. Remotion remains the deterministic final renderer. */
export async function createEngineStage(host: HTMLElement): Promise<EngineStage> {
  const app = new Application();
  await app.init({
    resizeTo: host,
    backgroundAlpha: 0,
    antialias: true,
    autoDensity: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
  });
  host.appendChild(app.canvas);
  const world = new Container();
  app.stage.addChild(world);
  const sounds: Howl[] = [];
  const waveforms: WaveSurfer[] = [];
  return {
    app, world,
    moveCamera: (x, y, zoom, seconds = 0.8) => {
      gsap.to(world, {x, y, duration: seconds, ease: 'power2.inOut'});
      gsap.to(world.scale, {x: zoom, y: zoom, duration: seconds, ease: 'power2.inOut'});
    },
    playSfx: (url, volume = 1) => {
      const sound = new Howl({src: [url], volume, html5: true});
      sounds.push(sound); sound.play(); return sound;
    },
    createWaveform: (waveHost, audioUrl) => {
      const waveform = WaveSurfer.create({container: waveHost, url: audioUrl, height: 64, normalize: true, cursorWidth: 2, interact: true});
      waveforms.push(waveform); return waveform;
    },
    destroy: () => {
      waveforms.forEach((waveform) => waveform.destroy());
      sounds.forEach((sound) => sound.unload());
      gsap.killTweensOf(world); gsap.killTweensOf(world.scale);
      app.destroy();
      if (app.canvas.parentElement === host) host.removeChild(app.canvas);
    },
  };
}