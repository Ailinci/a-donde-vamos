import mongoose from "mongoose";
import { connectDB } from "../config/database";
import { PriceRange } from "@a_donde_vamos/shared-types";

import User from "../models/User.model";
import Establishment from "../models/Establishment.model";
import EstablishmentAdmin from "../models/EstablishmentAdmin.model";
import Menu from "../models/Menu.model";
import Promotion from "../models/Promotion.model";
import Reservation from "../models/Reservation.model";
import Review from "../models/Review.model";
import Group from "../models/Group.model";
import GroupPlanning from "../models/GroupPlanning.model";
import GroupVote from "../models/GroupVote.model";
import Notification from "../models/Notification.model";
import AvailabilitySlot from "../models/AvailabilitySlot.model";
import UserInteraction from "../models/UserInteraction.model";
import UserConnection from "../models/UserConnection.model";
import EstablishmentAnalytics from "../models/EstablishmentAnalytics.model";
import Media from "../models/Media.model";

const clearDatabase = async () => {
  console.log("Clearing existing data...");

  await Promise.all([
    User.deleteMany({}),
    Establishment.deleteMany({}),
    EstablishmentAdmin.deleteMany({}),
    Menu.deleteMany({}),
    Promotion.deleteMany({}),
    Reservation.deleteMany({}),
    Review.deleteMany({}),
    Group.deleteMany({}),
    GroupPlanning.deleteMany({}),
    GroupVote.deleteMany({}),
    Notification.deleteMany({}),
    AvailabilitySlot.deleteMany({}),
    UserInteraction.deleteMany({}),
    UserConnection.deleteMany({}),
    EstablishmentAnalytics.deleteMany({}),
    Media.deleteMany({}),
  ]);

  console.log("Database cleared");
};

const seedUsers = async () => {
  console.log("Seeding users...");

  const users = await User.create([
    {
      email: "juan.perez@email.com",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      profile: {
        firstName: "Juan",
        lastName: "Pérez",
        phoneNumber: "+5491123456789",
        avatar: "https://picsum.photos/200/200?random=1",
        bio: "Amante de la comida italiana",
      },
      preferences: {
        cuisineTypes: ["italian"],
        priceRange: PriceRange.MODERATE,
        dietaryRestrictions: ["vegetarian"],
        locationRadius: 10,
        notificationSettings: {
          email: true,
          push: true,
          sms: false,
        },
      },
      status: "active",
    },
    {
      email: "maria.gonzalez@email.com",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      profile: {
        firstName: "María",
        lastName: "González",
        phoneNumber: "+5491198765432",
        avatar: "https://picsum.photos/200/200?random=2",
        bio: "Enamorada de la cocina asiática",
      },
      preferences: {
        cuisineTypes: ["asian", "japanese"],
        priceRange: PriceRange.BUDGET,
        dietaryRestrictions: ["gluten-free"],
        locationRadius: 15,
        notificationSettings: {
          email: true,
          push: true,
          sms: true,
        },
      },
      status: "active",
    },
    {
      email: "carlos.rodriguez@email.com",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      profile: {
        firstName: "Carlos",
        lastName: "Rodríguez",
        phoneNumber: "+5491187654321",
        avatar: "https://picsum.photos/200/200?random=3",
        bio: "Fanático de las parrillas argentinas",
      },
      preferences: {
        cuisineTypes: ["argentinian"],
        priceRange: PriceRange.MODERATE,
        dietaryRestrictions: [],
        locationRadius: 20,
        notificationSettings: {
          email: false,
          push: true,
          sms: false,
        },
      },
      status: "active",
    },
    {
      email: "ana.martinez@email.com",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      profile: {
        firstName: "Ana",
        lastName: "Martínez",
        phoneNumber: "+5491176543210",
        avatar: "https://picsum.photos/200/200?random=4",
        bio: "Defensora de la comida vegana",
      },
      preferences: {
        cuisineTypes: ["mediterranean", "healthy"],
        priceRange: PriceRange.VERY_EXPENSIVE,
        dietaryRestrictions: ["vegan"],
        locationRadius: 12,
        notificationSettings: {
          email: true,
          push: false,
          sms: true,
        },
      },
      status: "active",
    },
    {
      email: "luis.garcia@email.com",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      profile: {
        firstName: "Luis",
        lastName: "García",
        phoneNumber: "+5491165432109",
        avatar: "https://picsum.photos/200/200?random=5",
        bio: "Amante de la comida mexicana",
      },
      preferences: {
        cuisineTypes: ["mexican"],
        priceRange: PriceRange.EXPENSIVE,
        dietaryRestrictions: [],
        locationRadius: 25,
        notificationSettings: {
          email: false,
          push: true,
          sms: true,
        },
      },
      status: "pending_verification",
    },
  ]);

  console.log(`Created ${users.length} users`);
  return users;
};

