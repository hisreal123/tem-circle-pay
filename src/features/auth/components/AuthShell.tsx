interface AuthShellProps {
  brandPanel: React.ReactNode;
  children: React.ReactNode;
}

export function AuthShell({ brandPanel, children }: AuthShellProps) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-surface lg:flex-row">
      <aside className="auth-brand-panel relative hidden w-full overflow-hidden lg:flex lg:w-[42%] xl:w-[38%]">
        <div className="w-full">{brandPanel}</div>
      </aside>
      <main className="flex w-full min-w-0 flex-1 items-center justify-center px-6 py-10 lg:px-12 xl:px-16">
        <div className="w-full max-w-lg">{children}</div>
      </main>
    </div>
  );
}
