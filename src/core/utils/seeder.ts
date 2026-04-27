/**
 * src/core/utils/seeder.ts
 */

import { 
  collection, 
  getDocs, 
  addDoc, 
  query, 
  limit 
} from 'firebase/firestore';
import { db } from '../di/injection_container';

export async function seedInitialData() {
  try {
    const productsRef = collection(db, 'products');
    const q = query(productsRef, limit(1));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      console.log("Database is empty. Seeding initial products...");
      
      const initialProducts = [
        {
          name: 'Premium Gallon 5L',
          category: 'gallons',
          price: 15.0,
          isAvailable: true,
          stock: 100,
          description: 'Large 5L premium spring water gallon, perfect for families.',
          imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80'
        },
        {
          name: 'Family Pack 10L',
          category: 'gallons',
          price: 28.0,
          isAvailable: true,
          stock: 50,
          description: 'Extra large 10L gallon for high-usage households.',
          imageUrl: 'https://images.unsplash.com/photo-1589139011550-41fd9128cfcd?w=800&q=80'
        },
        {
          name: 'Sparkling Case (x24)',
          category: 'cases',
          price: 45.0,
          isAvailable: true,
          stock: 50,
          description: 'Case of 24 refreshing 330ml sparkling water bottles.',
          imageUrl: 'https://images.unsplash.com/photo-1559839914-17aee19cea9e?w=800&q=80'
        },
        {
          name: 'Spring Water Case (x48)',
          category: 'cases',
          price: 65.0,
          isAvailable: true,
          stock: 30,
          description: 'Bulk case of 48 spring water bottles (500ml). Best value.',
          imageUrl: 'https://images.unsplash.com/photo-1616118132261-3e083a2c945f?w=800&q=80'
        },
        {
          name: 'Mineral Bottle 500ml',
          category: 'bottles',
          price: 2.5,
          isAvailable: true,
          stock: 200,
          description: 'Individual 500ml mineral water bottle.',
          imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=80'
        },
        {
          name: 'Sparkling Lemon 500ml',
          category: 'bottles',
          price: 4.0,
          isAvailable: true,
          stock: 120,
          description: 'Refreshingly zesty sparkling water with a hint of lemon.',
          imageUrl: 'https://images.unsplash.com/photo-1551731591-a3597032c9ff?w=800&q=80'
        },
        {
          name: 'Eco-Friendly Pack 1L',
          category: 'bottles',
          price: 5.0,
          isAvailable: true,
          stock: 75,
          description: '1L water in eco-friendly, biodegradable packaging.',
          imageUrl: 'https://images.unsplash.com/photo-1627483262268-9c2b5b2834b5?w=800&q=80'
        },
        {
          name: 'Manual Water Pump',
          category: 'bottles', // Categorized as bottle for now or add new category
          price: 12.0,
          isAvailable: true,
          stock: 40,
          description: 'Easy-to-use manual pump for 5L and 10L gallons.',
          imageUrl: 'https://images.unsplash.com/photo-1582213726892-22537ef4847e?w=800&q=80'
        }
      ];

      for (const product of initialProducts) {
        await addDoc(productsRef, product);
      }
      console.log("Seeding completed.");
    }
  } catch (error: any) {
    if (error.code === 'permission-denied') {
      // Expected if non-admin or not logged in
      return;
    }
    console.error("Seeding error:", error.message);
  }
}
