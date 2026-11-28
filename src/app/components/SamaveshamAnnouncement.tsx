import { useRef, type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { samavesham } from "../data/samavesham";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

const eventHref = "?page=samavesham";

export function SamaveshamAnnouncement({
  open,
  onOpenChange,
  onViewEvent,
}: Readonly<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onViewEvent: () => void;
}>) {
  const bannerLink = useRef<HTMLAnchorElement>(null);

  if (Date.now() >= samavesham.promotionEndsAt) return null;

  function handleEventLinkClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpenChange(false);
    onViewEvent();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <div className="bg-[#1a2036] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <p className="text-sm">
            <strong lang="sa" className="text-[#f4cf8b]">{samavesham.name}</strong>
            <span className="mx-2" aria-hidden="true">·</span>
            {samavesham.dates}
          </p>
          <a
            ref={bannerLink}
            href={eventHref}
            onClick={handleEventLinkClick}
            className="inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View upcoming event <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <DialogContent
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          bannerLink.current?.focus();
        }}
        className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-2xl bg-white p-0 sm:max-w-3xl"
      >
        <div className="grid items-center sm:grid-cols-2">
          <div className="px-5 pt-8 pb-5 sm:col-start-2 sm:row-start-1 sm:p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-primary">Upcoming event</p>
            <DialogTitle lang="sa" className="font-display text-3xl leading-tight text-text-main">
              {samavesham.name}
            </DialogTitle>
            <DialogDescription className="mt-3 text-base text-gray-700">
              {samavesham.tagline}
            </DialogDescription>
            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              <strong className="block text-text-main">{samavesham.dates}</strong>
              {samavesham.campus}
            </p>
            <a
              href={eventHref}
              onClick={handleEventLinkClick}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-white hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              Read more <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <img
            src={samavesham.poster}
            alt={`Event poster for ${samavesham.name}`}
            width={1600}
            height={1600}
            className="block h-auto w-full self-center sm:col-start-1 sm:row-start-1"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
