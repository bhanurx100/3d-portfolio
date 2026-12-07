import { ArrowLink, Note } from "@/components/shell/Primitives";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <main
      className="flex min-h-screen flex-col items-start justify-center bg-page px-5 pt-24 text-ink md:px-10"
      data-testid="not-found-page"
    >
      <Note accent>404 // Uncharted Corridor</Note>
      <h1 className="f-display mt-4 text-6xl sm:text-8xl">This doorway does not exist.</h1>
      <p className="f-serif mt-4 max-w-md text-xl c-mut">Return to the main passage to explore the work.</p>
      <div className="mt-8">
        <ArrowLink to="/" testid="not-found-home-link">
          Return to Passage
        </ArrowLink>
      </div>
    </main>
  );
}
