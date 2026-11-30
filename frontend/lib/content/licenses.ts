// Presentation metadata per licence code (icon + group). Category DATA comes from the API.
export type VehicleKind = "moped" | "motorcycle" | "car" | "trailer" | "truck" | "bus";
export type LicenseGroup = "moto" | "car" | "pro";

const meta: Record<string, { vehicle: VehicleKind; group: LicenseGroup }> = {
  AM: { vehicle: "moped", group: "moto" },
  A1: { vehicle: "motorcycle", group: "moto" },
  A2: { vehicle: "motorcycle", group: "moto" },
  A: { vehicle: "motorcycle", group: "moto" },
  B: { vehicle: "car", group: "car" },
  BE: { vehicle: "trailer", group: "car" },
  C: { vehicle: "truck", group: "pro" },
  CE: { vehicle: "truck", group: "pro" },
  D: { vehicle: "bus", group: "pro" },
};

export const licenseGroups: LicenseGroup[] = ["moto", "car", "pro"];

export function vehicleFor(code: string): VehicleKind {
  return meta[code]?.vehicle ?? "car";
}

export function groupFor(code: string): LicenseGroup {
  return meta[code]?.group ?? "car";
}
