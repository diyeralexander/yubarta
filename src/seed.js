/**
 * Seed script to initialize Firestore with mock data
 * Run with: npm run seed
 */

require('dotenv').config();
const { db } = require('./config/firebase');

// Initial Users (from useMockData.ts)
const initialUsers = [
  {
    id: 'admin1',
    name: 'Zania Roa',
    role: 'ADMIN',
    email: 'zania.roa@yubarta.com.co',
    password: '123',
    status: 'ACTIVE',
    registeredAt: new Date('2023-01-01').toISOString(),
    lastActivity: new Date().toISOString()
  },
  {
    id: 'buyer1',
    name: 'Industrias Plásticas ABC',
    role: 'BUYER',
    email: 'siddartharoa@hotmail.com',
    password: '123',
    isVerified: true,
    city: 'Bogotá',
    buyerType: 'Transformador',
    department: 'Bogotá D.C.',
    status: 'ACTIVE',
    registeredAt: new Date('2023-05-15').toISOString(),
    lastActivity: new Date('2023-10-25').toISOString()
  },
  {
    id: 'seller1',
    name: 'Reciclajes Rápidos',
    role: 'SELLER',
    isVerified: true,
    email: 'joralroa@gmail.com',
    password: '123',
    city: 'Medellín',
    department: 'Antioquia',
    status: 'ACTIVE',
    registeredAt: new Date('2023-06-10').toISOString(),
    lastActivity: new Date('2023-10-26').toISOString()
  },
  {
    id: 'seller2',
    name: 'Chatarras SAS',
    role: 'SELLER',
    isVerified: true,
    email: 'chatarras@gmail.com',
    password: '123',
    city: 'Bogotá',
    department: 'Bogotá D.C.',
    status: 'ACTIVE',
    registeredAt: new Date('2023-07-20').toISOString(),
    lastActivity: new Date('2023-10-20').toISOString()
  },
  {
    id: 'seller3',
    name: 'Arca Reciclaje',
    role: 'SELLER',
    isVerified: true,
    email: 'arca@gmail.com',
    password: '123',
    city: 'Cali',
    department: 'Valle del Cauca',
    status: 'ACTIVE',
    registeredAt: new Date('2023-08-05').toISOString(),
    lastActivity: new Date('2023-10-24').toISOString()
  },
];

// Helper to generate dates
const now = new Date();
const daysAgo = (days) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString();
const daysFromNow = (days) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
const today = now.toISOString().split('T')[0];