const seedEstablishments = async () => {
  console.log("Seeding establishments...");

  const establishments = await Establishment.create([
    {
      businessInfo: {
        name: "La Parolaccia Trattoria",
        description:
          "Auténtica cocina italiana en el corazón de Palermo. Especialistas en pastas artesanales y pizzas al horno de leña.",
        website: "https://laparolaccia.com.ar",
        legalName: "La Parolaccia S.R.L.",
      },
      contactInfo: {
        phoneNumber: "+5411-4833-6422",
        email: "info@laparolaccia.com.ar",
        whatsapp: "+5411-4833-6422",
      },
      location: {
        address: "Honduras 5200",
        city: "Buenos Aires",
        state: "CABA",
        zipCode: "C1414BPG",
        country: "Argentina",
        coordinates: {
          latitude: -34.5845,
          longitude: -58.4296,
        },
      },
      categories: ["restaurant", "italian"],
      cuisineType: ["italian"],
      priceRange: PriceRange.BUDGET,
      operatingHours: {
        monday: { isOpen: true, openTime: "12:00", closeTime: "15:00" },
        tuesday: { isOpen: true, openTime: "12:00", closeTime: "15:00" },
        wednesday: { isOpen: true, openTime: "12:00", closeTime: "15:00" },
        thursday: { isOpen: true, openTime: "12:00", closeTime: "15:00" },
        friday: { isOpen: true, openTime: "12:00", closeTime: "15:00" },
        saturday: { isOpen: true, openTime: "12:00", closeTime: "00:00" },
        sunday: { isOpen: true, openTime: "12:00", closeTime: "23:00" },
      },
      features: {
        hasParking: false,
        hasWifi: true,
        hasOutdoorSeating: true,
        acceptsReservations: true,
        hasDelivery: true,
        hasTakeout: true,
        isAccessible: true,
        acceptsCards: true,
        acceptsCash: true,
        hasLiveMusic: false,
        isPetFriendly: false,
      },
      ratings: {
        overall: 4.6,
        food: 4.7,
        service: 4.5,
        ambiance: 4.4,
        value: 4.3,
        totalReviews: 234,
      },
      status: "active",
    },
    {
      businessInfo: {
        name: "Sushi Club Belgrano",
        description:
          "El mejor sushi de Buenos Aires. Piezas frescas elaboradas por chefs especializados en cocina japonesa.",
        website: "https://sushiclub.com.ar",
        legalName: "Sushi Club Argentina S.A.",
      },
      contactInfo: {
        phoneNumber: "+5411-4785-9988",
        email: "belgrano@sushiclub.com.ar",
        whatsapp: "+5411-4785-9988",
      },
      location: {
        address: "Av. Cabildo 2401",
        city: "Buenos Aires",
        state: "CABA",
        zipCode: "C1428AAA",
        country: "Argentina",
        coordinates: {
          latitude: -34.5638,
          longitude: -58.454,
        },
      },
      categories: ["restaurant", "japanese", "asian"],
      cuisineType: ["japanese", "asian"],
      priceRange: PriceRange.VERY_EXPENSIVE,
      operatingHours: {
        monday: { isOpen: true, openTime: "19:00", closeTime: "00:30" },
        tuesday: { isOpen: true, openTime: "19:00", closeTime: "00:30" },
        wednesday: { isOpen: true, openTime: "19:00", closeTime: "00:30" },
        thursday: { isOpen: true, openTime: "19:00", closeTime: "00:30" },
        friday: { isOpen: true, openTime: "19:00", closeTime: "01:00" },
        saturday: { isOpen: true, openTime: "19:00", closeTime: "01:00" },
        sunday: { isOpen: true, openTime: "19:00", closeTime: "00:30" },
      },
      features: {
        hasParking: true,
        hasWifi: true,
        hasOutdoorSeating: false,
        acceptsReservations: true,
        hasDelivery: true,
        hasTakeout: true,
        isAccessible: true,
        acceptsCards: true,
        acceptsCash: true,
        hasLiveMusic: false,
        isPetFriendly: false,
      },
      ratings: {
        overall: 4.4,
        food: 4.6,
        service: 4.3,
        ambiance: 4.2,
        value: 3.9,
        totalReviews: 189,
      },
      status: "active",
    },
    {
      businessInfo: {
        name: "Don Julio Parrilla",
        description:
          "La mejor carne argentina. Parrilla tradicional con cortes premium y vinos de bodega.",
        legalName: "Don Julio S.R.L.",
      },
      contactInfo: {
        phoneNumber: "+5411-4831-9564",
        email: "reservas@donjulioparrilla.com",
        whatsapp: "+5411-4831-9564",
      },
      location: {
        address: "Guatemala 4699",
        city: "Buenos Aires",
        state: "CABA",
        zipCode: "C1425BPG",
        country: "Argentina",
        coordinates: {
          latitude: -34.5845,
          longitude: -58.4195,
        },
      },
      categories: ["restaurant", "parrilla", "argentinian"],
      cuisineType: ["argentinian"],
      priceRange: PriceRange.MODERATE,
      operatingHours: {
        monday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
        tuesday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
        wednesday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
        thursday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
        friday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
        saturday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
        sunday: { isOpen: true, openTime: "12:00", closeTime: "16:00" },
      },
      features: {
        hasParking: false,
        hasWifi: true,
        hasOutdoorSeating: true,
        acceptsReservations: true,
        hasDelivery: false,
        hasTakeout: false,
        isAccessible: true,
        acceptsCards: true,
        acceptsCash: true,
        hasLiveMusic: false,
        isPetFriendly: true,
      },
      ratings: {
        overall: 4.8,
        food: 4.9,
        service: 4.8,
        ambiance: 4.7,
        value: 4.6,
        totalReviews: 512,
      },
      status: "active",
    },
    {
      businessInfo: {
        name: "Green Garden Café",
        description:
          "Restaurante vegano con ingredientes orgánicos y opciones saludables.",
        legalName: "Green Garden S.A.",
      },
      contactInfo: {
        phoneNumber: "+5411-4855-7788",
        email: "info@greengarden.com.ar",
        whatsapp: "+5411-4855-7788",
      },
      location: {
        address: "Thames 1899",
        city: "Buenos Aires",
        state: "CABA",
        zipCode: "C1414DNI",
        country: "Argentina",
        coordinates: {
          latitude: -34.598,
          longitude: -58.441,
        },
      },
      categories: ["restaurant", "vegan", "healthy", "organic"],
      cuisineType: ["vegan", "healthy"],
      priceRange: PriceRange.VERY_EXPENSIVE,
      operatingHours: {
        monday: { isOpen: true, openTime: "08:00", closeTime: "22:00" },
        tuesday: { isOpen: true, openTime: "08:00", closeTime: "22:00" },
        wednesday: { isOpen: true, openTime: "08:00", closeTime: "22:00" },
        thursday: { isOpen: true, openTime: "08:00", closeTime: "22:00" },
        friday: { isOpen: true, openTime: "08:00", closeTime: "23:00" },
        saturday: { isOpen: true, openTime: "09:00", closeTime: "23:00" },
        sunday: { isOpen: true, openTime: "09:00", closeTime: "22:00" },
      },
      features: {
        hasParking: false,
        hasWifi: true,
        hasOutdoorSeating: true,
        acceptsReservations: true,
        hasDelivery: true,
        hasTakeout: true,
        isAccessible: true,
        acceptsCards: true,
        acceptsCash: true,
        hasLiveMusic: false,
        isPetFriendly: true,
      },
      ratings: {
        overall: 4.2,
        food: 4.4,
        service: 4.1,
        ambiance: 4.3,
        value: 4.5,
        totalReviews: 156,
      },
      status: "active",
    },
    {
      businessInfo: {
        name: "Taco Libre",
        description:
          "Auténtica comida mexicana con sabores intensos y ambiente festivo.",
        legalName: "Taco Libre Argentina S.R.L.",
      },
      contactInfo: {
        phoneNumber: "+5411-4772-9966",
        email: "hola@tacolibre.com.ar",
        whatsapp: "+5411-4772-9966",
      },
      location: {
        address: "Gorriti 5565",
        city: "Buenos Aires",
        state: "CABA",
        zipCode: "C1414BPG",
        country: "Argentina",
        coordinates: {
          latitude: -34.589,
          longitude: -58.425,
        },
      },
      categories: ["restaurant", "mexican", "bar"],
      cuisineType: ["mexican"],
      priceRange: PriceRange.BUDGET,
      operatingHours: {
        monday: { isOpen: true, openTime: "18:00", closeTime: "01:00" },
        tuesday: { isOpen: true, openTime: "18:00", closeTime: "01:00" },
        wednesday: { isOpen: true, openTime: "18:00", closeTime: "01:00" },
        thursday: { isOpen: true, openTime: "18:00", closeTime: "02:00" },
        friday: { isOpen: true, openTime: "18:00", closeTime: "02:00" },
        saturday: { isOpen: true, openTime: "18:00", closeTime: "02:00" },
        sunday: { isOpen: true, openTime: "18:00", closeTime: "01:00" },
      },
      features: {
        hasParking: false,
        hasWifi: true,
        hasOutdoorSeating: true,
        acceptsReservations: true,
        hasDelivery: true,
        hasTakeout: true,
        isAccessible: true,
        acceptsCards: true,
        acceptsCash: true,
        hasLiveMusic: true,
        isPetFriendly: false,
      },
      ratings: {
        overall: 4.1,
        food: 4.2,
        service: 4.0,
        ambiance: 4.3,
        value: 4.1,
        totalReviews: 278,
      },
      status: "active",
    },
  ]);

  console.log(`Created ${establishments.length} establishments`);
  return establishments;
};

