/**
 * src/features/tracking/data/datasources/tracking_realtime_datasource.ts
 */

import { Database, ref, onValue, off } from 'firebase/database';
import { DriverLocationModel } from '../models/driver_location_model';

export interface TrackingRealtimeDataSource {
  watchDriverLocation(orderId: string, onUpdate: (location: DriverLocationModel) => void): void;
  stopWatching(orderId: string): void;
}

export class TrackingRealtimeDataSourceImpl implements TrackingRealtimeDataSource {
  constructor(private db: Database) {}

  watchDriverLocation(orderId: string, onUpdate: (location: DriverLocationModel) => void): void {
    const locationRef = ref(this.db, `active_deliveries/${orderId}`);
    onValue(locationRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        onUpdate(DriverLocationModel.fromSnapshot(orderId, data));
      }
    });
  }

  stopWatching(orderId: string): void {
    const locationRef = ref(this.db, `active_deliveries/${orderId}`);
    off(locationRef);
  }
}
