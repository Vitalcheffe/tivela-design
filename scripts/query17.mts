// Requêtes de vérification scan n°17 (G0) — chiffres cités vitrine.
import { PrismaClient } from "@prisma/client";
import path from "node:path";

const url = `file:${path.join(process.cwd(), "prisma", "dev.db")}`;
const prisma = new PrismaClient({ datasources: { db: { url } } });

const q = async (label, fn) => console.log(label, await fn());

await q("suivis", () => prisma.property.count());
await q("actifs", () => prisma.property.count({ where: { status: "active" } }));
await q("observations", () => prisma.observation.count());
await q("opportunites_actives", () =>
  prisma.opportunity.count({ where: { status: "active" } }));
await q("zones", () => prisma.microzone.count());
await q("zones_mediane", () => prisma.microzone.count({ where: { medianPrice: { gt: 0 } } }));
await q("derniere_obs", async () => {
  const r = await prisma.observation.aggregate({ _max: { seenAt: true } });
  return r._max.seenAt;
});
// Catégories (répartition des suivis)
const cats = await prisma.property.groupBy({ by: ["category"], _count: true });
console.log("categories", cats.map((c) => `${c.category}:${c._count}`).join(" · "));
// La baisse réelle du scan 17 (dernières 2 h)
const drops = await prisma.marketEvent.findMany({
  where: { type: "price_drop" },
  orderBy: { createdAt: "desc" },
  take: 3,
});
for (const d of drops) {
  const prop = await prisma.property.findUnique({
    where: { id: d.propertyId },
    select: { city: true, title: true, price: true },
  });
  const pct = d.oldPrice ? ((Number(d.newPrice) - Number(d.oldPrice)) * 100 / Number(d.oldPrice)).toFixed(1) : "?";
  console.log("baisse", d.propertyId, prop?.city, `${d.oldPrice}->${d.newPrice}`, `${pct}%`, d.createdAt);
}
// Zones G0 recalculées : Casablanca top quartiers par annonces
const casa = await prisma.property.count({ where: { city: "Casablanca", status: "active" } });
const rabat = await prisma.property.count({ where: { city: "Rabat", status: "active" } });
console.log("casa_actives", casa, "rabat_actives", rabat);
// Sidi Maarouf : annonces actives
const sidi = await prisma.property.findMany({
  where: { status: "active", microzone: { name: { contains: "Sidi Maarouf" } } },
  select: { id: true },
});
console.log("sidi_maarouf_actives", sidi.length);
// Racine : fenêtre de prix observée (min/max actifs)
const racine = await prisma.property.findMany({
  where: { status: "active", microzone: { name: { contains: "Racine" } } },
  select: { price: true },
});
if (racine.length) {
  const prices = racine.map((r) => Number(r.price)).filter((p) => p > 0);
  console.log("racine_n", prices.length, "min", Math.min(...prices), "max", Math.max(...prices));
}
await prisma.$disconnect();
