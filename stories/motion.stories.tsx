import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ArrowRight, Bookmark, BookmarkPlus, Download, Share2, Sparkles } from "lucide-react";
import { CountUp } from "../src/components/motion/count-up";
import { TiltCard } from "../src/components/motion/tilt-card";
import { TextSwap } from "../src/components/motion/text-swap";
import { ConfettiBurst } from "../src/components/motion/confetti-burst";
import { LikeButton } from "../src/components/motion/like-button";
import { CheckButton } from "../src/components/motion/check-button";
import { LearnMore } from "../src/components/motion/learn-more";
import { IconSwap } from "../src/components/motion/icon-swap";
import { AvatarGroup } from "../src/components/motion/avatar-group";
import { CardStack } from "../src/components/motion/card-stack";
import { GooeyMenu } from "../src/components/motion/gooey-menu";
import { TextReveal, ShimmerText } from "../src/components/motion/text-reveal";
import { ToastProvider, useToast } from "../src/components/feedback/toast";
import { ErrorState } from "../src/components/feedback/error-state";
import { Field } from "../src/components/forms/field";
import { Skeleton } from "../src/components/ui/skeleton";
import { Avatar, AvatarFallback } from "../src/components/ui/avatar";
import { Button } from "../src/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../src/components/ui/dropdown-menu";
import { formatMAD } from "../src/lib/format";

