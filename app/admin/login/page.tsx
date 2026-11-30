import { redirect } from "next/navigation";

export const metadata = {
  title: "एडमिन लॉगिन | AP Today News 24",
  robots: { index: false, follow: false },
};

export default function AdminLoginRedirect() {
  redirect("/admin");
}
