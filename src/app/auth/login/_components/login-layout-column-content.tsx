import Image from "next/image";
import authLayoutLogo from "@/images/auth-layout-logo.svg";

export default function LoginLayoutColumnContent() {
  return (
    <div className="login-layout-column-content text-center">
      {/* Image */}
      <Image
        src={authLayoutLogo}
        alt="sakany home layout logo"
        className="size-50 md:size-54 lg:size-56 mx-auto"
      />

      {/* Text */}
      <div className="text mt-4 text-center text-white">
        <h3 className="text-2xl font-bold leading-tight md:text-3xl">
          زميل سكنك ببساطة
        </h3>
        <p className="mt-2 text-sm text-slate-300/80 md:text-base">
          أكثر من 12,000 طالب لقوا سكناً مناسباً عن طريق سكني
        </p>
      </div>

      {/* Student Card */}
      <div className="student-card mt-6 flex w-full max-w-md items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-right shadow-lg backdrop-blur-sm">
        <div className="student-info flex items-center gap-3">
          <div className="student-avatar flex size-10 shrink-0 items-center justify-center rounded-full bg-[#ef4a45] text-sm font-bold text-white">
            سا
          </div>
          <div className="student-details">
            <h4 className="text-sm font-bold text-white">سارة محمود</h4>
            <p className="mt-1 text-xs text-slate-300/75">جامعة القاهرة</p>
          </div>
        </div>
        <div className="match-rate text-xl font-bold text-white">92%</div>
      </div>
    </div>
  );
}
