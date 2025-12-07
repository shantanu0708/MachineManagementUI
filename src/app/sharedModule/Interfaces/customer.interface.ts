import { Component } from "./component.interface";

export interface Customer {
    id: number;
    name: string;

    component?: Component;
}