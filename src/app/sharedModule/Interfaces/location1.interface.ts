import { Machine } from "./machine.interface";

export interface Location1 {
    id: number;
    name: string;
    latitude: number;
    longitude: number;

    machine?: Machine;
}
