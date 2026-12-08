"use client";

import React from "react";
import { usePathname } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import TitleBlock from "@/components/site/TitleBlock";
import styles from "@/components/site/Shell.module.scss";

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin") || pathname.startsWith("/login");

  if (isAdminRoute) return <>{children}</>;

  return (
    <div className={`${styles.shell} sheet-bg`}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <div className={styles.frame}>
        <SiteHeader />
        <main id="main" className={styles.main}>
          {children}
        </main>
        <TitleBlock />
      </div>
    </div>
  );
};

export default ClientLayout;
