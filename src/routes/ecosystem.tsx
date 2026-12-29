import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/sites/Section";
import { Sparkles, Layers, Vault, Palette, Crown, Baby, Orbit, Coins, ShoppingBag, Shirt, Lightbulb, Gamepad2 } from "lucide-react";

export const Route = createFileRoute("/ecosystem")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://thehouseofjoshi.com/ecosystem" }], meta: [{ title: "Ecosystem — House of Joshi" }, { name: "description", content: "Every pillar of the House of Joshi sovereign Web3 ecosystem." }] }),
  component: Ecosystem,
});

const ITEMS = [
  { icon: Sparkles, name: "NFT Launchpad", status: "Live", to: "https://www.nftlaunchpad.thehouseofjoshi.com/", external: true, desc: "The official portal for new Joshi NFT collections, drops and creator launches." },
  { icon: Layers, name: "Swap", status: "Live", to: "/swap", desc: "Secure multichain token swapping across the official Joshi ecosystem." },
  { icon: ShoppingBag, name: "Aura", status: "Live", to: "https://aura.thehouseofjoshi.com/", external: true, desc: "Trade and discover exclusive NFT collections across the Joshi ecosystem." },
  { icon: Orbit, name: "Kingdom Within", status: "Live", to: "https://kingdomwithin.thehouseofjoshi.com/", external: true, desc: "The Malkuta Protocol translates sacred text into verifiable frequency, color, and deterministic geometric form." },
  { icon: Vault, name: "Legacy Vault", status: "Live", to: "https://www.legacyvault.thehouseofjoshi.com/", external: true, desc: "A cinematic vault built for trust, permanence and future generations." },
  { icon: Palette, name: "Dreamweaver", status: "Live", to: "https://dreamweaver.thehouseofjoshi.com/", external: true, desc: "Mint the dreams as NFTs in an immersive creative atmosphere." },
  { icon: Crown, name: "Treasury / DAO", status: "Coming soon", to: "/treasury", desc: "Sovereign governance, treasury operations and on-chain proposals." },
  { icon: Baby, name: "Kids", status: "Coming soon", to: "/kids", desc: "A safe educational realm where the next generation learns Web3." },
  { icon: Shirt, name: "Merch Store", status: "Coming soon", to: "/merch", desc: "Cinematic luxury fashion for citizens of the sovereign kingdom." },
  { icon: Lightbulb, name: "Crucible — The Idea Incubator", status: "Beta", to: "https://crucible.thehouseofjoshi.com/", external: true, desc: "Ideas grow in the open." },
  { icon: Gamepad2, name: "Arcade", status: "Live", to: "https://arcade.thehouseofjoshi.com/", external: true, desc: "Play games from across the House of Joshi." },
  { icon: Gamepad2, name: "Kaboom", status: "Live", to: "https://kaboom.thehouseofjoshi.com/", external: true, desc: "Explore the $KABOOM token and Agent X-84 NFT collection." },
  { icon: Coins, name: "Staking", status: "Coming soon", to: "/staking", desc: "See what is live on Kingdom Within and what is planned for the House." },
];

function Ecosystem() {
  return (
    <>
      <PageHero eyebrow="THE ECOSYSTEM" title={<>One <span className="gold-text">sovereign empire</span>, many realms</>}
        subtitle="Every product in the House of Joshi ecosystem connects through a single sovereign identity." />
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map(e => (
            e.external ? (
              <a key={e.name} href={e.to} target="_blank" rel="noopener noreferrer" className="group glass rounded-2xl p-8 hover:-translate-y-1.5 hover:gold-glow-strong transition-all duration-500">
                <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                  <e.icon size={22} className="text-primary" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl">{e.name}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-xs ${e.status === "Live" ? "border-emerald-400/40 text-emerald-300" : e.status === "Beta" ? "border-primary/40 text-primary" : "border-white/20 text-muted-foreground"}`}>
                      {e.status}
                    </span>
                  </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
              </a>
            ) : (
              <Link key={e.name} to={e.to} className="group glass rounded-2xl p-8 hover:-translate-y-1.5 hover:gold-glow-strong transition-all duration-500">
                <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5">
                  <e.icon size={22} className="text-primary" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl">{e.name}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-xs ${e.status === "Live" ? "border-emerald-400/40 text-emerald-300" : e.status === "Beta" ? "border-primary/40 text-primary" : "border-white/20 text-muted-foreground"}`}>
                      {e.status}
                    </span>
                  </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
              </Link>
            )
          ))}
        </div>
      </Section>
    </>
  );
}
