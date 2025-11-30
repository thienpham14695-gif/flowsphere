import React from "react";
import { Footer, Navbar } from "@/components";
import { cn } from "@/utils";

interface Props {
  children: React.ReactNode;
}

const MarketingLayout = ({ children }: Props) => {
  return (
    <>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-0",
          // Grid pattern
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",

          "[mask-image:linear-gradient(to_bottom,black_50%,black_85%,transparent_95%)]"
        )}
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-black/5" />
      <Navbar />
      <main className="mx-auto mt-20 w-full z-0 relative">{children}</main>
      <Footer />
    </>
  );
};

export default MarketingLayout;
