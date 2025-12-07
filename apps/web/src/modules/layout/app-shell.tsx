import { AppNavBar, AppSideBar } from "@/modules/layout";
import type { MeResponseDto } from "@acme/shared";

export const AppShell = ({
  children,
  me,
}: {
  me: MeResponseDto;
  children: React.ReactNode;
}) => {
  return (
    <div className="flex h-screen bg-background">
      <AppSideBar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <AppNavBar me={me} />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};
