import { handlers } from "../src/lib/auth";
import { NextRequest } from "next/server";

async function main() {
  try {
    // 1. Get CSRF
    const csrfReq = new NextRequest("http://localhost:3000/api/auth/csrf", {
      headers: { host: "localhost:3000" },
    });
    const csrfRes = await handlers.GET(csrfReq);
    const csrfData = await csrfRes.json();
    const setCookie = csrfRes.headers.get("set-cookie") || "";
    console.log("Got CSRF token:", csrfData.csrfToken);
    console.log("Got Set-Cookie:", setCookie);

    // 2. Post credentials callback
    const cookieHeader = setCookie.split(";")[0];
    const body = new URLSearchParams({
      email: "alex@demo.skillbridge.dev",
      password: "demo1234",
      csrfToken: csrfData.csrfToken,
    });

    const postReq = new NextRequest("http://localhost:3000/api/auth/callback/credentials", {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded",
        "host": "localhost:3000",
        "cookie": cookieHeader,
      },
      body: body.toString(),
    });

    const res = await handlers.POST(postReq);
    console.log("Response status:", res.status);
    console.log("Response headers:", Object.fromEntries(res.headers.entries()));
    const text = await res.text();
    console.log("Response body:", text);
  } catch (err: any) {
    console.error("CAUGHT ERROR:", err);
    if (err.cause) console.error("CAUSE:", err.cause);
  }
}

main();
