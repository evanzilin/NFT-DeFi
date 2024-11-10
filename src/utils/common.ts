export const sleep = (time: number) =>
  new Promise((resolve) => setTimeout(resolve, time));

export function getSignableMessage(): string {
  const dt = new Date().getTime();
  return "auth_" + String(dt - (dt % 600000));
}
