export interface Equipment {
  id: number;
  name: string;
  assetCode: string;
  category: string;
  pricePerDay: number;
  stock: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'กล้อง Canon',
    assetCode: 'CAM001',
    category: 'camera',
    pricePerDay: 250,
    stock: 3,
  },
  {
    id: 2,
    name: 'กล้อง Sony',
    assetCode: 'CAM002',
    category: 'camera',
    pricePerDay: 300,
    stock: 2,
  },
  {
    id: 3,
    name: 'โน้ตบุ๊ก Dell',
    assetCode: 'LAP001',
    category: 'laptop',
    pricePerDay: 400,
    stock: 5,
  },
  {
    id: 4,
    name: 'โน้ตบุ๊ก Lenovo',
    assetCode: 'LAP002',
    category: 'laptop',
    pricePerDay: 350,
    stock: 0,
  },
  {
    id: 5,
    name: 'เซนเซอร์อุณหภูมิ',
    assetCode: 'SEN001',
    category: 'sensor',
    pricePerDay: 50,
    stock: 10,
  },
  {
    id: 6,
    name: 'เซนเซอร์ความชื้น',
    assetCode: 'SEN002',
    category: 'sensor',
    pricePerDay: 60,
    stock: 4,
  },
  {
    id: 7,
    name: 'โปรเจคเตอร์ Epson',
    assetCode: 'PRO001',
    category: 'projector',
    pricePerDay: 200,
    stock: 2,
  },
  {
    id: 8,
    name: 'โปรเจคเตอร์ BenQ',
    assetCode: 'PRO002',
    category: 'projector',
    pricePerDay: 220,
    stock: 1,
  },
  {
    id: 9,
    name: 'กล้อง Nikon',
    assetCode: 'CAM003',
    category: 'camera',
    pricePerDay: 280,
    stock: 0,
  },
  {
    id: 10,
    name: 'โน้ตบุ๊ก HP',
    assetCode: 'LAP003',
    category: 'laptop',
    pricePerDay: 380,
    stock: 6,
  },
];