async function testAuth() {
  try {
    // 1. Get CSRF token
    const csrfRes = await fetch("http://localhost:3000/api/auth/csrf");
    const csrfData = await csrfRes.json();
    console.log("CSRF Data:", csrfData);
    const cookies = csrfRes.headers.get("set-cookie") || "";
    console.log("CSRF Set-Cookie:", cookies);

    // Extract csrf token cookie
    const cookieHeader = cookies.split(";")[0];

    // 2. Call callback/credentials
    const params = new URLSearchParams();
    params.append("email", "alex@demo.skillbridge.dev");
    params.append("password", "demo1234");
    params.append("csrfToken", csrfData.csrfToken);
    params.append("redirect", "false");
    params.append("json", "true");

    const callbackRes = await fetch("http://localhost:3000/api/auth/callback/credentials", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Cookie": cookieHeader,
        "Accept": "application/json",
      },
      body: params.toString(),
      redirect: "manual",
    });

    console.log("Status:", callbackRes.status);
    console.log("Headers:", Object.fromEntries(callbackRes.headers.entries()));
    const text = await callbackRes.text();
    console.log("Body:", text);
  } catch (e) {
    console.error("Test failed:", e);
  }
}

testAuth();
