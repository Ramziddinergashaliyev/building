// export const USERS = [
//   { id: 1, username: 'direktor', password: '123456', role: 'admin', name: 'Alisher Karimov', avatar: 'AK' },
//   { id: 2, username: 'bugalter', password: '123456', role: 'accountant', name: 'Malika Yusupova', avatar: 'MY' },
//   { id: 3, username: 'meneger', password: '123456', role: 'manager', name: 'Jasur Toshmatov', avatar: 'JT' },
// ];

// export const PROPERTIES = [
//   { id: 1, name: 'Yunusobod 12-kv', type: 'Kvartira', rooms: 3, area: 85, floor: 5, totalFloors: 9, price: 75000, status: 'bosh', address: 'Yunusobod tumani, 12-mavze', image: '🏢' },
//   { id: 2, name: 'Chilonzor Lux', type: 'Kvartira', rooms: 2, area: 65, floor: 3, totalFloors: 12, price: 55000, status: 'band', address: 'Chilonzor tumani, 9-mavze', image: '🏠' },
//   { id: 3, name: 'Mirzo Ulugbek Villa', type: 'Uy', rooms: 5, area: 200, floor: 1, totalFloors: 2, price: 180000, status: 'sotilgan', address: 'Mirzo Ulugbek tumani', image: '🏡' },
//   { id: 4, name: 'Sergeli 3-xona', type: 'Kvartira', rooms: 3, area: 78, floor: 7, totalFloors: 16, price: 62000, status: 'bosh', address: 'Sergeli tumani, 6-mavze', image: '🏢' },
//   { id: 5, name: 'Shahar markazi Ofis', type: 'Ofis', rooms: 6, area: 150, floor: 2, totalFloors: 5, price: 120000, status: 'band', address: 'Shahar markazi, Amir Temur ko\'chasi', image: '🏦' },
//   { id: 6, name: 'Bektemir Omborxona', type: 'Omborxona', rooms: 0, area: 500, floor: 1, totalFloors: 1, price: 95000, status: 'bosh', address: 'Bektemir tumani, sanoat zonasi', image: '🏭' },
//   { id: 7, name: 'Uchtepa 1-xona', type: 'Kvartira', rooms: 1, area: 42, floor: 8, totalFloors: 16, price: 35000, status: 'band', address: 'Uchtepa tumani, 15-mavze', image: '🏢' },
//   { id: 8, name: 'Yakkasaroy Penthouse', type: 'Penthouse', rooms: 4, area: 180, floor: 12, totalFloors: 12, price: 250000, status: 'bosh', address: 'Yakkasaroy tumani, Navoiy ko\'chasi', image: '🏰' },
// ];

// export const CLIENTS = [
//   { id: 1, name: 'Bobur Azimov', phone: '+998901234567', email: 'bobur@gmail.com', passport: 'AA1234567', address: 'Toshkent sh., Yunusobod', budget: 80000, type: 'xaridor', status: 'faol', createdAt: '2024-01-15' },
//   { id: 2, name: 'Nilufar Rashidova', phone: '+998911234567', email: 'nilufar@mail.ru', passport: 'AB2345678', address: 'Toshkent sh., Chilonzor', budget: 60000, type: 'xaridor', status: 'faol', createdAt: '2024-02-20' },
//   { id: 3, name: 'Timur Xasanov', phone: '+998901111222', email: 'timur@yandex.ru', passport: 'AC3456789', address: 'Samarqand sh.', budget: 200000, type: 'investor', status: 'faol', createdAt: '2024-01-05' },
//   { id: 4, name: 'Gulnora Mirzayeva', phone: '+998935678901', email: 'gulnora@gmail.com', passport: 'AD4567890', address: 'Toshkent sh., Mirzo Ulugbek', budget: 55000, type: 'xaridor', status: 'nofaol', createdAt: '2024-03-10' },
//   { id: 5, name: 'Sardor Tursunov', phone: '+998909876543', email: 'sardor@mail.ru', passport: 'AE5678901', address: 'Andijon sh.', budget: 120000, type: 'investor', status: 'faol', createdAt: '2024-02-01' },
//   { id: 6, name: 'Dildora Yusupova', phone: '+998917654321', email: 'dildora@gmail.com', passport: 'AF6789012', address: 'Toshkent sh., Sergeli', budget: 40000, type: 'xaridor', status: 'faol', createdAt: '2024-03-25' },
// ];