const seedEstablishmentAdmins = async (establishments: any[]) => {
  console.log("Seeding establishment admins...");

  const admins = await EstablishmentAdmin.create([
    {
      email: "admin@laparolaccia.com.ar",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      establishmentId: establishments[0]._id,
      profile: {
        firstName: "Giuseppe",
        lastName: "Romano",
        phoneNumber: "+5411-4833-6422",
        position: "Owner",
      },
      permissions: [
        "manage_reservations",
        "manage_menu",
        "view_analytics",
        "manage_staff",
      ],
      status: "active",
    },
    {
      email: "manager@sushiclub.com.ar",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      establishmentId: establishments[1]._id,
      profile: {
        firstName: "Hiroshi",
        lastName: "Tanaka",
        phoneNumber: "+5411-4785-9988",
        position: "Manager",
      },
      permissions: ["manage_reservations", "manage_menu"],
      status: "active",
    },
    {
      email: "owner@donjulio.com.ar",
      password: "$2a$10$rQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/aQ0gHg/a",
      establishmentId: establishments[2]._id,
      profile: {
        firstName: "Julio",
        lastName: "Mendez",
        phoneNumber: "+5411-4831-9564",
        position: "Owner",
      },
      permissions: [
        "manage_reservations",
        "manage_menu",
        "view_analytics",
        "manage_staff",
      ],
      status: "active",
    },
  ]);

  console.log(`Created ${admins.length} establishment admins`);
  return admins;
};

