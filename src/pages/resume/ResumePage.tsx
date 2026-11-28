import { aboutService } from "../../features/about/about.service";
import { Link } from "../../shared/ui/primitive/Button/IconLink";
import { LuExternalLink } from "react-icons/lu";

export function ResumePage() {
  const developer = aboutService.getDeveloper();

  return (
    <main className="section mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="text-center sm:text-left">
          <h1 className="font-finlandica text-3xl font-bold md:text-4xl">
            Resume
          </h1>
          <p className="text-neutral-secondary mt-2 max-w-lg text-sm">
            Preview of your current PDF résumé. Use download to save or print the
            file.
          </p>
        </div>
        <Link
          href={developer.resume}
          target="_blank"
          rel="noreferrer noopener"
          variant="ghost-light"
          hover="light"
          y="center"
          className="mx-auto flex w-fit gap-x-1.5 px-6 py-2 sm:mx-0"
        >
          <LuExternalLink className="size-4" />
          Download PDF
        </Link>
      </div>
      <div className="border-neutral/20 overflow-hidden rounded-xl border bg-neutral">
        <iframe
          title={`${developer.name} resume`}
          src={developer.resume}
          className="h-[min(82vh,960px)] w-full"
        />
      </div>
    </main>
  );
}