export interface FlaggedTransaction {
  id: string;
  transactionNumber: string;
  account: string;
  dateTime: Date;
  state: 'Payment Delayed' | 'Rejected' | 'Approved';
  amount: string;
}

export interface BlacklistOptions {
  targetAccount: boolean;
  ipAddress: boolean;
  country: boolean;
}
