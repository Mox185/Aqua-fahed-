/**
 * src/features/tracking/domain/repositories/tracking_repository.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { DriverLocationEntity } from '../entities/driver_location_entity';

export interface TrackingRepository {
  watchDriverLocation(orderId: string, onUpdate: (location: DriverLocationEntity) => void): void;
}
