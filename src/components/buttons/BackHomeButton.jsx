import Link from "next/link";
export default function BackHomeButton() {
  return (
    <Link
      href="/"
      className="my-8 rounded-full bg-primary-100 px-4 py-2 text-white hover:bg-primary-hover"
    >
      Back to homepage
    </Link>
  );
}
