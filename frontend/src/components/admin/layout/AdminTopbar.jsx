import { Bell, ChevronDown } from "lucide-react";

function AdminTopbar() {
  return (
    <header className="sticky top-0 z-20 h-[78px] border-b border-[#e5e7eb] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
      <div className="flex h-full min-w-0 items-center justify-between gap-4 px-4 sm:px-6 lg:px-[39px]">
        <h1 className="text-[15px] font-extrabold tracking-normal text-[#0f172a] sm:text-[16px]">
          Bienvenue, <span className="text-[#ff101c]">Admin</span>
        </h1>

        <div className="flex items-center gap-[26px]">
          <button
            type="button"
            className="relative grid h-10 w-10 place-items-center rounded-full text-[#111827]"
            aria-label="Notifications"
          >
            <Bell size={21} strokeWidth={1.9} aria-hidden="true" />
            <span className="absolute right-[5px] top-[5px] grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#ff101c] px-1 text-[10px] font-black leading-none text-white">
              3
            </span>
          </button>

          <button
            type="button"
            className="flex items-center gap-[14px] rounded-full text-[#111827]"
            aria-label="Menu admin"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef0f4] text-[15px] font-semibold text-[#111827]">
              A
            </span>
            <span className="hidden text-[14px] font-extrabold text-[#111827] sm:inline">
              Admin
            </span>
            <ChevronDown
              size={16}
              strokeWidth={2.1}
              className="hidden text-[#111827] sm:block"
            />
          </button>
        </div>
      </div>
    </header>
  );
}

export default AdminTopbar;
