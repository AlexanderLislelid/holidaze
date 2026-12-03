import BreadCrumb from "@/components/navigation/BreadCrumb";
import BackHomeButton from "@/components/buttons/BackHomeButton";

export default function ComingSoonPage() {
  return (
    <div>
      <BreadCrumb href="/" name="venues" />
      <div className="flex flex-col items-center">
        <h1 className="mt-8 mb-4 text-center text-2xl">
          This page is still under construction.
        </h1>
        <p className="text-muted-100 italic">Check back later</p>
        <BackHomeButton />
      </div>
    </div>
  );
}
