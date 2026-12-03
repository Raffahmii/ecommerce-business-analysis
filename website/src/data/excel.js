export const excelPivots = [
  {
    id: 'kpi-summary',
    title: 'KPI Summary',
    description: 'Ringkasan eksekutif: revenue, order, AOV, rata-rata diskon.',
    data: {
      columns: ['Metrik', 'Nilai'],
      rows: [
        ['Total Revenue', '$24,833,495.51'],
        ['Total Orders', '100,000'],
        ['Average Order Value', '$248.33'],
        ['Average Discount', '10.02%'],
      ],
    },
  },
  {
    id: 'monthly-trend',
    title: 'Monthly Trend',
    description: 'Revenue dan order per bulan (13 baris).',
    data: {
      columns: ['Bulan', 'Orders', 'Revenue'],
      rows: [
        ['2023-04', '264', '$60,840.79'],
        ['2023-05', '8,388', '$2,099,576.10'],
        ['2024-04', '7,657', '$1,878,349.53'],
      ],
    },
  },
  {
    id: 'category-perf',
    title: 'Category Performance',
    description: 'Revenue, unit, dan rata-rata per kategori.',
    data: {
      columns: ['Kategori', 'Orders', 'Revenue', 'Units'],
      rows: [
        ['Books', '25,031', '$6,257,837.04', '126,047'],
        ['Clothing', '25,056', '$6,205,502.35', '125,044'],
        ['Electronics', '24,990', '$6,196,734.76', '125,347'],
        ['Home Decor', '24,923', '$6,173,421.36', '124,491'],
      ],
    },
  },
  {
    id: 'payment-method',
    title: 'Payment Method',
    description: 'Orders dan revenue per metode bayar.',
    data: {
      columns: ['Metode', 'Orders', 'Revenue'],
      rows: [
        ['Cash', '25,008', '$6,207,205.95'],
        ['Credit Card', '25,034', '$6,203,537.87'],
        ['Debit Card', '24,891', '$6,202,998.85'],
        ['PayPal', '25,067', '$6,219,752.84'],
      ],
    },
  },
  {
    id: 'day-of-week',
    title: 'Day of Week',
    description: 'Revenue per hari — semua merata.',
    data: {
      columns: ['Hari', 'Orders', 'Revenue'],
      rows: [
        ['Monday', '14,259', '$3,493,463.02'],
        ['Tuesday', '14,212', '$3,529,847.98'],
        ['Wednesday', '14,288', '$3,540,644.81'],
        ['Thursday', '14,344', '$3,604,946.27'],
        ['Friday', '14,252', '$3,547,941.97'],
        ['Saturday', '14,354', '$3,581,301.90'],
        ['Sunday', '14,291', '$3,535,349.55'],
      ],
    },
  },
  {
    id: 'hour-of-day',
    title: 'Hour of Day',
    description: 'Revenue per jam (24 baris). Merata juga.',
    data: {
      columns: ['Jam', 'Orders', 'Revenue'],
      rows: [
        ['00:00', '4,118', '$1,043,570.70'],
        ['01:00', '4,247', '$1,067,015.12'],
        ['12:00', '4,078', '$1,003,044.08'],
        ['23:00', '4,128', '$1,023,419.10'],
      ],
    },
  },
  {
    id: 'discount-impact',
    title: 'Discount Impact',
    description: 'Revenue per rentang diskon.',
    data: {
      columns: ['Rentang', 'Orders', 'Revenue', 'Avg Amount'],
      rows: [
        ['0-5%', '24,994', '$6,716,113.72', '$268.71'],
        ['5-10%', '24,868', '$6,363,390.77', '$255.89'],
        ['10-15%', '25,022', '$6,072,474.27', '$242.69'],
        ['15-20%', '25,116', '$5,681,516.74', '$226.21'],
      ],
    },
  },
  {
    id: 'top-location',
    title: 'Top Location',
    description: 'Top 10 state — parsing alamat.',
    data: {
      columns: ['State', 'Orders', 'Revenue'],
      rows: [
        ['AA', '3,594', '$913,936.81'],
        ['AE', '3,681', '$898,834.79'],
        ['AP', '3,531', '$880,946.91'],
        ['MH', '1,579', '$403,258.89'],
        ['ME', '1,584', '$400,060.79'],
      ],
    },
  },
];