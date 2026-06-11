export default function Home() {
  const posthog = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!posthog) {
    return (
      <div>
        <h1>Posthog key is not found</h1>
      </div>
    );
  }
  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}
