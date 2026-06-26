"use client";

import { useState } from "react";
import { AdminSidebar, type AdminTab } from "@/components/admin/sidebar";
import { BookingsPanel } from "@/components/admin/panels/bookings";
import { CourtsPanel } from "@/components/admin/panels/courts";
import { SettingsPanel } from "@/components/admin/panels/settings";
import { DashboardPanel } from "@/components/admin/panels/dashboard";
import { RevenuePanel } from "@/components/admin/panels/revenue";
import { CustomersPanel } from "@/components/admin/panels/customers";

export default function AdminPage() {
  const [active, setActive] = useState<AdminTab>("bookings");

  return (
    <div className="grid lg:grid-cols-[200px_1fr] min-h-[calc(100vh-56px)]">
      <AdminSidebar active={active} setActive={setActive} />
      <main className="bg-[var(--color-bg)] p-5 sm:p-6 overflow-y-auto">
        {active === "bookings" && <BookingsPanel />}
        {active === "courts" && <CourtsPanel />}
        {active === "settings" && <SettingsPanel />}
        {active === "dashboard" && <DashboardPanel />}
        {active === "revenue" && <RevenuePanel />}
        {active === "customers" && <CustomersPanel />}
      </main>
    </div>
  );
}
