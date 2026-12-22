"use client";

import { useEffect, useState } from "react";

/** Reads the setup code from after the # in the link, which browsers never send to servers or logs. */
export default function SetupToken() {
  const [token, setToken] = useState("");
  useEffect(() => setToken(decodeURIComponent(window.location.hash.slice(1))), []);
  return <input type="hidden" name="setup" value={token} readOnly />;
}
