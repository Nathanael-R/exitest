import {
  FaceLandmarker,
  FilesetResolver,
  type FaceLandmarkerResult,
} from "@mediapipe/tasks-vision";
import React, { useCallback, useEffect, useRef, useState } from "react";

type LoadState =
  | { status: "idle" }
  | { status: "loading-model" }
  | { status: "ready" }
  | { status: "running" }
  | { status: "error"; error: string };

const WASM_BASE_URL =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm";

const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

interface Options {
  numFaces: number;
  showBlendshapes: boolean;
  showBoundingBox: boolean;
  pointSize: number;
  confidenceThreshold: number;
}

interface FaceLandmarkerProps {
  imageUrl?: string;
}

export const NewFaceLandmarkerComponent: React.FC<FaceLandmarkerProps> = ({
  imageUrl,
}) => {
  const [landmarker, setLandmarker] = useState<FaceLandmarker | null>(null);
  const [state, setState] = useState<LoadState>({ status: "idle" });
  const [result, setResult] = useState<FaceLandmarkerResult | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  const [options, setOptions] = useState<Options>({
    numFaces: 2,
    showBlendshapes: true,
    showBoundingBox: true,
    pointSize: 4.5,
    confidenceThreshold: 0.5,
  });

  console.log("imageUrl prop", imageUrl);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize landmarker
  useEffect(() => {
    console.log("image", imageUrl)
    let cancelled = false;
    (async () => {
      try {
        setState({ status: "loading-model" });

        const resolver = await FilesetResolver.forVisionTasks(WASM_BASE_URL);
        if (cancelled) return;

        try {
          const lm = await FaceLandmarker.createFromOptions(resolver, {
            baseOptions: {
              modelAssetPath: MODEL_URL,
              delegate: "GPU",
            },
            runningMode: "IMAGE",
            numFaces: options.numFaces,
            outputFaceBlendshapes: options.showBlendshapes,
            outputFacialTransformationMatrixes: true,
          });
          if (!cancelled) {
            setLandmarker(lm);
            setState({ status: "ready" });
          }
        } catch (gpuErr) {
          // Retry with CPU delegate when GPU init fails
          const lm = await FaceLandmarker.createFromOptions(resolver, {
            baseOptions: {
              modelAssetPath: MODEL_URL,
              delegate: "CPU",
            },
            runningMode: "IMAGE",
            numFaces: options.numFaces,
            outputFaceBlendshapes: options.showBlendshapes,
            outputFacialTransformationMatrixes: true,
          });
          if (!cancelled) {
            setLandmarker(lm);
            setState({ status: "ready" });
          }
        }
      } catch (e: any) {
        if (!cancelled) {
          setState({
            status: "error",
            error: e?.message || "Failed to load FaceLandmarker",
          });
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!landmarker) return;
  }, [options, landmarker]);

  const lastObjectUrlRef = useRef<string | null>(null);

  const runDetect = useCallback(async () => {
    if (!landmarker || !imgRef.current) return;
    try {
      setState((s) => (s.status === "ready" ? { status: "running" } : s));
      const detection = await landmarker.detect(imgRef.current);
      setResult(detection);
      draw(detection);
      setState({ status: "ready" });
    } catch (e: any) {
      setState({ status: "error", error: e?.message || "Detection failed" });
    }
  }, [landmarker, options.pointSize, options.showBoundingBox]);

  const onImageLoad = useCallback(() => {
    setImgLoaded(true);
    // If landmarker is ready, run immediately; otherwise, effect below will catch it
    if (landmarker) runDetect();
  }, [landmarker, runDetect]);

  // If the image was cached and loaded before the model, run detection when model becomes ready
  useEffect(() => {
    if (!landmarker) return;
    const img = imgRef.current;
    const canRun = imgLoaded || (img && img.complete && img.naturalWidth > 0);
    if (canRun) {
      // wait one frame to ensure layout/styles are applied
      const id = requestAnimationFrame(() => runDetect());
      return () => cancelAnimationFrame(id);
    }
  }, [landmarker, imgLoaded, imageUrl, options.pointSize, options.showBoundingBox, runDetect]);

  const draw = (res: FaceLandmarkerResult | null) => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!res || !res.faceLandmarks.length) return;

    res.faceLandmarks.forEach((landmarks, faceIndex) => {
      // Extract bounding box if requested
      if (options.showBoundingBox) {
        let minX = Infinity,
          minY = Infinity,
          maxX = -Infinity,
          maxY = -Infinity;
        landmarks.forEach((lm) => {
          const x = lm.x * canvas.width;
          const y = lm.y * canvas.height;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        });
        ctx.strokeStyle = "#00FFC2";
        ctx.lineWidth = 2;
        ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
        ctx.font = "14px sans-serif";
        ctx.fillStyle = "#00FFC2";
        ctx.fillText(`Face ${faceIndex + 1}`, minX + 4, minY + 16);
      }

      // Draw points
      ctx.fillStyle = "#ff3d71";
      landmarks.forEach((lm) => {
        const x = lm.x * canvas.width;
        const y = lm.y * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, options.pointSize, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  };


  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (lastObjectUrlRef.current)
        URL.revokeObjectURL(lastObjectUrlRef.current);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-3">
      <div className="relative border border-gray-200 bg-gray-50 min-h-[260px] flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <>
            <img
              ref={imgRef}
              src={imageUrl}
              alt="source"
              onLoad={onImageLoad}
              className="h-[400px] object-contain mx-auto"
            />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 max-w-full pointer-events-none z-10"
            />
            {state.status === 'error' && (
              <div className="absolute bottom-2 left-2 right-2 text-xs text-red-500 bg-white/70 px-2 py-1 rounded">
                {state.error}
              </div>
            )}
          </>
        ) : (
          <p className="text-gray-500 text-sm text-center px-4">
            Pass an imageUrl prop to <code>NewFaceLandmarkerComponent</code> to
            begin analysis.
          </p>
        )}
      </div>

      {/* {result?.faceBlendshapes?.length && options.showBlendshapes && (
        <details className="mt-4" open>
          <summary className="cursor-pointer">
            Blendshapes (Face 1) – Top 10
          </summary>
          <ul className="font-mono text-xs columns-2 mt-2">
            {result.faceBlendshapes[0].categories
              .slice()
              .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
              .slice(0, 10)
              .map((c) => (
                <li key={c.index}>
                  {c.categoryName}: {(c.score * 100).toFixed(1)}%
                </li>
              ))}
          </ul>
        </details>
      )} */}

      {/* {result && (
        <details className="mt-4">
          <summary className="cursor-pointer">Raw Result JSON</summary>
          <pre className="bg-black text-green-400 p-3 overflow-x-auto text-xs max-h-[400px] whitespace-pre-wrap">
            {JSON.stringify(result, null, 2)}
          </pre>
        </details>
      )} */}
    </div>
  );
};

export default NewFaceLandmarkerComponent;
