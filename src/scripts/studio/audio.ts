// Ein gemeinsamer AudioContext, entsteht erst beim ersten Klick.
let ctx: AudioContext | undefined;
export const audioCtx = () => {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
};
