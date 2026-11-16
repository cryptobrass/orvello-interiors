import { ArrowLeft } from "lucide-react";
import { useRouter } from "@tanstack/react-router";

export function PageBackButton() {
  const router = useRouter();

  const goBack = () => {
    if (router.history.canGoBack()) {
      router.history.back();
    } else {
      router.navigate({ to: "/" });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 pt-28">
      <button
        type="button"
        onClick={goBack}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/20 bg-background/80 px-5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-forest-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Go back
      </button>
    </div>
  );
}