// Requirements (Module 1)
const initialRequirements = [
  {
    id: 'M1-REQ-PENDING-001',
    buyerId: 'buyer1',
    status: 'PENDING_ADMIN',
    createdAt: now.toISOString(),
    categoryId: 'Plásticos',
    totalVolume: 200,
    title: 'PET Molido (Alta Pureza) - Demanda Constante',
    description: 'Buscamos proveedor para suministro continuo de PET Molido con menos de 50ppm de contaminantes.',
    categoriaMaterial: 'Plásticos',
    subcategoria: 'PET (Polietileno Tereftatalato)',
    presentacionMaterial: 'Molido y Lavado',
    cantidadRequerida: 200,
    unidad: 'Toneladas (Ton)',
    frecuencia: 'Mensual',
    especificacionesCalidad: 'Lavado en caliente, sin etiquetas ni tapas.',
    especificacionesLogisticas: 'Entregas semanales de 50 ton en planta Fontibón.',
    departamentoRecepcion: 'Bogotá D.C.',
    ciudadRecepcion: 'Bogotá',
    moneda: 'COP',
    condicionesPrecio: '[{"name":"Precio Base","value":3500}]',
    tipoPago: 'Pago a 30 días',
    metodoPago: 'Transferencia Bancaria',
    porcentajeAnticipo: 0,
    vigenciaInicio: today,
    vigenciaFin: daysFromNow(180).split('T')[0],
    managementFeePerKg: 40,
    managementFeeAccepted: true
  },
  {
    id: 'M1-REQ-ACTIVE-002',
    buyerId: 'buyer1',
    status: 'ACTIVE',
    createdAt: daysAgo(5),
    categoryId: 'Cartones y papeles',
    totalVolume: 500,
    title: 'Cartón Prensado (OCC) - Contrato Anual',
    description: 'Requerimos 500 toneladas mensuales de cartón OCC tipo 11.',
    categoriaMaterial: 'Cartones y papeles',
    subcategoria: 'Carton Corrugado',
    presentacionMaterial: 'Pacas',
    cantidadRequerida: 500,
    unidad: 'Toneladas (Ton)',
    frecuencia: 'Mensual',
    especificacionesCalidad: 'Humedad máx 12%. Sin prohibidos.',
    especificacionesLogisticas: 'Descarga en patio Mosquera. Horario 6am - 2pm.',
    departamentoRecepcion: 'Cundinamarca',
    ciudadRecepcion: 'Mosquera',
    moneda: 'COP',
    condicionesPrecio: '[{"name":"Precio Referencia","value":450}]',
    tipoPago: 'Contado',
    metodoPago: 'Transferencia Bancaria',
    porcentajeAnticipo: 50,
    vigenciaInicio: today,
    vigenciaFin: daysFromNow(365).split('T')[0],
    managementFeePerKg: 10,
    managementFeeAccepted: true
  },
  {
    id: 'M1-REQ-REVIEW-003',
    buyerId: 'buyer1',
    status: 'ACTIVE',
    createdAt: daysAgo(10),
    categoryId: 'Metales',
    totalVolume: 50,
    title: 'Aluminio (Chatarra) - Perfilería',
    description: 'Compra de perfilería de aluminio limpia.',
    categoriaMaterial: 'Metales',
    subcategoria: 'Aluminio',
    presentacionMaterial: 'A granel',
    cantidadRequerida: 50,
    unidad: 'Toneladas (Ton)',
    frecuencia: 'Única Vez',
    especificacionesCalidad: 'Limpio, sin hierro ni plástico.',
    especificacionesLogisticas: 'Recogemos en sitio si es > 10 ton.',
    departamentoRecepcion: 'Valle del Cauca',
    ciudadRecepcion: 'Yumbo',
    moneda: 'COP',
    condicionesPrecio: '[{"name":"Precio Kilo","value":6500}]',
    tipoPago: 'Contado',
    metodoPago: 'Efectivo',
    porcentajeAnticipo: 0,
    vigenciaInicio: today,
    vigenciaFin: daysFromNow(30).split('T')[0],
    managementFeePerKg: 60,
    managementFeeAccepted: true
  },
  {
    id: 'M1-REQ-CLOSED-004',
    buyerId: 'buyer1',
    status: 'COMPLETED',
    createdAt: daysAgo(10),
    categoryId: 'Vidrio',
    totalVolume: 50,
    title: 'Vidrio (Botella) - CERRADO',
    categoriaMaterial: 'Vidrio',
    subcategoria: 'Vidrio ambar',
    presentacionMaterial: 'A granel',
    cantidadRequerida: 50,
    unidad: 'Toneladas (Ton)',
    frecuencia: 'Única Vez',
    especificacionesCalidad: 'Limpio, sin hierro ni plástico.',
    especificacionesLogisticas: 'Recogemos en sitio si es > 10 ton.',
    departamentoRecepcion: 'Valle del Cauca',
    ciudadRecepcion: 'Yumbo',
    moneda: 'COP',
    condicionesPrecio: '[{"name":"Precio Kilo","value":6500}]',
    tipoPago: 'Contado',
    metodoPago: 'Efectivo',
    porcentajeAnticipo: 0,
    vigenciaInicio: today,
    vigenciaFin: daysFromNow(30).split('T')[0],
    managementFeePerKg: 60,
    managementFeeAccepted: true
  }
];

