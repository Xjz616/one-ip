export async function onRequest(context) {
  return context.env.ONE_IP.fetch(context.request);
}
