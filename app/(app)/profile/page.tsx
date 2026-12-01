"use client";

import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { Toggle } from "@/components/Toggle";
import { useDemoState } from "@/lib/store";

export default function ProfilePage() {
  const { toggles, setToggle } = useDemoState();

  return (
    <>
      <Header title="Profile" />
      <main className="space-y-5 px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-[18px] font-bold text-white">
            JA
          </div>
          <div>
            <p className="text-[16px] font-semibold text-slate-900">Jordan Alvarez</p>
            <p className="text-[13px] text-slate-500">jordan@example.com</p>
          </div>
        </div>

        <div>
          <h2 className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-slate-400">
            Security
          </h2>
          <Card padded={false} className="divide-y divide-slate-100 px-4">
            <Toggle
              label="Face ID login"
              description="Use biometrics to sign in"
              checked={toggles.biometricLogin}
              onChange={(v) => setToggle("biometricLogin", v)}
            />
            <Toggle
              label="Push notifications"
              description="Alerts for transfers and deposits"
              checked={toggles.pushNotifications}
              onChange={(v) => setToggle("pushNotifications", v)}
            />
          </Card>
        </div>

        <div>
          <h2 className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-slate-400">
            Communication
          </h2>
          <Card padded={false} className="divide-y divide-slate-100 px-4">
            <Toggle
              label="Email statements"
              description="Monthly summary by email"
              checked={toggles.emailStatements}
              onChange={(v) => setToggle("emailStatements", v)}
            />
            <Toggle
              label="Marketing emails"
              description="Offers and product news"
              checked={toggles.marketingEmails}
              onChange={(v) => setToggle("marketingEmails", v)}
            />
          </Card>
        </div>

        <div>
          <h2 className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-slate-400">
            About
          </h2>
          <Card>
            <p className="text-[13px] text-slate-500">
              Homeward is a fictional product created for a class project.
            </p>
          </Card>
        </div>
      </main>
    </>
  );
}
