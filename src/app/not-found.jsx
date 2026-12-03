import BackHomeButton from "@/components/buttons/BackHomeButton";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="text-lg text-text-80">
        Sorry, we couldn&apos;t find the page you were looking for
      </h1>
      <img src="/img/holidaze-404.svg" className="mx-4 max-w-2xl" />
      <BackHomeButton />
    </div>
  );
}
