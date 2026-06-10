export const initialExpenses = [
  { date: '2026-05-28', method: 'MP', amount: 22500, description: 'Alimento perra $7.500 + Desayuno Masa Madre $8.500 + Merienda bar $6.500' },
  { date: '2026-05-29', method: 'Tarjeta', amount: 27211, description: 'Desayuno $6.500 + Kiosco $3.637 + Supermercadito $13.360 + Uber $3.714' },
  { date: '2026-05-29', method: 'MP', amount: 3050, description: 'Propina $650 + Agua gym $1.400 + Kiosco $1.000' },
  { date: '2026-05-30', method: 'Tarjeta', amount: 55800, description: 'Desayuno $6.500 + Minimarket $11.500 + Cine neto $30.800 + Uber $7.000' },
  { date: '2026-05-30', method: 'MP', amount: 5800, description: 'Minimarket $4.000 + Gaseosa $1.800' },
  { date: '2026-05-31', method: 'Tarjeta', amount: 10250, description: 'Kiosco de enfrente' },
  { date: '2026-06-01', method: 'Tarjeta', amount: 16603, description: 'Café $3.100 + Kiosco $4.172 + Uber $5.159 + Limpieza $4.172' },
  { date: '2026-06-01', method: 'MP', amount: 15900, description: 'Ruffo Caffe $10.400 + Kiosco $5.500' },
  { date: '2026-06-02', method: 'Tarjeta', amount: 4921, description: 'Dietética' },
  { date: '2026-06-02', method: 'MP', amount: 42060, description: 'Cafetería Groovin $17.600 + Súper Lagos y Urquiza $24.460' },
  { date: '2026-06-03', method: 'Tarjeta', amount: 25000, description: 'Desayuno $6.500 + Kiosco de la noche $18.500' },
  { date: '2026-06-03', method: 'MP', amount: 11150, description: 'Propina $650 + Café Rolan $10.500' },
  { date: '2026-06-04', method: 'Tarjeta', amount: 15500, description: 'Uber terapia $2.500 + Kiosco de enfrente $13.000' },
  { date: '2026-06-04', method: 'MP', amount: 20500, description: 'Desayuno post-psicóloga en Groovin' },
  { date: '2026-06-05', method: 'Tarjeta', amount: 38100, description: 'Súper Lagos y Urquiza $29.900 + Chipá Tea Connection $8.200' },
  { date: '2026-06-05', method: 'MP', amount: 13700, description: 'Desayuno Masa Madre $9.500 + Farmacia y golosinas $4.200' },
  { date: '2026-06-06', method: 'Tarjeta', amount: 66500, description: 'Havanna $2.200 + Uber $2.300 + Cena Ramen completa $62.000' },
  { date: '2026-06-06', method: 'MP', amount: 17700, description: 'Havanna $10.000 + Kiosco Coca y papas $7.700' },
  { date: '2026-06-07', method: 'Tarjeta', amount: 2200, description: 'Agua para el gym' },
  { date: '2026-06-07', method: 'MP', amount: 27600, description: 'Desayuno Masa Madre $7.300 + Café Gianduia $8.000 + Kiosco noche $12.300' },
  { date: '2026-06-08', method: 'Tarjeta', amount: 16900, description: 'Café con tostado bar hermana $14.000 + Uber $2.900' },
  { date: '2026-06-08', method: 'MP', amount: 13100, description: 'Kiosco de enfrente' },
  { date: '2026-06-09', method: 'Tarjeta', amount: 13000, description: 'Uber' },
  { date: '2026-06-09', method: 'MP', amount: 27200, description: 'Desayuno bar de la hermana $7.000 + Cafetería Bonafide $7.200 + Súper $13.000' },
  { date: '2026-06-10', method: 'Tarjeta', amount: 12370, description: 'Supermercado' },
  { date: '2026-06-10', method: 'MP', amount: 33300, description: 'Desayuno Masa Madre $9.500 + Dietética algas nori $21.600 + Kiosco de enfrente $2.200' },
];

export const initialFixedStructure = {
  inversionObra: 2030000,
  herramientasLaburo: 460000,
  saludMental: 46000,
  servicios: {
    expensas: 51000,
    epe: 25834.82
  },
  porRecuperar: {
    brenda: 115000
  }
};

export const limits = {
  Tarjeta: 20000,
  MP: 15000
};