// export const CONTRACTS = [
//   { id: 1, number: 'SH-2024-001', clientId: 1, propertyId: 2, type: 'Sotish', amount: 55000, paidAmount: 27500, date: '2024-02-25', endDate: '2024-08-25', status: 'aktiv', managerId: 3 },
//   { id: 2, number: 'SH-2024-002', clientId: 3, propertyId: 3, type: 'Sotish', amount: 180000, paidAmount: 180000, date: '2024-01-20', endDate: '2024-07-20', status: 'yakunlangan', managerId: 3 },
//   { id: 3, number: 'IJ-2024-003', clientId: 5, propertyId: 5, type: 'Ijara', amount: 2400, paidAmount: 1200, date: '2024-03-01', endDate: '2025-03-01', status: 'aktiv', managerId: 3 },
//   { id: 4, number: 'SH-2024-004', clientId: 2, propertyId: 7, type: 'Sotish', amount: 35000, paidAmount: 10000, date: '2024-03-15', endDate: '2024-09-15', status: 'aktiv', managerId: 3 },
//   { id: 5, number: 'IJ-2024-005', clientId: 6, propertyId: 4, type: 'Ijara', amount: 1800, paidAmount: 600, date: '2024-04-01', endDate: '2025-04-01', status: 'aktiv', managerId: 3 },
// ];

// export const PAYMENTS = [
//   { id: 1, contractId: 1, clientId: 1, amount: 15000, date: '2024-02-25', type: 'Boshlangich', method: 'Bank o\'tkazma', status: 'qabul_qilindi', note: 'Birinchi to\'lov' },
//   { id: 2, contractId: 1, clientId: 1, amount: 12500, date: '2024-04-25', type: 'Oylik', method: 'Naqd', status: 'qabul_qilindi', note: 'Ikkinchi to\'lov' },
//   { id: 3, contractId: 2, clientId: 3, amount: 90000, date: '2024-01-20', type: 'Boshlangich', method: 'Bank o\'tkazma', status: 'qabul_qilindi', note: 'Yarim to\'lov' },
//   { id: 4, contractId: 2, clientId: 3, amount: 90000, date: '2024-03-20', type: 'Qolgan', method: 'Bank o\'tkazma', status: 'qabul_qilindi', note: 'To\'liq to\'lov' },
//   { id: 5, contractId: 3, clientId: 5, amount: 600, date: '2024-03-01', type: 'Oylik', method: 'Karta', status: 'qabul_qilindi', note: 'Mart oyi' },
//   { id: 6, contractId: 3, clientId: 5, amount: 600, date: '2024-04-01', type: 'Oylik', method: 'Karta', status: 'kutilmoqda', note: 'Aprel oyi' },
//   { id: 7, contractId: 4, clientId: 2, amount: 10000, date: '2024-03-15', type: 'Boshlangich', method: 'Naqd', status: 'qabul_qilindi', note: 'Boshlangich to\'lov' },
//   { id: 8, contractId: 5, clientId: 6, amount: 600, date: '2024-04-01', type: 'Oylik', method: 'Naqd', status: 'kutilmoqda', note: 'Aprel oyi' },
// ];

// export const NOTIFICATIONS = [
//   { id: 1, title: 'Yangi shartnoma', message: 'SH-2024-004 shartnoma imzolandi', type: 'success', time: '10 daqiqa oldin', read: false },
//   { id: 2, title: 'To\'lov kutilmoqda', message: 'Nilufar Rashidovadan to\'lov kutilmoqda', type: 'warning', time: '1 soat oldin', read: false },
//   { id: 3, title: 'Uy sotildi', message: 'Mirzo Ulugbek Villa muvaffaqiyatli sotildi', type: 'success', time: '2 soat oldin', read: true },
//   { id: 4, title: 'Yangi mijoz', message: 'Sardor Tursunov ro\'yxatdan o\'tdi', type: 'info', time: 'Kecha', read: true },
// ];


