import { Component } from './component.interface';
import { Machine } from './machine.interface';

export interface ComponentOperation {
    id: number;
    componentId: number;
    machineId: number;

    operationCode: string;
    operationName: string;
    operationDescription: string;

    operationType: number;    

    component?: Component;
    machine?: Machine; 
}
