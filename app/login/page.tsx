import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Masuk", description: "Masuk ke BarudakGaul" };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}