const seedMenusAndPromotions = async (establishments: any[]) => {
  console.log("Seeding menus and promotions...");

  const menu1 = await Menu.create({
    establishmentId: establishments[0]._id,
    name: "Carta Principal",
    description: "Nuestra selección de platos tradicionales italianos",
    categories: [
      {
        id: "cat-001",
        name: "Entradas",
        description: "Deliciosas entradas italianas",
        displayOrder: 1,
        items: [
          {
            id: "item-001",
            name: "Bruschetta della Casa",
            description:
              "Pan tostado con tomates frescos, albahaca y mozzarella",
            price: 1200,
            category: "starters",
            ingredients: ["pan", "tomates", "albahaca", "mozzarella"],
            allergens: ["gluten"],
            isVegetarian: true,
            isVegan: false,
            isGlutenFree: false,
            isSpicy: false,
            preparationTime: 15,
            imageUrl: "https://picsum.photos/400/300?random=30",
            isAvailable: true,
            isSignatureDish: false,
          },
          {
            id: "item-002",
            name: "Antipasto Italiano",
            description: "Selección de quesos, fiambres y aceitunas",
            price: 2800,
            category: "starters",
            ingredients: ["quesos", "fiambres", "aceitunas"],
            allergens: ["dairy"],
            isVegetarian: true,
            isVegan: false,
            isGlutenFree: true,
            isSpicy: false,
            preparationTime: 10,
            imageUrl: "https://picsum.photos/400/300?random=31",
            isAvailable: true,
            isSignatureDish: false,
          },
        ],
      },
      {
        id: "cat-002",
        name: "Pastas",
        description: "Pastas frescas artesanales",
        displayOrder: 2,
        items: [
          {
            id: "item-003",
            name: "Spaghetti Carbonara",
            description:
              "Pasta con pancetta, huevo, queso parmesano y pimienta negra",
            price: 3200,
            category: "main",
            ingredients: ["spaghetti", "pancetta", "huevos", "parmesano"],
            allergens: ["gluten", "dairy", "eggs"],
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: false,
            isSpicy: false,
            preparationTime: 20,
            imageUrl: "https://picsum.photos/400/300?random=32",
            isAvailable: true,
            isSignatureDish: true,
          },
          {
            id: "item-004",
            name: "Ravioli de Ricotta y Espinaca",
            description: "Pasta rellena con salsa de tomate y albahaca",
            price: 3600,
            category: "main",
            ingredients: ["ravioli", "ricotta", "espinaca", "tomate"],
            allergens: ["gluten", "dairy"],
            isVegetarian: true,
            isVegan: false,
            isGlutenFree: false,
            isSpicy: false,
            preparationTime: 25,
            imageUrl: "https://picsum.photos/400/300?random=33",
            isAvailable: true,
            isSignatureDish: false,
          },
        ],
      },
    ],
    isActive: true,
  });

  const menu2 = await Menu.create({
    establishmentId: establishments[1]._id,
    name: "Carta Sushi",
    description: "Selección de sushi fresco y especialidades japonesas",
    categories: [
      {
        id: "cat-003",
        name: "Rolls",
        description: "Rollos especiales de sushi",
        displayOrder: 1,
        items: [
          {
            id: "item-005",
            name: "California Roll",
            description: "Cangrejo, palta y pepino envuelto en alga nori",
            price: 2400,
            category: "main",
            ingredients: ["cangrejo", "palta", "pepino", "alga nori"],
            allergens: ["seafood"],
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: true,
            isSpicy: false,
            preparationTime: 15,
            imageUrl: "https://picsum.photos/400/300?random=34",
            isAvailable: true,
            isSignatureDish: false,
          },
          {
            id: "item-006",
            name: "Salmon Roll",
            description: "Salmón fresco con palta y sésamo",
            price: 2800,
            category: "main",
            ingredients: ["salmón", "palta", "sésamo", "alga nori"],
            allergens: ["seafood"],
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: true,
            isSpicy: false,
            preparationTime: 15,
            imageUrl: "https://picsum.photos/400/300?random=35",
            isAvailable: true,
            isSignatureDish: true,
          },
        ],
      },
    ],
    isActive: true,
  });

  const promotion1 = await Promotion.create({
    establishmentId: establishments[0]._id,
    title: "2x1 en Pastas los Martes",
    description: "Todos los martes, llevá dos platos de pasta y pagá uno solo",
    type: "percentage_discount",
    discountPercentage: 50,
    validFrom: new Date("2024-01-01"),
    validUntil: new Date("2024-12-31"),
    isActive: true,
    conditions: {
      minimumAmount: 0,
      totalMaxUses: 100,
      validDays: ["tuesday"],
      validHours: {
        start: "12:00",
        end: "23:59",
      },
    },
  });

  const promotion2 = await Promotion.create({
    establishmentId: establishments[1]._id,
    title: "Happy Hour Sushi",
    description: "20% de descuento en todos los rolls de 18:00 a 20:00",
    type: "percentage_discount",
    discountPercentage: 20,
    validFrom: new Date("2024-01-01"),
    validUntil: new Date("2024-12-31"),
    isActive: true,
    conditions: {
      minimumAmount: 1500,
      totalMaxUses: 50,
      validHours: {
        start: "18:00",
        end: "20:00",
      },
    },
  });

  console.log("Created menus and promotions");
  return { menus: [menu1, menu2], promotions: [promotion1, promotion2] };
};

