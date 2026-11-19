import SakanyLogo from "@/shared/components/sakany-logo";
import Link from "next/link";

type Props = {
  children: React.ReactNode;
  layoutColumnContent: React.ReactNode;
};

export default function AuthLayout({ children, layoutColumnContent }: Props) {
  return (
    <div className="auth-layout grid md:grid-cols-2 min-h-screen">
      {/* LayoutContent */}
      <div className="layout-content hidden md:flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#2A6F5E_0%,#0D483D_55%,#082D27_100%)]">
        {layoutColumnContent}
      </div>

      {/* Content */}
      <main className="content p-6 md:p-8 flex flex-col justify-between">
        {/* Logo */}
        <div className="logo w-full">
          <Link href={"/"}>
            <SakanyLogo width={50} className="ms-auto" />
          </Link>
        </div>

        {/* content */}
        <div className="main-content">{children}</div>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-xs">
          © سكني. جميع الحقوق محفوظة.
        </footer>
      </main>
    </div>
  );
}