export const USERS = [
  { id: 1, username: 'direktor', password: '123456', role: 'admin', name: 'Alisher Karimov', avatar: 'AK' },
  { id: 2, username: 'bugalter', password: '123456', role: 'accountant', name: 'Malika Yusupova', avatar: 'MY' },
  { id: 3, username: 'meneger', password: '123456', role: 'manager', name: 'Jasur Toshmatov', avatar: 'JT' },
];

export const PROPERTIES = [
  { id: 1, name: 'Юнусабад 12-кв', type: 'Квартира', rooms: 3, area: 85, floor: 5, totalFloors: 9, price: 75000, status: 'bosh', address: 'Юнусабадский район, 12-массив', image: '🏢' },
  { id: 2, name: 'Чиланзар Люкс', type: 'Квартира', rooms: 2, area: 65, floor: 3, totalFloors: 12, price: 55000, status: 'band', address: 'Чиланзарский район, 9-массив', image: '🏠' },
  { id: 3, name: 'Мирзо Улугбек Вилла', type: 'Дом', rooms: 5, area: 200, floor: 1, totalFloors: 2, price: 180000, status: 'sotilgan', address: 'Мирзо Улугбекский район', image: '🏡' },
  { id: 4, name: 'Сергели 3-комнатная', type: 'Квартира', rooms: 3, area: 78, floor: 7, totalFloors: 16, price: 62000, status: 'bosh', address: 'Сергелийский район, 6-массив', image: '🏢' },
  { id: 5, name: 'Центр города Офис', type: 'Офис', rooms: 6, area: 150, floor: 2, totalFloors: 5, price: 120000, status: 'band', address: 'Центр города, улица Амира Темура', image: '🏦' },
  { id: 6, name: 'Бектемир Склад', type: 'Склад', rooms: 0, area: 500, floor: 1, totalFloors: 1, price: 95000, status: 'bosh', address: 'Бектемирский район, промышленная зона', image: '🏭' },
  { id: 7, name: 'Учтепа 1-комнатная', type: 'Квартира', rooms: 1, area: 42, floor: 8, totalFloors: 16, price: 35000, status: 'band', address: 'Учтепинский район, 15-массив', image: '🏢' },
  { id: 8, name: 'Яккасарой Пентхаус', type: 'Пентхаус', rooms: 4, area: 180, floor: 12, totalFloors: 12, price: 250000, status: 'bosh', address: 'Яккасарайский район, улица Навои', image: '🏰' },
];

export const CLIENTS = [
  { id: 1, name: 'Бобур Азимов', phone: '+998901234567', email: 'bobur@gmail.com', passport: 'AA1234567', address: 'г. Ташкент, Юнусабад', budget: 80000, type: 'покупатель', status: 'активный', createdAt: '2024-01-15' },
  { id: 2, name: 'Нилуфар Рашидова', phone: '+998911234567', email: 'nilufar@mail.ru', passport: 'AB2345678', address: 'г. Ташкент, Чиланзар', budget: 60000, type: 'покупатель', status: 'активный', createdAt: '2024-02-20' },
  { id: 3, name: 'Тимур Хасанов', phone: '+998901111222', email: 'timur@yandex.ru', passport: 'AC3456789', address: 'г. Самарканд', budget: 200000, type: 'инвестор', status: 'активный', createdAt: '2024-01-05' },
  { id: 4, name: 'Гулнора Мирзаева', phone: '+998935678901', email: 'gulnora@gmail.com', passport: 'AD4567890', address: 'г. Ташкент, Мирзо Улугбек', budget: 55000, type: 'покупатель', status: 'неактивный', createdAt: '2024-03-10' },
  { id: 5, name: 'Сардор Турсунов', phone: '+998909876543', email: 'sardor@mail.ru', passport: 'AE5678901', address: 'г. Андижан', budget: 120000, type: 'инвестор', status: 'активный', createdAt: '2024-02-01' },
  { id: 6, name: 'Дилдора Юсупова', phone: '+998917654321', email: 'dildora@gmail.com', passport: 'AF6789012', address: 'г. Ташкент, Сергели', budget: 40000, type: 'покупатель', status: 'активный', createdAt: '2024-03-25' },
];