// Offers (Module 1)
const initialOffers = [
  {
    id: 'M1-OFF-PENDING-ADMIN-001',
    sellerId: 'seller1',
    requirementId: 'M1-REQ-ACTIVE-002',
    status: 'PENDING_ADMIN',
    createdAt: now.toISOString(),
    cantidadOfertada: 200,
    unidadMedida: 'Toneladas (Ton)',
    frecuenciaSuministro: 'Mensual',
    tipoVehiculo: 'Mula',
    aceptaEspecificacionesCalidad: true,
    aceptaCondicionesLogisticas: true,
    aceptaLugarEntrega: true,
    aceptaFormulaPrecio: true,
    aceptaCondicionesPago: true,
    aceptaMetodoPago: true,
    fechaInicioVigencia: today,
    fechaFinVigencia: daysFromNow(180).split('T')[0],
    penaltyFeeAccepted: true
  },
  {
    id: 'M1-OFF-PENDING-BUYER-002',
    sellerId: 'seller2',
    requirementId: 'M1-REQ-REVIEW-003',
    status: 'PENDING_BUYER',
    createdAt: daysAgo(2),
    cantidadOfertada: 20,
    unidadMedida: 'Toneladas (Ton)',
    frecuenciaSuministro: 'Única Vez',
    tipoVehiculo: 'Turbo',
    aceptaEspecificacionesCalidad: true,
    aceptaCondicionesLogisticas: false,
    contrapropuestaLogistica: 'Entrega en bodega vendedor (Cali)',
    aceptaLugarEntrega: false,
    aceptaFormulaPrecio: true,
    aceptaCondicionesPago: true,
    aceptaMetodoPago: true,
    fechaInicioVigencia: today,
    fechaFinVigencia: daysFromNow(15).split('T')[0],
    penaltyFeeAccepted: true
  },
  {
    id: 'M1-OFF-APPROVED-003',
    sellerId: 'seller3',
    requirementId: 'M1-REQ-CLOSED-004',
    status: 'APPROVED',
    createdAt: daysAgo(20),
    cantidadOfertada: 50,
    unidadMedida: 'Toneladas (Ton)',
    frecuenciaSuministro: 'Única Vez',
    aceptaEspecificacionesCalidad: true,
    aceptaCondicionesLogisticas: true,
    aceptaLugarEntrega: true,
    aceptaFormulaPrecio: true,
    aceptaCondicionesPago: true,
    aceptaMetodoPago: true,
    fechaInicioVigencia: today,
    fechaFinVigencia: daysFromNow(15).split('T')[0],
    penaltyFeeAccepted: true
  },
  {
    id: 'M1-OFF-APPROVED-P1',
    sellerId: 'seller2',
    requirementId: 'M1-REQ-ACTIVE-002',
    status: 'APPROVED',
    createdAt: daysAgo(30),
    cantidadOfertada: 150,
    unidadMedida: 'Toneladas (Ton)',
    frecuenciaSuministro: 'Mensual',
    aceptaEspecificacionesCalidad: true,
    aceptaCondicionesLogisticas: true,
    aceptaLugarEntrega: true,
    aceptaFormulaPrecio: true,
    aceptaCondicionesPago: true,
    aceptaMetodoPago: true,
    fechaInicioVigencia: today,
    fechaFinVigencia: daysFromNow(180).split('T')[0],
    penaltyFeeAccepted: true
  },
  {
    id: 'M1-OFF-APPROVED-P2',
    sellerId: 'seller3',
    requirementId: 'M1-REQ-ACTIVE-002',
    status: 'APPROVED',
    createdAt: daysAgo(15),
    cantidadOfertada: 100,
    unidadMedida: 'Toneladas (Ton)',
    frecuenciaSuministro: 'Mensual',
    aceptaEspecificacionesCalidad: true,
    aceptaCondicionesLogisticas: true,
    aceptaLugarEntrega: true,
    aceptaFormulaPrecio: true,
    aceptaCondicionesPago: true,
    aceptaMetodoPago: true,
    fechaInicioVigencia: today,
    fechaFinVigencia: daysFromNow(180).split('T')[0],
    penaltyFeeAccepted: true
  }
];

// Commitments
const initialCommitments = [
  { id: 'M1-COM-001', offerId: 'M1-OFF-APPROVED-003', requirementId: 'M1-REQ-CLOSED-004', volume: 50 },
  { id: 'M1-COM-P1', offerId: 'M1-OFF-APPROVED-P1', requirementId: 'M1-REQ-ACTIVE-002', volume: 150 },
  { id: 'M1-COM-P2', offerId: 'M1-OFF-APPROVED-P2', requirementId: 'M1-REQ-ACTIVE-002', volume: 100 }
];

