export interface Equipment {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon Camera',
    type: 'camera',
    status: 'available',
    pricePerDay: 500,
    year: 2565,
  },
  {
    id: 2,
    name: 'Dell Laptop',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 300,
    year: 2564,
  },
  {
    id: 3,
    name: 'Arduino Sensor',
    type: 'sensor',
    status: 'repair',
    pricePerDay: 0,
    year: 2560,
  },
  {
    id: 4,
    name: 'Projector Epson',
    type: 'projector',
    status: 'available',
    pricePerDay: 400,
    year: 2563,
  },
];