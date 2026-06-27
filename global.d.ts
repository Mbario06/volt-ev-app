// CSS module type declarations (used by Expo web template files)
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// Side-effect CSS imports (used by global.css and similar)
declare module '*.css' {
  const content: never;
  export default content;
}
