import * as esbuild from "esbuild-wasm";

let initializePromise: Promise<void> | null = null;

export function initializeEsbuild() {
  if (!initializePromise) {
    initializePromise = esbuild.initialize({
      wasmURL: "/esbuild.wasm",
      worker: true,
    });
  }
  return initializePromise;
}
