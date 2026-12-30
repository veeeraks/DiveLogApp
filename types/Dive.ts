// Fields stored for each dive in Firestore, ? indicates optional fields
export interface DiveData {
    name: string;
    location: string;
    date: string;
    duration?: string;
    maxDepth?: string;
    notes?: string;
    createdAt?: any;
}

// Combined type for a dive record, including the unique ID from Firestore
export type DiveRecord = DiveData & {
    id: string;
}

// Navigation screens & what parameters each accepts
export type DiveStackParamList = {
    MyDives: undefined;
    DiveDetail: { dive: DiveRecord };
    EditDive: { dive: DiveRecord };
}