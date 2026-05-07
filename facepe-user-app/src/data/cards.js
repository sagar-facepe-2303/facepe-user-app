/**
 * Dummy Card Data
 * Sample data for bank cards displayed in the carousel
 * Each card represents a different bank with unique styling
 */

export const cardsData = [
  {
    id: '1',
    bankName: 'Chase Bank',
    bankLogo: 'CB',
    cardNumber: '•••• •••• •••• 4589',
    balance: '$12,450.00',
    validDate: '12/28',
    status: 'Active',
    gradientStart: '#6B4C9A',
    gradientEnd: '#8B6FB8',
    cardType: 'Visa',
  },
  {
    id: '2',
    bankName: 'Bank of America',
    bankLogo: 'BA',
    cardNumber: '•••• •••• •••• 7823',
    balance: '$8,320.50',
    validDate: '08/26',
    status: 'Active',
    gradientStart: '#2D3436',
    gradientEnd: '#4A69BD',
    cardType: 'Mastercard',
  },
  {
    id: '3',
    bankName: 'Wells Fargo',
    bankLogo: 'WF',
    cardNumber: '•••• •••• •••• 3156',
    balance: '$24,180.75',
    validDate: '03/27',
    status: 'Active',
    gradientStart: '#00B894',
    gradientEnd: '#00CEC9',
    cardType: 'Visa',
  },
];

export const featureCardsData = [
  {
    id: '1',
    title: 'Identity management',
    description: 'Manage your digital identity and security settings',
    icon: 'shield-checkmark',
    color: '#6B4C9A',
  },
  {
    id: '2',
    title: 'Glance to Pay',
    description: 'Quick payment with face recognition',
    icon: 'eye',
    color: '#4A69BD',
  },
];

export const actionButtonsData = [
  {
    id: '1',
    title: 'Review Auto Pay',
    icon: 'calendar-outline',
    variant: 'outline',
  },
  {
    id: '2',
    title: 'Add new card',
    icon: 'add-circle-outline',
    variant: 'filled',
  },
];

export const tabData = [
  {
    id: '1',
    name: 'Home',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    id: '2',
    name: 'Cards',
    icon: 'card-outline',
    activeIcon: 'card',
  },
  {
    id: '3',
    name: 'Transactions',
    icon: 'list-outline',
    activeIcon: 'list',
  },
];

export default {
  cardsData,
  featureCardsData,
  actionButtonsData,
  tabData,
};
