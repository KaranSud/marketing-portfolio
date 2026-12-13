// Cloudflare Pages answers every request with the whole file, but Safari on iPhone and Mac only plays
// video when the server honours byte ranges (206). This worker runs only on /Results/* (see _routes.json)
// and slices the static file for Range requests. Everything else stays plain static hosting.
const worker = {
  async fetch(request, env) {
    const range = request.headers.get("range");
    const res = await env.ASSETS.fetch(new Request(request.url, { method: request.method }));
    if (res.status !== 200) return res;
    const headers = new Headers(res.headers);
    headers.set("accept-ranges", "bytes");
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === "" && m[2] === "")) return new Response(res.body, { status: 200, headers });
    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    let start, end;
    if (m[1] === "") { start = Math.max(0, size - Number(m[2])); end = size - 1; }
    else { start = Number(m[1]); end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1); }
    if (start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}`, "accept-ranges": "bytes" } });
    }
    headers.set("content-range", `bytes ${start}-${end}/${size}`);
    headers.set("content-length", String(end - start + 1));
    return new Response(request.method === "HEAD" ? null : buf.slice(start, end + 1), { status: 206, headers });
  },
};

export default worker;
