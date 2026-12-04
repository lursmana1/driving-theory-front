import type { ReactNode } from "react";
import { Ambulance, Bicycle, Bus, Car, Motorcycle, Police, Quad, TramPart, Truck, Van } from "./art";

/** Drawing + unscaled size, to spread into a crossroad vehicle. */
type Model = { art: ReactNode; size: readonly [number, number]; back?: ReactNode };

const car = (body: string, roof: string): Model => ({ art: <Car body={body} roof={roof} />, size: [124, 52] });

export const RED_CAR = car("#d6343a", "#b3282e");
export const BLUE_CAR = car("#2c5fd0", "#234da9");
export const GREEN_CAR = car("#3fa535", "#33892b");
export const WHITE_CAR = car("#f2f4f6", "#d9dee3");
export const YELLOW_CAR = car("#f2c41d", "#d9ad12");
export const LIGHT_BLUE_CAR = car("#6cc3ee", "#57aed9");
export const CREAM_CAR = car("#e8dfc2", "#d3c9a9");
export const BLACK_CAR = car("#2b2f36", "#3c424b");
export const GREY_CAR = car("#a4acb5", "#8d96a0");
export const AMBULANCE: Model = { art: <Ambulance />, size: [156, 62] };
export const POLICE: Model = { art: <Police />, size: [124, 52] };
export const POLICE_NO_BEACON: Model = { art: <Police beacon={false} />, size: [124, 52] };
export const BUS: Model = { art: <Bus />, size: [230, 68] };
export const VAN: Model = { art: <Van />, size: [152, 60] };
export const MOTORCYCLE: Model = { art: <Motorcycle />, size: [86, 38] };
export const MOPED: Model = { art: <Motorcycle body="#2c8fd0" />, size: [86, 38] };
export const SIDECAR: Model = { art: <Motorcycle sidecar />, size: [86, 60] };
export const BICYCLE: Model = { art: <Bicycle />, size: [72, 32] };
export const QUAD: Model = { art: <Quad />, size: [78, 48] };
/** Two halves, so it bends on the rails; the size is of one half. */
export const TRAM: Model = { art: <TramPart />, back: <TramPart back />, size: [132, 64] };
export const truck = (props: Parameters<typeof Truck>[0]): Model => ({
  art: <Truck {...props} />,
  size: [216, 68],
});
