import AuthLayout from "@/components/auth/AuthLayout";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create Your Account"
      description="Join MediBook and make managing your healthcare easier."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
