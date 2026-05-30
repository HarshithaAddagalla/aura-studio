import Link from "next/link";
import { GradientButton } from "@/components/ui/GradientButton";
import { ArrowRightIcon } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs uppercase tracking-[0.4em] text-gold">
        404 · scene not found
      </span>
      <h1 className="mt-6 font-display text-7xl font-light text-text-primary sm:text-9xl">
        Cut.
      </h1>
      <p className="mt-4 max-w-md font-body text-text-secondary">
        This frame never made the final edit. Let&apos;s get you back to the studio.
      </p>
      <Link href="/" className="focus-aura mt-9 inline-block">
        <GradientButton variant="filled">
          Back to studio
          <ArrowRightIcon className="h-4 w-4" />
        </GradientButton>
      </Link>
    </section>
  );
}
