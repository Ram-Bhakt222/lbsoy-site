import type { Metadata } from "next";
import { setPasscode } from "../actions";
import SetupToken from "./SetupToken";

export const metadata: Metadata = {
  title: "Set up the inbox",
  robots: { index: false, follow: false },
};

const ERRORS: Record<string, string> = {
  length: "Use 12 to 72 characters.",
  match: "The two passcodes don't match.",
  link: "This setup link has been used or isn't valid.",
};

export default async function InboxSetupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <section className="section">
      <div className="section-inner">
        <h1>Choose your inbox passcode</h1>
        <p>You&apos;ll use it to read messages and approve listings. This page works once.</p>
        <form action={setPasscode} className="ev-form">
          <SetupToken />
          <label>
            Passcode, at least 12 characters
            <input type="password" name="passcode" minLength={12} maxLength={72} autoComplete="new-password" required />
          </label>
          <label>
            Same passcode again
            <input type="password" name="again" minLength={12} maxLength={72} autoComplete="new-password" required />
          </label>
          {error ? <p className="ev-form-error" role="alert">{ERRORS[error] ?? ERRORS.link}</p> : null}
          <button className="btn-primary">Save passcode</button>
        </form>
      </div>
    </section>
  );
}
