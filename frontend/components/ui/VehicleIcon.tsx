// Maps a licence category's vehicle kind to an icon.
import { Bus, Car, Caravan, Motorbike, Scooter, Truck, type LucideProps } from "lucide-react";
import type { VehicleKind } from "@/lib/content/licenses";

const icons = { moped: Scooter, motorcycle: Motorbike, car: Car, trailer: Caravan, truck: Truck, bus: Bus } as const;

export function VehicleIcon({ kind, ...props }: { kind: VehicleKind } & LucideProps) {
  const Icon = icons[kind];
  return <Icon aria-hidden {...props} />;
}
