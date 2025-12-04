import { Customer } from './customer.interface';
import { ComponentOperation } from './componentoperation.interface';

export interface Component {
    id: number;
    customerId: number;
    componentName: string;
    partNo: string;
    ecn: string;

    customer?: Customer;
    operations?: ComponentOperation[];
}