const seedReservationsAndReviews = async (
  users: any[],
  establishments: any[],
) => {
  console.log("Seeding reservations and reviews...");

  const reservation1 = await Reservation.create({
    userId: users[0]._id,
    establishmentId: establishments[0]._id,
    reservationDetails: {
      date: new Date("2024-03-15"),
      time: "20:00",
      numberOfPeople: 4,
      specialRequests: "Mesa cerca de la ventana",
      estimatedDuration: 120,
    },
    contact: {
      name: "Juan Pérez",
      phoneNumber: "+5491123456789",
      email: "juan.perez@email.com",
    },
    status: "confirmed",
    confirmationCode: "CONF001",
  });

  const reservation2 = await Reservation.create({
    userId: users[1]._id,
    establishmentId: establishments[1]._id,
    reservationDetails: {
      date: new Date("2024-03-20"),
      time: "21:30",
      numberOfPeople: 2,
      estimatedDuration: 90,
    },
    contact: {
      name: "María González",
      phoneNumber: "+5491198765432",
      email: "maria.gonzalez@email.com",
    },
    status: "confirmed",
    confirmationCode: "CONF002",
  });

  const reservation3 = await Reservation.create({
    userId: users[2]._id,
    establishmentId: establishments[2]._id,
    reservationDetails: {
      date: new Date("2024-03-18"),
      time: "19:00",
      numberOfPeople: 6,
      specialRequests: "Celebración de cumpleaños",
      occasionType: "birthday",
      estimatedDuration: 180,
    },
    contact: {
      name: "Carlos Rodríguez",
      phoneNumber: "+5491187654321",
      email: "carlos.rodriguez@email.com",
    },
    status: "pending",
    confirmationCode: "PEND001",
  });

  const review1 = await Review.create({
    userId: users[0]._id,
    establishmentId: establishments[0]._id,
    reservationId: reservation1._id,
    ratings: {
      overall: 5,
      food: 5,
      service: 5,
      ambiance: 4,
      value: 4,
    },
    content: {
      text: "Excelente experiencia! La pasta carbonara estaba deliciosa y el servicio muy atento.",
      photos: ["https://picsum.photos/400/300?random=40"],
    },
    visitInfo: {
      visitDate: new Date("2024-03-15"),
      partySize: 4,
      mealType: "dinner",
      orderTotal: 8500,
    },
  });

  const review2 = await Review.create({
    userId: users[1]._id,
    establishmentId: establishments[1]._id,
    ratings: {
      overall: 4,
      food: 5,
      service: 4,
      ambiance: 4,
      value: 3,
    },
    content: {
      text: "Muy buen sushi, fresco y bien presentado. El ambiente es agradable.",
    },
    visitInfo: {
      visitDate: new Date("2024-03-20"),
      partySize: 2,
      mealType: "dinner",
      orderTotal: 6200,
    },
  });

  const review3 = await Review.create({
    userId: users[2]._id,
    establishmentId: establishments[2]._id,
    ratings: {
      overall: 5,
      food: 5,
      service: 5,
      ambiance: 5,
      value: 4,
    },
    content: {
      text: "Increíble parrilla! La carne estaba perfecta y el vino excelente.",
      photos: [
        "https://picsum.photos/400/300?random=41",
        "https://picsum.photos/400/300?random=42",
      ],
    },
    visitInfo: {
      visitDate: new Date("2024-03-18"),
      partySize: 6,
      mealType: "dinner",
      orderTotal: 15600,
    },
  });

  const review4 = await Review.create({
    userId: users[3]._id,
    establishmentId: establishments[3]._id,
    ratings: {
      overall: 4,
      food: 4,
      service: 4,
      ambiance: 4,
      value: 5,
    },
    content: {
      text: "Excelentes opciones veganas, muy sabrosas y saludables.",
    },
    visitInfo: {
      visitDate: new Date("2024-03-22"),
      partySize: 2,
      mealType: "lunch",
      orderTotal: 4800,
    },
  });

  console.log("Created reservations and reviews");
  return {
    reservations: [reservation1, reservation2, reservation3],
    reviews: [review1, review2, review3, review4],
  };
};

