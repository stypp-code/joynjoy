import { LoginPage, loginMetadata } from "@/components/account/LoginPage";

export const metadata = loginMetadata("Reset password");

export default function Page() {
  return <LoginPage start="reset" />;
}
