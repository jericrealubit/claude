export default function Home() {
  return (
    <div className="flex flex-1 min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-semibold">Hello world</h1>
      <ul className="list-disc space-y-1 text-lg text-zinc-600 dark:text-zinc-400">
        <li>Works right in your terminal — no context switching</li>
        <li>Understands your whole codebase, not just open files</li>
        <li>Edits files, runs commands, and fixes tests for you</li>
        <li>Handles multi-step tasks end to end</li>
        <li>Powered by Claude&apos;s frontier models</li>
      </ul>
    </div>
  );
}
