import type { Metadata } from "next";
import { googleClientId } from "@/lib/online";
import { privateRobots } from "@/lib/public-metadata";
import { Container, PageHero } from "../Section";
import { LoginFlow, type LoginStart } from "./LoginFlow";

const pages: Record<LoginStart, { title: string; line: string }> = {
  login: { title: "Your account", line: "Log in to see your bookings." },
  signup: { title: "Your account", line: "Create one to see your bookings in one place." },
  forgot: { title: "Forgot password", line: "Get a code and choose a new password." },
  reset: { title: "Reset password", line: "Use your code to choose a new password." },
};

/** Google's button works only when Google learns the website's name, which this rule gives without the page's address. */
const referrer = googleClientId ? "strict-origin-when-cross-origin" : "no-referrer";

export const loginMetadata = (title: string): Metadata => ({ robots: privateRobots, referrer, title });

export function LoginPage({ start }: { start: LoginStart }) {
  const { title, line } = pages[start];
  return (
    <>
      <PageHero edition="checkout" title={title} line={line} crumbs={[{ label: "My bookings", href: "/account/" }, { label: title }]} />
      <Container className="py-12 md:py-16">
        <LoginFlow start={start} />
      </Container>
    </>
  );
}
