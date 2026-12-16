import Image from "next/image";
import { ArrowUp } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="h-10 w-auto dark:hidden"
          src="/logo/dark-filled-favicon.svg"
          alt="SaaS.Api"
          width={2117}
          height={461}
          priority
        />
        <Image
          className="hidden h-10 w-auto dark:block"
          src="/logo/light-filled-favicon.svg"
          alt="SaaS.Api"
          width={2117}
          height={461}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="text-5xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            <span className="whitespace-nowrap">
              Sacarsm as a{" "}
              <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-heading font-semibold text-[0.9em] dark:bg-white/[.08]">
                Service
              </code>
            </span>
            <span className="block">+++</span>
          </h1>
          <p className="max-w-md text-base leading-6 text-zinc-600 dark:text-zinc-400">
            Because &ldquo;have you tried turning it off and on again&rdquo; is
            so last decade. Our sarcasm is on-demand, enterprise-grade, and
            absolutely thrilled to help.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="icon-lg"
            aria-label="Run"
            title="Run"
            className="size-12 rounded-full [&_svg:not([class*='size-'])]:size-6"
          >
            <ArrowUp />
          </Button>
          <CopyButton
            className="size-12 rounded-full [&_svg:not([class*='size-'])]:size-6"
            text="https://github.com/kayc0des/saas-api"
            label="Copy GitHub URL"
          />
        </div>
      </main>
    </div>
  );
}