// Marketplace Listings (Module 2)
const initialListings = [
  {
    id: 'M2-LST-ACTIVE-001',
    sellerId: 'seller1',
    status: 'ACTIVE',
    createdAt: now.toISOString(),
    title: 'PET Cristal Molido - Lote Disponible',
    category: 'Plásticos',
    subcategory: 'PET (Polietileno Tereftatalato)',
    presentation: 'Molido y Lavado',
    description: 'Material listo para despacho inmediato. Lavado en caliente. Big Bags.',
    quantity: 5,
    unit: 'Toneladas',
    pricePerUnit: 3200,
    priceStructure: '[{"name":"Precio Base","value":3200}]',
    currency: 'COP',
    validFrom: today,
    validUntil: daysFromNow(30).split('T')[0],
    frequency: 'Única Vez',
    requiresCertificate: true,
    locationCity: 'Medellín',
    locationDepartment: 'Antioquia',
    photos: [{ name: 'pet.jpg', content: 'https://placehold.co/400x300/e2e8f0/1e293b?text=PET+Cristal' }],
    managementFeePerKg: 35,
    managementFeeAccepted: true
  },
  {
    id: 'M2-LST-PENDING-002',
    sellerId: 'seller2',
    status: 'PENDING_ADMIN',
    createdAt: now.toISOString(),
    title: 'Cartón Corrugado Prensado',
    category: 'Cartones y papeles',
    subcategory: 'Carton Corrugado',
    presentation: 'Pacas',
    description: 'Pacas de cartón limpias, origen industrial.',
    quantity: 10,
    unit: 'Toneladas',
    pricePerUnit: 450,
    priceStructure: '[{"name":"Precio Base","value":450}]',
    currency: 'COP',
    validFrom: today,
    validUntil: daysFromNow(15).split('T')[0],
    frequency: 'Única Vez',
    requiresCertificate: false,
    locationCity: 'Bogotá',
    locationDepartment: 'Bogotá D.C.',
    photos: [{ name: 'carton.jpg', content: 'https://placehold.co/400x300/e2e8f0/1e293b?text=Carton' }],
    managementFeePerKg: 5,
    managementFeeAccepted: true
  }
];

// Purchase Offers (Module 2)
const initialPurchaseOffers = [
  {
    id: 'M2-BID-SELLER-ACTION-001',
    listingId: 'M2-LST-ACTIVE-001',
    buyerId: 'buyer1',
    status: 'PENDING_SELLER',
    createdAt: now.toISOString(),
    quantityRequested: 2,
    totalPriceOffered: 6400000,
    tipoVehiculo: 'Camión Turbo',
    frecuenciaRetiro: 'Única Vez',
    aceptaUbicacion: true,
    fechaRecogida: today,
    aceptaPrecio: true,
    aceptaCalidad: true,
    metodoPagoPropuesto: 'Transferencia',
    condicionesPagoPropuestas: 'Contado',
    validFrom: today,
    validUntil: daysFromNow(7).split('T')[0],
    penaltyFeeAccepted: true,
    canProvideCertificate: true
  },
  {
    id: 'M2-BID-ADMIN-ACTION-002',
    listingId: 'M2-LST-ACTIVE-001',
    buyerId: 'buyer1',
    status: 'PENDING_ADMIN',
    createdAt: now.toISOString(),
    quantityRequested: 1,
    totalPriceOffered: 3000000,
    tipoVehiculo: 'Camioneta',
    frecuenciaRetiro: 'Única Vez',
    aceptaUbicacion: true,
    fechaRecogida: today,
    aceptaPrecio: false,
    offerPriceStructure: '[{"name":"Oferta","value":3000}]',
    priceExplanation: 'Descuento por pago anticipado',
    aceptaCalidad: true,
    metodoPagoPropuesto: 'Efectivo',
    condicionesPagoPropuestas: 'Anticipado',
    validFrom: today,
    validUntil: daysFromNow(7).split('T')[0],
    penaltyFeeAccepted: true,
    canProvideCertificate: true
  }
];

async function seedCollection(collectionName, data) {
  console.log(`Seeding ${collectionName}...`);
  const batch = db.batch();

  for (const item of data) {
    const docRef = db.collection(collectionName).doc(item.id);
    batch.set(docRef, item);
  }

  await batch.commit();
  console.log(`✅ ${collectionName}: ${data.length} documents created`);
}

async function clearCollection(collectionName) {
  console.log(`Clearing ${collectionName}...`);
  const snapshot = await db.collection(collectionName).get();
  const batch = db.batch();
  snapshot.docs.forEach(doc => batch.delete(doc.ref));
  await batch.commit();
  console.log(`🗑️ ${collectionName}: ${snapshot.size} documents deleted`);
}

async function seed() {
  try {
    console.log('🌱 Starting database seed...\n');

    // Clear existing data
    await clearCollection('users');
    await clearCollection('requirements');
    await clearCollection('offers');
    await clearCollection('commitments');
    await clearCollection('listings');
    await clearCollection('purchaseOffers');

    console.log('');

    // Seed new data
    await seedCollection('users', initialUsers);
    await seedCollection('requirements', initialRequirements);
    await seedCollection('offers', initialOffers);
    await seedCollection('commitments', initialCommitments);
    await seedCollection('listings', initialListings);
    await seedCollection('purchaseOffers', initialPurchaseOffers);

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n📋 Test Login Credentials:');
    console.log('   Admin: zania.roa@yubarta.com.co / 123');
    console.log('   Buyer: siddartharoa@hotmail.com / 123');
    console.log('   Seller: joralroa@gmail.com / 123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
