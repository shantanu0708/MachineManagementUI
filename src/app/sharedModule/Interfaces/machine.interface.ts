import { ComponentOperation } from "./componentoperation.interface";
import { Location1 } from "./location1.interface";
import { Machinemanufacturer } from "./machinemanufacturer.interface";

export interface Machine {
    id: number;
    machineName: string;
    machineSerialNumber: string;
    machineManufacturerId: number;
    machineModel: string;
    yearOfManufacture: number;
    typeOfMachine: number;
    locationId: number;

    operations?: ComponentOperation[];
    manufacturer?: Machinemanufacturer;
    location?: Location1;
}
