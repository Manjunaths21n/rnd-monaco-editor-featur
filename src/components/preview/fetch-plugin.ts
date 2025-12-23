import axios from "axios";

export const fetchPlugin = (files) => {
  return {
    name: "fetch-plugin",
    setup(build) {
      
      // Handle local files
      build.onLoad({ filter: /.*/, namespace: "local" }, (args) => {
        // Normalize path → remove file:// and leading slash
        let path = args.path.replace("file://", "");
        if (path.startsWith("/")) path = path.slice(1);

        const file = files[path];
        if (!file) {
          throw new Error(`File not found: ${path}`);
        }

        return {
          loader: "jsx",
          contents:  typeof file === "string" ? file : file.code,
        };
      });

      // Handle remote HTTP files
      build.onLoad({ filter: /.*/, namespace: "http" }, async (args) => {
        const { data } = await axios.get(args.path);

        return {
          loader: "jsx",
          contents: data,
        };
      });

      // Ignore Node built-ins (fs, path, crypto…)
      build.onResolve({ filter: /^(fs|path|os|crypto|http|https)$/ }, () => {
        return { path: "empty:", namespace: "empty" };
      });

      build.onLoad({ filter: /.*/, namespace: "empty" }, () => {
        return { contents: "", loader: "js" };
      });

    },
  };
};
