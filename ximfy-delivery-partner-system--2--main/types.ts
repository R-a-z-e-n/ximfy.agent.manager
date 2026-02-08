
export enum PartnerStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
  ONBOARDING = 'ONBOARDING'
}

export enum DeliveryStatus {
  ASSIGNED = 'ASSIGNED',
  PICKED = 'PICKED',
  TRANSIT = 'TRANSIT',
  DELIVERED = 'DELIVERED',
  UNSUCCESSFUL = 'UNSUCCESSFUL'
}

export interface DeliveryPartner {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  aadharNumber: string;
  address: {
    line1: string;
    village: string;
    taluka: string;
    district: string;
    state: string;
    pincode: string;
  };
  vehicle: {
    type: string;
    make: string;
    registrationNumber: string;
    insurancePolicy: string;
  };
  bank: {
    accountHolder: string;
    accountNumber: string;
    ifsc: string;
    bankName: string;
  };
  status: PartnerStatus;
  joinedAt: string;
}

export interface Delivery {
  id: string;
  customerName: string;
  address: string;
  status: DeliveryStatus;
  assignedAt: string;
  earnings: number;
}

export interface EarningStats {
  daily: number;
  weekly: number;
  monthly: number;
  history: { date: string; amount: number }[];
}
