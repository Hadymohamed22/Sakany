import Link from "next/link";
import AuthLayout from "../auth-layout";
import LoginForm from "./_components/login-form";
import LoginLayoutColumnContent from "./_components/login-layout-column-content";

export default function Page() {
  return (
    <AuthLayout layoutColumnContent={<LoginLayoutColumnContent />}>
      {/* Header */}
      <header className="text-center">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
          أهلاً بيك تاني 👋
        </h2>

        {/* Subtitle */}
        <p className="text-gray-400 text-xs md:text-sm mt-2">
          سجّل دخولك وكمّل رحلة البحث عن سكنك.
        </p>
      </header>

      {/* Form */}
      <LoginForm />

      {/* You Not Have An Account */}
      <p className="text-center text-xs md:text-sm mt-8 space-x-2">
        <span className="text-gray-500">لسه معندكش حساب؟</span>
        <Link href={"/auth/register"} className="text-custom-primary font-bold">
          إنشاء حساب جديد
        </Link>
      </p>
    </AuthLayout>
  );
}