const seedGroupsAndPlanning = async (users: any[], establishments: any[]) => {
  console.log("Seeding groups and planning...");

  const group1 = await Group.create({
    name: "Amigos de la Facultad",
    description: "Grupo de amigos que estudiamos juntos",
    createdBy: users[0]._id,
    members: [
      {
        userId: users[0]._id,
        role: "admin",
        joinedAt: new Date(),
        isActive: true,
      },
      {
        userId: users[1]._id,
        role: "member",
        joinedAt: new Date(),
        isActive: true,
      },
      {
        userId: users[2]._id,
        role: "member",
        joinedAt: new Date(),
        isActive: true,
      },
    ],
    settings: {
      isPrivate: false,
      allowMemberInvites: true,
      requireApprovalForPlannings: true,
      defaultVotingDuration: 24,
      maxMembers: 20,
    },
    status: "active",
  });

  const group2 = await Group.create({
    name: "Compañeros de Trabajo",
    description: "Team building y celebraciones de la oficina",
    createdBy: users[1]._id,
    members: [
      {
        userId: users[1]._id,
        role: "admin",
        joinedAt: new Date(),
        isActive: true,
      },
      {
        userId: users[3]._id,
        role: "member",
        joinedAt: new Date(),
        isActive: true,
      },
      {
        userId: users[4]._id,
        role: "member",
        joinedAt: new Date(),
        isActive: true,
      },
    ],
    settings: {
      isPrivate: true,
      allowMemberInvites: false,
      requireApprovalForPlannings: false,
      defaultVotingDuration: 48,
      maxMembers: 15,
    },
    status: "active",
  });

  const planning1 = await GroupPlanning.create({
    groupId: group1._id,
    createdBy: users[0]._id,
    title: "Cena de Fin de Exámenes",
    description: "Celebremos que terminamos el parcial!",
    proposedDate: new Date("2024-03-20T21:00:00Z"),
    status: "planning",
    participants: [
      {
        userId: users[0]._id,
        status: "confirmed",
        canVote: true,
        respondedAt: new Date(),
      },
      {
        userId: users[1]._id,
        status: "confirmed",
        canVote: true,
        respondedAt: new Date(),
      },
      {
        userId: users[2]._id,
        status: "invited",
        canVote: true,
      },
    ],
  });

  const planning2 = await GroupPlanning.create({
    groupId: group2._id,
    createdBy: users[1]._id,
    title: "Almuerzo de Team Building",
    description: "Reunión mensual del equipo",
    proposedDate: new Date("2024-03-25T13:00:00Z"),
    status: "voting",
    participants: [
      {
        userId: users[1]._id,
        status: "confirmed",
        canVote: true,
        respondedAt: new Date(),
      },
      {
        userId: users[3]._id,
        status: "confirmed",
        canVote: true,
        respondedAt: new Date(),
      },
      {
        userId: users[4]._id,
        status: "maybe",
        canVote: true,
      },
    ],
  });

  const vote1 = await GroupVote.create({
    groupPlanningId: planning1._id,
    userId: users[0]._id,
    establishmentId: establishments[0]._id,
    voteType: "upvote",
    comment: "Me parece perfecto La Parolaccia!",
  });

  const vote2 = await GroupVote.create({
    groupPlanningId: planning1._id,
    userId: users[1]._id,
    establishmentId: establishments[0]._id,
    voteType: "upvote",
    comment: "Excelente opción, me encanta la comida italiana",
  });

  const vote3 = await GroupVote.create({
    groupPlanningId: planning2._id,
    userId: users[1]._id,
    establishmentId: establishments[3]._id,
    voteType: "upvote",
    comment: "Green Garden es perfecto para un almuerzo saludable",
  });

  console.log("Created groups and planning");
  return {
    groups: [group1, group2],
    plannings: [planning1, planning2],
    votes: [vote1, vote2, vote3],
  };
};

const seedNotifications = async (users: any[]) => {
  console.log("Seeding notifications...");

  const notifications = await Notification.create([
    {
      recipientId: users[0]._id,
      recipientType: "user",
      type: "reservation_confirmed",
      content: {
        title: "Reserva Confirmada",
        message:
          "Tu reserva en La Parolaccia para el 15/03 a las 20:00 ha sido confirmada",
      },
      isRead: false,
    },
    {
      recipientId: users[1]._id,
      recipientType: "user",
      type: "group_invitation",
      content: {
        title: "Invitación a Grupo",
        message: 'Juan te ha invitado al grupo "Amigos de la Facultad"',
      },
      isRead: false,
    },
    {
      recipientId: users[2]._id,
      recipientType: "user",
      type: "system_notification",
      content: {
        title: "Recordatorio de Reserva",
        message: "Tu reserva en Don Julio es mañana a las 19:00",
      },
      isRead: false,
    },
    {
      recipientId: users[3]._id,
      recipientType: "user",
      type: "group_invitation",
      content: {
        title: "Invitación a Grupo",
        message: 'María te ha invitado al grupo "Compañeros de Trabajo"',
      },
      isRead: true,
    },
    {
      recipientId: users[0]._id,
      recipientType: "user",
      type: "review_reminder",
      content: {
        title: "Dejanos tu opinión",
        message: "Cómo estuvo tu experiencia en La Parolaccia?",
      },
      isRead: true,
    },
  ]);

  console.log(`Created ${notifications.length} notifications`);
  return notifications;
};

