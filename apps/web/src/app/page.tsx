import { ApiStatus } from './api-status';

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">kos-app</h1>
      <ApiStatus />
    </main>
  );
}