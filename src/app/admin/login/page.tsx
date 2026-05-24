import { AdminLogin } from "@/components/admin/admin-login";

type AdminLoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const { error } = await searchParams;
  return <AdminLogin missingEnv={error === "missing-env"} />;
}
