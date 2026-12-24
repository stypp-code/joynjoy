import { LoginPage, loginMetadata } from "@/components/account/LoginPage";

export const metadata = loginMetadata("Forgot password");

export default function Page() {
  return <LoginPage start="forgot" />;
}
