export const dashboardStats = [
  {
    title: "Total Revenue",
    value: "৳125,500",
    change: 12.5,
    icon: "৳",
  },
  {
    title: "Total Orders",
    value: "1,284",
    change: 8.2,
    icon: "📦",
  },
  {
    title: "Total Products",
    value: "356",
    change: 5.4,
    icon: "🌱",
  },
  {
    title: "Total Customers",
    value: "892",
    change: 10.1,
    icon: "👥",
  },
];

export type OrderStatus =
  | "Delivered"
  | "Pending"
  | "Processing"
  | "Cancelled";

export interface DashboardOrder {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: OrderStatus;
}

export const recentOrders: DashboardOrder[] = [
  {
    id: "ORD-1001",
    customer: "Rahim Ahmed",
    product: "Mango Tree",
    amount: 850,
    status: "Delivered",
  },
  {
    id: "ORD-1002",
    customer: "Karim Hasan",
    product: "Red Rose",
    amount: 450,
    status: "Pending",
  },
  {
    id: "ORD-1003",
    customer: "Nusrat Jahan",
    product: "Snake Plant",
    amount: 550,
    status: "Processing",
  },
  {
    id: "ORD-1004",
    customer: "Sadia Islam",
    product: "Lemon Tree",
    amount: 650,
    status: "Cancelled",
  },
  {
    id: "ORD-1005",
    customer: "Tanvir Rahman",
    product: "Guava Tree",
    amount: 750,
    status: "Delivered",
  },
];

export const weeklyRevenue = [
  { day: "Mon", amount: 8500 },
  { day: "Tue", amount: 12000 },
  { day: "Wed", amount: 10000 },
  { day: "Thu", amount: 16000 },
  { day: "Fri", amount: 14000 },
  { day: "Sat", amount: 20000 },
  { day: "Sun", amount: 17500 },
];