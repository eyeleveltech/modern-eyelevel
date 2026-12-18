"use client";

import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header";
import EnhancedFooter from "@/components/layout/EnhancedFooter";

const CampaignModeContext = createContext(false);

export function useCampaignMode() {
  return useContext(CampaignModeContext);
}

function CampaignQueryObserver({
  onChange,
}: {
  onChange: (active: boolean) => void;
}) {
  const searchParams = useSearchParams();
  const isLp = searchParams?.get("lp") === "1";

  useEffect(() => {
    onChange(isLp);
  }, [isLp, onChange]);

  return null;
}

interface ServiceCampaignShellProps {
  children: ReactNode;
  footerMascotBgClass?: string;
}

export function ServiceCampaignShell({
  children,
  footerMascotBgClass = "bg-background",
}: ServiceCampaignShellProps) {
  const [isCampaignMode, setIsCampaignMode] = useState(false);

  return (
    <CampaignModeContext.Provider value={isCampaignMode}>
      <div
        data-campaign-mode={isCampaignMode ? "true" : "false"}
        className="min-h-screen overflow-x-clip bg-background pb-24 lg:pb-0"
      >
        <Suspense fallback={null}>
          <CampaignQueryObserver onChange={setIsCampaignMode} />
        </Suspense>

        <Header compact={isCampaignMode} hideMenu={isCampaignMode} />

        {children}

        <EnhancedFooter
          showCTA={false}
          mascotBgClass={footerMascotBgClass}
          hideDirectoryLinks={isCampaignMode}
        />
      </div>
    </CampaignModeContext.Provider>
  );
}
