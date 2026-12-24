import { LoginPage, loginMetadata } from "@/components/account/LoginPage";

export const metadata = loginMetadata("Create an account");

export default function Page() {
  return <LoginPage start="signup" />;
}
