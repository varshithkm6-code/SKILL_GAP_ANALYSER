async function testRegistrationAndLogin() {
  const testEmail = `candidate_${Date.now()}@example.com`;
  const testPassword = "password123";
  const testName = "Jane Doe";

  console.log(`[1] Registering user: ${testEmail}...`);
  const regRes = await fetch("http://localhost:3000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: testName, email: testEmail, password: testPassword }),
  });

  const regData = await regRes.json();
  console.log("Register status:", regRes.status, "Response:", regData);

  if (regRes.status !== 201) {
    throw new Error("Registration failed!");
  }

  console.log(`[2] Logging in as newly registered user...`);
  // Get CSRF
  const csrfRes = await fetch("http://localhost:3000/api/auth/csrf");
  const csrfData = await csrfRes.json();
  const cookies = csrfRes.headers.get("set-cookie") || "";
  const cookieHeader = cookies.split(";")[0];

  const params = new URLSearchParams({
    email: testEmail,
    password: testPassword,
    csrfToken: csrfData.csrfToken,
  });

  const loginRes = await fetch("http://localhost:3000/api/auth/callback/credentials", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "Cookie": cookieHeader,
    },
    body: params.toString(),
    redirect: "manual",
  });

  console.log("Login Status:", loginRes.status);
  console.log("Login Location:", loginRes.headers.get("location"));
  const setCookie = loginRes.headers.get("set-cookie");
  console.log("Session Cookie Created:", !!setCookie && setCookie.includes("authjs.session-token"));
}

testRegistrationAndLogin().catch(console.error);
