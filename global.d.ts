declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module 'sample-lib-design-system/layout/*' {
  const classes: { [key: string]: string };
  export default classes;
}
