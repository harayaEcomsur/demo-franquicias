// Mock de datos que vendría de la API de Toteat
// En producción esto se reemplaza por llamadas reales a developers.toteat.com

export type StockItem = {
  id: string;
  nombre: string;
  categoria: string;
  stockActual: number;
  stockMinimo: number;
  stockMaximo: number;
  unidad: string;
  consumoDiario: number; // promedio últimos 7 días
  proveedor: string;
  ultimaActualizacion: string;
};

export type VentaPlato = {
  nombre: string;
  unidades: number;
  ingresos: number;
};

export type Pedido = {
  id: string;
  insumo: string;
  cantidad: number;
  unidad: string;
  proveedor: string;
  motivoIA: string;
  urgencia: "normal" | "urgente";
};

// Datos de stock mockeados — simulan respuesta de Toteat
export const STOCK_MOCK: StockItem[] = [
  {
    id: "1",
    nombre: "Harina 00",
    categoria: "Secos",
    stockActual: 8,
    stockMinimo: 10,
    stockMaximo: 50,
    unidad: "kg",
    consumoDiario: 3.2,
    proveedor: "Distribuidora Molinera Norte",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "2",
    nombre: "Tomate triturado",
    categoria: "Conservas",
    stockActual: 6,
    stockMinimo: 8,
    stockMaximo: 40,
    unidad: "kg",
    consumoDiario: 2.5,
    proveedor: "Mercado Central",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "3",
    nombre: "Carne molida",
    categoria: "Proteínas",
    stockActual: 12,
    stockMinimo: 8,
    stockMaximo: 30,
    unidad: "kg",
    consumoDiario: 2.8,
    proveedor: "Frigorífico Del Sur",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "4",
    nombre: "Mozzarella",
    categoria: "Lácteos",
    stockActual: 4,
    stockMinimo: 6,
    stockMaximo: 25,
    unidad: "kg",
    consumoDiario: 2.1,
    proveedor: "Lácteos Del Valle",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "5",
    nombre: "Aceite de oliva",
    categoria: "Aceites",
    stockActual: 9,
    stockMinimo: 5,
    stockMaximo: 20,
    unidad: "lt",
    consumoDiario: 0.8,
    proveedor: "Distribuidora Molinera Norte",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "6",
    nombre: "Levadura seca",
    categoria: "Secos",
    stockActual: 0.8,
    stockMinimo: 1,
    stockMaximo: 5,
    unidad: "kg",
    consumoDiario: 0.15,
    proveedor: "Distribuidora Molinera Norte",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "7",
    nombre: "Jamón serrano",
    categoria: "Proteínas",
    stockActual: 5,
    stockMinimo: 4,
    stockMaximo: 15,
    unidad: "kg",
    consumoDiario: 1.2,
    proveedor: "Frigorífico Del Sur",
    ultimaActualizacion: "hace 2 horas",
  },
  {
    id: "8",
    nombre: "Coca-Cola 350ml",
    categoria: "Bebidas",
    stockActual: 48,
    stockMinimo: 24,
    stockMaximo: 120,
    unidad: "un",
    consumoDiario: 18,
    proveedor: "Coca-Cola Chile",
    ultimaActualizacion: "hace 2 horas",
  },
];

// Ventas de hoy — simula datos de Toteat POS
export const VENTAS_HOY: VentaPlato[] = [
  { nombre: "Pizza Margherita", unidades: 18, ingresos: 126000 },
  { nombre: "Pizza Pepperoni", unidades: 14, ingresos: 112000 },
  { nombre: "Pizza 4 Quesos", unidades: 9, ingresos: 81000 },
  { nombre: "Pizza Napolitana", unidades: 7, ingresos: 56000 },
  { nombre: "Empanada de carne", unidades: 22, ingresos: 44000 },
];

// Ventas últimos 7 días
export const VENTAS_SEMANA = [
  { dia: "Lun", ventas: 185000 },
  { dia: "Mar", ventas: 210000 },
  { dia: "Mié", ventas: 198000 },
  { dia: "Jue", ventas: 225000 },
  { dia: "Vie", ventas: 312000 },
  { dia: "Sáb", ventas: 418000 },
  { dia: "Hoy", ventas: 419000 },
];

// Pedidos sugeridos por IA — en producción los genera Claude
export const PEDIDOS_SUGERIDOS: Pedido[] = [
  {
    id: "p1",
    insumo: "Harina 00",
    cantidad: 25,
    unidad: "kg",
    proveedor: "Distribuidora Molinera Norte",
    motivoIA:
      "Stock bajo el mínimo (8kg vs mínimo 10kg). Consumo diario 3.2kg — sin pedido, se agota en 2.5 días. El fin de semana se acerca: se recomienda stock extra.",
    urgencia: "urgente",
  },
  {
    id: "p2",
    insumo: "Tomate triturado",
    cantidad: 20,
    unidad: "kg",
    proveedor: "Mercado Central",
    motivoIA:
      "Stock bajo el mínimo (6kg vs mínimo 8kg). Con consumo de 2.5kg/día, quedan 2.4 días de stock. Próxima fecha de compra: martes.",
    urgencia: "urgente",
  },
  {
    id: "p3",
    insumo: "Mozzarella",
    cantidad: 12,
    unidad: "kg",
    proveedor: "Lácteos Del Valle",
    motivoIA:
      "Stock bajo el mínimo (4kg vs mínimo 6kg). Alta rotación en fin de semana — consumo puede subir 40% el viernes y sábado.",
    urgencia: "urgente",
  },
  {
    id: "p4",
    insumo: "Levadura seca",
    cantidad: 2,
    unidad: "kg",
    proveedor: "Distribuidora Molinera Norte",
    motivoIA:
      "Stock crítico (0.8kg vs mínimo 1kg). Sin levadura no hay masa. Pedido conjunto con harina para optimizar envío.",
    urgencia: "urgente",
  },
  {
    id: "p5",
    insumo: "Carne molida",
    cantidad: 15,
    unidad: "kg",
    proveedor: "Frigorífico Del Sur",
    motivoIA:
      "Stock sobre mínimo pero fin de semana proyecta +60% de consumo. Pedido preventivo para evitar quiebre de stock el sábado.",
    urgencia: "normal",
  },
];
