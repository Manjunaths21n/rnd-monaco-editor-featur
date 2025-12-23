/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import * as esbuild from "esbuild-wasm";
import { unpkgPathPlugin } from "./unpkg-path-plugin";
import { fetchPlugin } from "./fetch-plugin";
import { initializeEsbuild } from "../../esbuild-init";

export const Preview = (props: { files: Record<string, any>, entryFile: string }) => {
  const { entryFile, files } = props;
  const iframeRef = useRef<HTMLIFrameElement>(null);


  useEffect(() => {
    const buildBundle = async () => {
      await initializeEsbuild();   // ALWAYS SAFE (only initializes once)
  
      const result = await esbuild.build({
        entryPoints: [entryFile],
        bundle: true,
        write: false,
        plugins: [
          unpkgPathPlugin(),
          fetchPlugin(files),
        ],
      });

      const code = result.outputFiles[0].text;
  
      iframeRef.current!.srcdoc =  `<html><body>
      <script>
        const log = (...a) => parent.postMessage({type:'iframe-log',value:a}, '*');
        console.log = log;
        try { ${code} } catch(err) {
          document.body.innerHTML = '<pre style="color:red">'+err+'</pre>';
        }
      </script>
    </body></html>`;
    };
  
    buildBundle();
  }, [files, entryFile]);


  return (
    <iframe
      title="preview"
      ref={iframeRef}
      style={{ width: "100%", height: "50%" }}
    />
  );
};
