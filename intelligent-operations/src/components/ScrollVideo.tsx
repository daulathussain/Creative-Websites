import { useEffect, useRef, useState } from 'react';

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260729_102822_0e6c87e8-c141-4744-bf32-ad30db296371.mp4';
const POSTER_SRC = '/hero-poster.jpg';

const MAX_FRAMES = 90;
const MIN_FRAMES = 24;
const FRAME_FPS = 12;
const FRAME_MAX_WIDTH = 960;

function drawCover(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  canvasWidth: number,
  canvasHeight: number,
) {
  const scale = Math.max(canvasWidth / sourceWidth, canvasHeight / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const dx = (canvasWidth - drawWidth) / 2;
  const dy = (canvasHeight - drawHeight) / 2;
  ctx.drawImage(source, dx, dy, drawWidth, drawHeight);
}

export function ScrollVideo() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const offscreenVideoRef = useRef<HTMLVideoElement | null>(null);

  const framesRef = useRef<ImageBitmap[]>([]);
  const framesReadyRef = useRef(false);
  const progressRef = useRef(0);
  const smoothedRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastSeekRef = useRef(0);

  const [posterVisible, setPosterVisible] = useState(true);
  const [videoVisible, setVideoVisible] = useState(true);
  const [canvasVisible, setCanvasVisible] = useState(false);
  const [videoHasFrame, setVideoHasFrame] = useState(false);

  // Scroll progress tracking
  useEffect(() => {
    function handleScroll() {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const raw = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      progressRef.current = Math.min(1, Math.max(0, raw));
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Extract frames into an offscreen cache for smooth scrubbing
  useEffect(() => {
    const visibleVideo = videoRef.current;
    if (!visibleVideo) return;

    let cancelled = false;

    async function extractFrames() {
      await new Promise<void>((resolve) => {
        if (!visibleVideo) return resolve();
        if (visibleVideo.readyState >= 2) return resolve();
        const onLoaded = () => {
          visibleVideo?.removeEventListener('loadeddata', onLoaded);
          resolve();
        };
        visibleVideo.addEventListener('loadeddata', onLoaded);
      });

      await new Promise((resolve) => setTimeout(resolve, 300));
      if (cancelled) return;

      const offscreen = document.createElement('video');
      offscreen.src = VIDEO_SRC;
      offscreen.muted = true;
      offscreen.playsInline = true;
      offscreen.preload = 'auto';
      offscreen.crossOrigin = 'anonymous';
      offscreenVideoRef.current = offscreen;

      await new Promise<void>((resolve) => {
        const onLoaded = () => {
          offscreen.removeEventListener('loadedmetadata', onLoaded);
          resolve();
        };
        offscreen.addEventListener('loadedmetadata', onLoaded);
      });

      if (cancelled) return;

      const duration = offscreen.duration || 0;
      if (!duration || !isFinite(duration)) return;

      const frameCount = Math.min(
        MAX_FRAMES,
        Math.max(MIN_FRAMES, Math.floor(duration * FRAME_FPS)),
      );

      const videoWidth = offscreen.videoWidth || 1920;
      const videoHeight = offscreen.videoHeight || 1080;
      const scale = Math.min(1, FRAME_MAX_WIDTH / videoWidth);
      const captureWidth = Math.round(videoWidth * scale);
      const captureHeight = Math.round(videoHeight * scale);

      const captureCanvas = document.createElement('canvas');
      captureCanvas.width = captureWidth;
      captureCanvas.height = captureHeight;
      const captureCtx = captureCanvas.getContext('2d');
      if (!captureCtx) return;

      const bitmaps: ImageBitmap[] = [];

      for (let i = 0; i < frameCount; i++) {
        if (cancelled) return;
        const time = (i / (frameCount - 1)) * Math.max(0, duration - 0.05);

        await new Promise<void>((resolve) => {
          const onSeeked = () => {
            offscreen.removeEventListener('seeked', onSeeked);
            resolve();
          };
          offscreen.addEventListener('seeked', onSeeked);
          offscreen.currentTime = time;
        });

        if (cancelled) return;

        captureCtx.drawImage(offscreen, 0, 0, captureWidth, captureHeight);
        try {
          const bitmap = await createImageBitmap(captureCanvas);
          bitmaps.push(bitmap);
        } catch {
          // ignore frame extraction failure, fallback path still works
        }
      }

      if (cancelled) return;

      framesRef.current = bitmaps;
      framesReadyRef.current = bitmaps.length > 0;
      if (framesReadyRef.current) {
        setCanvasVisible(true);
      }
    }

    extractFrames().catch(() => {
      // silently fall back to direct video seeking
    });

    return () => {
      cancelled = true;
      offscreenVideoRef.current = null;
    };
  }, []);

  // Poster fade-out once video has a frame or frame cache is ready
  useEffect(() => {
    if (videoHasFrame || framesReadyRef.current) {
      setPosterVisible(false);
    }
  }, [videoHasFrame]);

  useEffect(() => {
    if (canvasVisible) {
      const timeout = setTimeout(() => setVideoVisible(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [canvasVisible]);

  // Main render loop: lerp progress, draw to canvas or seek fallback video
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;
    const video = videoRef.current;

    function resizeCanvas() {
      if (!canvas || !containerRef.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function tick() {
      smoothedRef.current += (progressRef.current - smoothedRef.current) * 0.12;
      const smoothed = smoothedRef.current;

      if (framesReadyRef.current && ctx && canvas) {
        const frames = framesRef.current;
        const index = Math.min(frames.length - 1, Math.floor(smoothed * frames.length));
        const frame = frames[index];
        if (frame) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawCover(ctx, frame, frame.width, frame.height, canvas.width, canvas.height);
        }
      } else if (video && video.duration && isFinite(video.duration)) {
        const targetTime = smoothed * Math.max(0, video.duration - 0.05);
        if (Math.abs(video.currentTime - targetTime) > 0.04) {
          video.currentTime = targetTime;
          lastSeekRef.current = targetTime;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0a]"
    >
      <img
        src={POSTER_SRC}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          posterVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setVideoHasFrame(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          videoVisible && videoHasFrame ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          canvasVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
