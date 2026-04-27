/**
 * src/features/tracking/presentation/providers/tracking_provider.ts
 */

import { create } from 'zustand';
import { DriverLocationEntity } from '../../domain/entities/driver_location_entity';
import { TrackingRepositoryImpl } from '../../data/repositories/tracking_repository_impl';
import { TrackingRealtimeDataSourceImpl } from '../../data/datasources/tracking_realtime_datasource';
import { rtdb } from '../../../../core/di/injection_container';
import { WatchDriverLocationUseCase } from '../../domain/usecases/watch_driver_location_usecase';

const trackingDataSource = new TrackingRealtimeDataSourceImpl(rtdb);
const trackingRepo = new TrackingRepositoryImpl(trackingDataSource);
const watchDriverLocationUseCase = new WatchDriverLocationUseCase(trackingRepo);

interface TrackingState {
  driverLocation: DriverLocationEntity | null;
  loading: boolean;
  error: string | null;
  startTracking: (orderId: string) => void;
  stopTracking: (orderId: string) => void;
}

export const useTrackingStore = create<TrackingState>((set) => ({
  driverLocation: null,
  loading: false,
  error: null,
  
  startTracking: (orderId) => {
    set({ loading: true, error: null });
    watchDriverLocationUseCase.call(orderId, (location) => {
      set({ driverLocation: location, loading: false });
    });
  },
  
  stopTracking: (orderId) => {
    trackingDataSource.stopWatching(orderId);
    set({ driverLocation: null });
  }
}));