const meta = {
  title: "Mouvement/Les 20 gestes",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj;

function Gestures() {
  return (
    <ToastProvider>
      <GesturesContent />
    </ToastProvider>
  );
}

function GesturesContent() {
  const [zone, setZone] = useState("Gauthier");
  const [confetti, setConfetti] = useState(false);
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [likeCount, setLikeCount] = useState(128);
  const { toast } = useToast();

  return (
    <div className="grid w-[880px] grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
        {/* 1 */}
        <GestureSlot number={1} name="3D tilt">
          <TiltCard className="w-56">
            <div className="flex h-24 items-center justify-center rounded-xl border border-border bg-card shadow-sm">
              <span className="text-sm font-medium">La carte suit la main</span>
            </div>
          </TiltCard>
        </GestureSlot>

        {/* 2 */}
        <GestureSlot number={2} name="Number pop-in">
          <span className="text-3xl font-semibold">
            <CountUp value={1_480_000} duration={1200} format={(v) => formatMAD(v)} />
          </span>
        </GestureSlot>

        {/* 3 */}
        <GestureSlot number={3} name="Text state swap">
          <span className="text-lg font-medium">
            Zone : <TextSwap value={zone} className="text-accent" />
          </span>
          <div className="mt-2 flex gap-2">
            {["Gauthier", "Californie", "Maârif"].map((option) => (
              <Button key={option} variant="secondary" size="sm" onClick={() => setZone(option)}>
                {option}
              </Button>
            ))}
          </div>
        </GestureSlot>

        {/* 4 */}
        <GestureSlot number={4} name="Confetti burst">
          <div className="relative">
            <Button
              variant="primary"
              onClick={() => {
                setConfetti(false);
                requestAnimationFrame(() => setConfetti(true));
              }}
            >
              <Sparkles aria-hidden />
              Valider le dossier
            </Button>
            <ConfettiBurst active={confetti} />
          </div>
        </GestureSlot>

        {/* 5 */}
        <GestureSlot number={5} name="Gooey plus reveal">
          <div className="flex h-40 items-end justify-center">
            <GooeyMenu
              actions={[
                { id: "share", label: "Partager", icon: <Share2 className="size-4" />, onClick: () => {} },
                { id: "save", label: "Enregistrer", icon: <Download className="size-4" />, onClick: () => {} },
              ]}
            />
          </div>
        </GestureSlot>

        {/* 6 */}
        <GestureSlot number={6} name="Icon swap">
          <span className="text-sm text-muted-foreground">
            <IconSwap icon={<Bookmark className="size-4" />} iconHover={<BookmarkPlus className="size-4" />}>
              <span className="font-medium text-foreground">Suivre la zone</span>
            </IconSwap>
          </span>
        </GestureSlot>

        {/* 7 */}
        <GestureSlot number={7} name="Success check">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setChecked(false)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full"
              aria-label="Relancer le geste"
            >
              {checked ? (
                <svg viewBox="0 0 24 24" className="size-8" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="var(--success)" strokeWidth="1.6" className="tv-success-circle" />
                  <path
                    d="M8 12.5 10.8 15.2 16 9.5"
                    stroke="var(--success)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="tv-check"
                  />
                </svg>
              ) : (
                <span className="text-sm text-muted-foreground underline underline-offset-4">Marquer comme envoyé</span>
              )}
            </button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setChecked(true)}
              disabled={checked}
            >
              Simuler l'envoi
            </Button>
          </div>
        </GestureSlot>

        {/* 8 */}
        <GestureSlot number={8} name="Avatar group hover">
          <AvatarGroup label="4 agents suivent ce dossier">
            <Avatar><AvatarFallback>YB</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>KM</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>SL</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>+2</AvatarFallback></Avatar>
          </AvatarGroup>
        </GestureSlot>

        {/* 9 */}
        <GestureSlot number={9} name="Card stack hover">
          <CardStack
            behind={[
              <div key="b1" className="flex h-24 w-44 items-center justify-center text-xs text-muted-foreground">
                Rapport 2026-T3
              </div>,
              <div key="b2" className="flex h-24 w-44 items-center justify-center text-xs text-muted-foreground">
                Rapport 2026-T2
              </div>,
            ]}
          >
            <div className="flex h-24 w-44 items-center justify-center rounded-xl border border-border bg-card text-sm font-medium shadow-sm">
              Rapport 2026-T4
            </div>
          </CardStack>
        </GestureSlot>

        {/* 10 */}
        <GestureSlot number={10} name="Error state shake">
          <div className="w-80">
            <ErrorState title="Chargement impossible" description="Le classement n'a pas répondu." onRetry={() => {}} />
          </div>
        </GestureSlot>

        {/* 11 */}
        <GestureSlot number={11} name="Input clear · dissolve">
          <DemoField />
        </GestureSlot>

        {/* 12 */}
        <GestureSlot number={12} name="Skeleton & reveal">
          <div className="flex w-64 flex-col gap-2">
            {loading ? (
              <>
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </>
            ) : (
              <div className="tv-reveal flex flex-col gap-1">
                <p className="text-sm font-semibold">Zone Gauthier — prix moyen</p>
                <p className="tv-num text-sm">14 500 MAD/m²</p>
                <p className="text-xs text-muted-foreground">Données réelles · T4 2026</p>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={() => setLoading(!loading)}>
              {loading ? "Révéler" : "Recharger"}
            </Button>
          </div>
        </GestureSlot>

        {/* 13 */}
        <GestureSlot number={13} name="Text reveal">
          <TextReveal
            as="h2"
            className="font-semibold"
            lines={["La donnée immobilière", "que le Maroc attendait."]}
          />
        </GestureSlot>

        {/* 14 */}
        <GestureSlot number={14} name="Shimmer text">
          <span className="text-lg">
            <ShimmerText>Recalcul des 236 zones…</ShimmerText>
          </span>
        </GestureSlot>

        {/* 15 */}
        <GestureSlot number={15} name="Organic shimmer">
          <div className="tv-organic flex h-24 w-56 items-center justify-center rounded-xl border border-border">
            <span className="text-sm text-muted-foreground">Une lumière qui habite, qui stroboscope pas</span>
          </div>
        </GestureSlot>

        {/* 16 */}
        <GestureSlot number={16} name="Dropdown morph">
          <DemoDropdown />
        </GestureSlot>

        {/* 17 */}
        <GestureSlot number={17} name="Toast open/close">
          <div className="flex gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => toast({ tone: "success", title: "Sélection enregistrée", description: "4 biens suivis dans Gauthier." })}
            >
              Toast succès
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast({ tone: "error", title: "Fichier trop lourd", description: "Maximum 10 Mo." })}
            >
              Toast erreur
            </Button>
          </div>
        </GestureSlot>

        {/* 18 */}
        <GestureSlot number={18} name="Like button">
          <LikeButton count={likeCount} onToggle={(liked) => setLikeCount((c) => c + (liked ? 1 : -1))} />
        </GestureSlot>

        {/* 19 */}
        <GestureSlot number={19} name="Learn more hover">
          <LearnMore href="#">Lire la méthode de calcul</LearnMore>
        </GestureSlot>

        {/* 20 */}
        <GestureSlot number={20} name="Checkbox check">
          <div className="flex flex-col gap-2">
            <CheckButton label="Compromis reçu" checked onCheckedChange={() => {}} />
            <CheckButton label="Crédit pré-accordé" onCheckedChange={() => {}} />
            <CheckButton label="Relevé bancaire manquant" error />
          </div>
        </GestureSlot>
      </div>
  );
}

function GestureSlot({ number, name, children }: { number: number; name: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="flex items-baseline gap-2 border-b border-border pb-2">
        <span className="tv-num text-xs font-semibold text-accent">{String(number).padStart(2, "0")}</span>
        <span className="text-sm font-medium">{name}</span>
      </figcaption>
      <div className="flex min-h-24 flex-wrap items-center justify-start">{children}</div>
    </figure>
  );
}

function DemoField() {
  const [value, setValue] = useState("Gauthier, Casablanca");
  return <Field label="Zone" value={value} onChange={setValue} />;
}

function DemoDropdown() {
  const [label, setLabel] = useState("T4 2026");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          {label}
          <ArrowRight className="rotate-90" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="tv-menu-morph">
        {["T4 2026", "T3 2026", "T2 2026"].map((option) => (
          <DropdownMenuItem key={option} onClick={() => setLabel(option)}>
            {option}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const VingtGestes: Story = {
  render: () => <Gestures />,
};