const seedAvailabilitySlots = async (establishments: any[]) => {
  console.log("Seeding availability slots...");

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const slots = await AvailabilitySlot.create([
    {
      establishmentId: establishments[0]._id,
      date: tomorrow,
      timeSlot: "19:00",
      availableSpots: 8,
      maxCapacity: 10,
      isActive: true,
    },
    {
      establishmentId: establishments[0]._id,
      date: tomorrow,
      timeSlot: "20:00",
      availableSpots: 6,
      maxCapacity: 10,
      isActive: true,
    },
    {
      establishmentId: establishments[1]._id,
      date: tomorrow,
      timeSlot: "21:00",
      availableSpots: 4,
      maxCapacity: 6,
      isActive: true,
    },
    {
      establishmentId: establishments[2]._id,
      date: tomorrow,
      timeSlot: "20:30",
      availableSpots: 2,
      maxCapacity: 12,
      isActive: true,
    },
  ]);

  console.log(`Created ${slots.length} availability slots`);
  return slots;
};

const seedUserInteractions = async (users: any[], establishments: any[]) => {
  console.log("Seeding user interactions...");

  const interactions = await UserInteraction.create([
    {
      userId: users[0]._id,
      establishmentId: establishments[0]._id,
      interactionType: "favorite",
      sessionId: "session_001",
      metadata: { source: "app", deviceType: "mobile" },
    },
    {
      userId: users[0]._id,
      establishmentId: establishments[1]._id,
      interactionType: "view",
      sessionId: "session_002",
      metadata: { source: "app", deviceType: "desktop" },
    },
    {
      userId: users[1]._id,
      establishmentId: establishments[0]._id,
      interactionType: "share",
      sessionId: "session_003",
      metadata: { source: "app", deviceType: "mobile" },
    },
    {
      userId: users[2]._id,
      establishmentId: establishments[2]._id,
      interactionType: "favorite",
      sessionId: "session_004",
      metadata: { source: "app", deviceType: "tablet" },
    },
    {
      userId: users[3]._id,
      establishmentId: establishments[3]._id,
      interactionType: "favorite",
      sessionId: "session_005",
      metadata: { source: "app", deviceType: "mobile" },
    },
  ]);

  console.log(`Created ${interactions.length} user interactions`);
  return interactions;
};

const seedUserConnections = async (users: any[]) => {
  console.log("Seeding user connections...");

  const connections = await UserConnection.create([
    {
      userId: users[0]._id,
      friendId: users[1]._id,
      status: "accepted",
      requestedBy: users[0]._id,
      acceptedAt: new Date(),
    },
    {
      userId: users[0]._id,
      friendId: users[2]._id,
      status: "accepted",
      requestedBy: users[0]._id,
      acceptedAt: new Date(),
    },
    {
      userId: users[1]._id,
      friendId: users[3]._id,
      status: "pending",
      requestedBy: users[1]._id,
    },
    {
      userId: users[2]._id,
      friendId: users[4]._id,
      status: "accepted",
      requestedBy: users[2]._id,
      acceptedAt: new Date(),
    },
  ]);

  console.log(`Created ${connections.length} user connections`);
  return connections;
};

