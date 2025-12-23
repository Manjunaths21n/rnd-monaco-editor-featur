import * as esbuild from "esbuild-wasm";

let initialized = false;

export async function startEsbuild() {
  if (initialized) return;   // already done

  await esbuild.initialize({
    wasmURL: "/esbuild.wasm",
    worker: true,
  });

  initialized = true;   // mark AFTER initialize resolves
}
