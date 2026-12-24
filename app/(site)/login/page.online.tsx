import { LoginPage, loginMetadata } from "@/components/account/LoginPage";

export const metadata = loginMetadata("Log in");

export default function Page() {
  return <LoginPage start="login" />;
}