export const CONTRACTS = [
  { id: 1, number: 'SH-2024-001', clientId: 1, propertyId: 2, type: 'Продажа', amount: 55000, paidAmount: 27500, date: '2024-02-25', endDate: '2024-08-25', status: 'aktiv', managerId: 3 },
  { id: 2, number: 'SH-2024-002', clientId: 3, propertyId: 3, type: 'Продажа', amount: 180000, paidAmount: 180000, date: '2024-01-20', endDate: '2024-07-20', status: 'yakunlangan', managerId: 3 },
  { id: 3, number: 'IJ-2024-003', clientId: 5, propertyId: 5, type: 'Аренда', amount: 2400, paidAmount: 1200, date: '2024-03-01', endDate: '2025-03-01', status: 'aktiv', managerId: 3 },
  { id: 4, number: 'SH-2024-004', clientId: 2, propertyId: 7, type: 'Продажа', amount: 35000, paidAmount: 10000, date: '2024-03-15', endDate: '2024-09-15', status: 'aktiv', managerId: 3 },
  { id: 5, number: 'IJ-2024-005', clientId: 6, propertyId: 4, type: 'Аренда', amount: 1800, paidAmount: 600, date: '2024-04-01', endDate: '2025-04-01', status: 'aktiv', managerId: 3 },
];

export const PAYMENTS = [
  { id: 1, contractId: 1, clientId: 1, amount: 15000, date: '2024-02-25', type: 'Первоначальный', method: 'Банковский перевод', status: 'qabul_qilindi', note: 'Первый платёж' },
  { id: 2, contractId: 1, clientId: 1, amount: 12500, date: '2024-04-25', type: 'Ежемесячный', method: 'Наличные', status: 'qabul_qilindi', note: 'Второй платёж' },
  { id: 3, contractId: 2, clientId: 3, amount: 90000, date: '2024-01-20', type: 'Первоначальный', method: 'Банковский перевод', status: 'qabul_qilindi', note: 'Частичная оплата' },
  { id: 4, contractId: 2, clientId: 3, amount: 90000, date: '2024-03-20', type: 'Остаток', method: 'Банковский перевод', status: 'qabul_qilindi', note: 'Полная оплата' },
  { id: 5, contractId: 3, clientId: 5, amount: 600, date: '2024-03-01', type: 'Ежемесячный', method: 'Карта', status: 'qabul_qilindi', note: 'Март' },
  { id: 6, contractId: 3, clientId: 5, amount: 600, date: '2024-04-01', type: 'Ежемесячный', method: 'Карта', status: 'kutilmoqda', note: 'Апрель' },
  { id: 7, contractId: 4, clientId: 2, amount: 10000, date: '2024-03-15', type: 'Первоначальный', method: 'Наличные', status: 'qabul_qilindi', note: 'Первоначальный платёж' },
  { id: 8, contractId: 5, clientId: 6, amount: 600, date: '2024-04-01', type: 'Ежемесячный', method: 'Наличные', status: 'kutilmoqda', note: 'Апрель' },
];

export const NOTIFICATIONS = [
  { id: 1, title: 'Новый договор', message: 'Договор SH-2024-004 подписан', type: 'success', time: '10 минут назад', read: false },
  { id: 2, title: 'Ожидается оплата', message: 'Ожидается платёж от Нилуфар Рашидовой', type: 'warning', time: '1 час назад', read: false },
  { id: 3, title: 'Объект продан', message: 'Мирзо Улугбек Вилла успешно продана', type: 'success', time: '2 часа назад', read: true },
  { id: 4, title: 'Новый клиент', message: 'Сардор Турсунов зарегистрировался', type: 'info', time: 'Вчера', read: true },
];