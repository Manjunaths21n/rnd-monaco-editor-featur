export const unpkgPathPlugin = () => {
  return {
    name: "unpkg-path-plugin",
    setup(build) {

      // Handle relative paths like:  import "./App.js"
      build.onResolve({ filter: /^\.+\// }, (args) => {
        return {
          namespace: "local",
          path: new URL(args.path, "file://" + args.resolveDir + "/").toString(),
        };
      });

      // Handle entry file
      build.onResolve({ filter: /^index\.js$/ }, (args) => {
        return {
          namespace: "local",
          path: "file:///index.js",
        };
      });

      // Handle NPM packages like "react"
      build.onResolve({ filter: /^[^./].*/ }, (args) => {
        return {
          namespace: "http",
          path: `https://unpkg.com/${args.path}`,
        };
      });

    }
  };
};
