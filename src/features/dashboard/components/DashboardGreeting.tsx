interface DashboardGreetingProps {
  greeting: string;
  firstName: string;
}

export function DashboardGreeting({ greeting, firstName }: DashboardGreetingProps) {
  return (
    <div>
      <h1 className="h1">
        {greeting}, {firstName}
      </h1>
      <p className="mt-1 text-body-sm text-secondary">
        Here&apos;s what&apos;s happening with your finances today.
      </p>
    </div>
  );
}
