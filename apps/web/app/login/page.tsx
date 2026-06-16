"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <>
      <button
        onClick={() => signIn("google")}
      >
        Google
      </button>

      <button
        onClick={() => signIn("github")}
      >
        GitHub
      </button>
    </>
  );
}