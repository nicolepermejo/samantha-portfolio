export default async function handler(request, response) {
  const upstream = await fetch("https://nicpermejo.goatcounter.com/counter/%2F.svg", {
    cache: "no-store"
  });

  if (!upstream.ok) {
    response.status(upstream.status).end();
    return;
  }

  response.setHeader("Content-Type", upstream.headers.get("content-type") || "image/svg+xml");
  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.status(200).send(Buffer.from(await upstream.arrayBuffer()));
}
