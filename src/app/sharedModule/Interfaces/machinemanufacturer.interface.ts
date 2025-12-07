import { Machine } from "./machine.interface";

export interface Machinemanufacturer {
    id: number;
    name: string;

    machine?: Machine;
}