const seedEstablishmentAnalytics = async (establishments: any[]) => {
  console.log("Seeding establishment analytics...");

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const analytics = await EstablishmentAnalytics.create([
    {
      establishmentId: establishments[0]._id,
      date: yesterday,
      metrics: {
        reservations: {
          totalReservations: 12,
          confirmedReservations: 10,
          cancelledReservations: 2,
          noShowReservations: 0,
          averagePartySize: 3.5,
          peakHours: ["20:00", "21:00", "22:00"],
          occupancyRate: 0.85,
        },
        reviews: {
          totalReviews: 3,
          averageRating: 4.6,
          ratingDistribution: { "5": 2, "4": 1, "3": 0, "2": 0, "1": 0 },
        },
        visits: {
          profileViews: 156,
          menuViews: 89,
          photoViews: 234,
          directionsClicks: 45,
          phoneClicks: 23,
          websiteClicks: 12,
          uniqueVisitors: 98,
        },
        revenue: {
          estimatedRevenue: 48000,
          averageOrderValue: 4000,
          revenueFromReservations: 40000,
          promotionRedemptions: 3,
        },
        favoriteCount: 15,
        pendingVisitCount: 8,
      },
    },
    {
      establishmentId: establishments[1]._id,
      date: yesterday,
      metrics: {
        reservations: {
          totalReservations: 8,
          confirmedReservations: 7,
          cancelledReservations: 1,
          noShowReservations: 0,
          averagePartySize: 2.8,
          peakHours: ["21:00", "22:00"],
          occupancyRate: 0.75,
        },
        reviews: {
          totalReviews: 2,
          averageRating: 4.4,
          ratingDistribution: { "5": 1, "4": 1, "3": 0, "2": 0, "1": 0 },
        },
        visits: {
          profileViews: 89,
          menuViews: 67,
          photoViews: 123,
          directionsClicks: 34,
          phoneClicks: 18,
          websiteClicks: 8,
          uniqueVisitors: 56,
        },
        revenue: {
          estimatedRevenue: 32000,
          averageOrderValue: 4000,
          revenueFromReservations: 28000,
          promotionRedemptions: 5,
        },
        favoriteCount: 12,
        pendingVisitCount: 5,
      },
    },
    {
      establishmentId: establishments[2]._id,
      date: yesterday,
      metrics: {
        reservations: {
          totalReservations: 18,
          confirmedReservations: 15,
          cancelledReservations: 3,
          noShowReservations: 0,
          averagePartySize: 4.2,
          peakHours: ["19:30", "20:00", "20:30"],
          occupancyRate: 0.92,
        },
        reviews: {
          totalReviews: 5,
          averageRating: 4.8,
          ratingDistribution: { "5": 4, "4": 1, "3": 0, "2": 0, "1": 0 },
        },
        visits: {
          profileViews: 203,
          menuViews: 145,
          photoViews: 321,
          directionsClicks: 67,
          phoneClicks: 34,
          websiteClicks: 19,
          uniqueVisitors: 134,
        },
        revenue: {
          estimatedRevenue: 95000,
          averageOrderValue: 5278,
          revenueFromReservations: 79000,
          promotionRedemptions: 2,
        },
        favoriteCount: 28,
        pendingVisitCount: 12,
      },
    },
  ]);

  console.log(`Created ${analytics.length} analytics records`);
  return analytics;
};

const seedMedia = async (establishments: any[], users: any[]) => {
  console.log("Seeding media...");

  const media = await Media.create([
    {
      imageUrl: "https://picsum.photos/800/600?random=50",
      fileType: "image/jpeg",
      entityType: "establishment",
      entityId: establishments[0]._id,
      uploadedBy: users[0]._id,
      fileSize: 2048576,
      metadata: {
        width: 800,
        height: 600,
        altText: "Restaurant interior photo",
        tags: ["restaurant", "interior"],
      },
    },
    {
      imageUrl: "https://picsum.photos/800/600?random=51",
      fileType: "image/png",
      entityType: "establishment",
      entityId: establishments[1]._id,
      uploadedBy: users[1]._id,
      fileSize: 1536000,
      metadata: {
        width: 800,
        height: 600,
        altText: "Sushi restaurant ambiance",
        tags: ["sushi", "restaurant", "japanese"],
      },
    },
    {
      imageUrl: "https://picsum.photos/800/600?random=52",
      fileType: "image/jpeg",
      entityType: "establishment",
      entityId: establishments[2]._id,
      uploadedBy: users[2]._id,
      fileSize: 3145728,
      metadata: {
        width: 800,
        height: 600,
        altText: "Steakhouse dining area",
        tags: ["steakhouse", "dining", "argentinian"],
      },
    },
  ]);

  console.log(`Created ${media.length} media records`);
  return media;
};

const seedDatabase = async () => {
  try {
    console.log("Starting database seeding...");

    await connectDB();
    await clearDatabase();

    const users = await seedUsers();
    const establishments = await seedEstablishments();
    const admins = await seedEstablishmentAdmins(establishments);
    const { menus, promotions } = await seedMenusAndPromotions(establishments);
    const { reservations, reviews } = await seedReservationsAndReviews(
      users,
      establishments,
    );
    const { groups, plannings, votes } = await seedGroupsAndPlanning(
      users,
      establishments,
    );
    const notifications = await seedNotifications(users);
    const slots = await seedAvailabilitySlots(establishments);
    const interactions = await seedUserInteractions(users, establishments);
    const connections = await seedUserConnections(users);
    const analytics = await seedEstablishmentAnalytics(establishments);
    const media = await seedMedia(establishments, users);

    console.log("\nDatabase seeding completed successfully!");
    console.log("Summary:");
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Establishments: ${establishments.length}`);
    console.log(`   - Establishment Admins: ${admins.length}`);
    console.log(`   - Menus: ${menus.length}`);
    console.log(`   - Promotions: ${promotions.length}`);
    console.log(`   - Reservations: ${reservations.length}`);
    console.log(`   - Reviews: ${reviews.length}`);
    console.log(`   - Groups: ${groups.length}`);
    console.log(`   - Group Plannings: ${plannings.length}`);
    console.log(`   - Group Votes: ${votes.length}`);
    console.log(`   - Notifications: ${notifications.length}`);
    console.log(`   - Availability Slots: ${slots.length}`);
    console.log(`   - User Interactions: ${interactions.length}`);
    console.log(`   - User Connections: ${connections.length}`);
    console.log(`   - Analytics Records: ${analytics.length}`);
    console.log(`   - Media Records: ${media.length}`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
};

console.log("Seed script starting...");

seedDatabase()
  .then(() => {
    console.log("Seed completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });

export default seedDatabase;
