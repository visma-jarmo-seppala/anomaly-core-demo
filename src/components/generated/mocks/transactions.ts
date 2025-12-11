import { FlaggedTransaction } from '../types/transaction';

export const MOCK_FLAGGED_TRANSACTIONS: FlaggedTransaction[] = [
  {
    id: '1',
    transactionNumber: '4751',
    account: 'Amazon.de',
    dateTime: new Date('2025-12-08T14:23:00'),
    state: 'Payment Delayed',
    amount: '€247.50'
  },
  {
    id: '2',
    transactionNumber: '4750',
    account: 'Global Tech Solutions Ltd',
    dateTime: new Date('2025-12-08T11:45:00'),
    state: 'Rejected',
    amount: '€1,245.00'
  },
  {
    id: '3',
    transactionNumber: '4749',
    account: 'Nordic Consulting AB',
    dateTime: new Date('2025-12-08T09:15:00'),
    state: 'Approved',
    amount: '€532.80'
  },
  {
    id: '4',
    transactionNumber: '4748',
    account: 'International Shipping Co.',
    dateTime: new Date('2025-12-07T16:30:00'),
    state: 'Rejected',
    amount: '€89.99'
  },
  {
    id: '5',
    transactionNumber: '4746',
    account: 'Baltic Trading Partners',
    dateTime: new Date('2025-12-07T14:20:00'),
    state: 'Approved',
    amount: '€3,456.20'
  },
  {
    id: '6',
    transactionNumber: '455100000001066',
    account: 'Offshore Ventures Inc.',
    dateTime: new Date('2025-12-05T10:05:00'),
    state: 'Rejected',
    amount: '€175.00'
  },
  {
    id: '7',
    transactionNumber: '4712',
    account: 'European Suppliers GmbH',
    dateTime: new Date('2025-11-28T15:40:00'),
    state: 'Approved',
    amount: '€998.50'
  }
];
