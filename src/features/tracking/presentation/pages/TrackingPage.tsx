/**
 * src/features/tracking/presentation/pages/TrackingPage.tsx
 */

import React, { useEffect, useRef, useState } from 'react';
import { useTrackingStore } from '../providers/tracking_provider';
import { motion } from 'motion/react';
import { LucideArrowLeft, LucidePhone, LucideClock, LucideCheckCircle2, LucideMapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

export const TrackingPage: React.FC = () => {
  const { driverLocation, startTracking, stopTracking } = useTrackingStore();
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [googleLib, setGoogleLib] = useState<any>(null);
  const [driverMarker, setDriverMarker] = useState<any>(null);
  const [loadError, setLoadError] = useState(false);
  const orderId = 'test-order-123'; // Using a test ID for demo

  useEffect(() => {
    const apiKey = (import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY || '';
    
    if (!apiKey || apiKey === 'YOUR_GOOGLE_MAPS_API_KEY') {
      console.warn("No Google Maps API key provided. Using demo mode.");
      setLoadError(true);
      startTracking(orderId);
      return () => stopTracking(orderId);
    }

    setOptions({
      apiKey: apiKey,
      version: 'weekly',
    });

    const loadGoogleMaps = async () => {
      try {
        const mapsLib = await importLibrary('maps') as google.maps.MapsLibrary;
        const markerLib = await importLibrary('marker') as google.maps.MarkerLibrary;
        
        // Combine them for ease of use in the existing logic
        const googleNamespace = {
          maps: {
            ...mapsLib,
            ...markerLib,
          }
        };

        setGoogleLib(googleNamespace);

        if (mapRef.current && !map) {
          const initialPos = { lat: 24.7136, lng: 46.6753 }; // Riyadh
          const googleMap = new googleNamespace.maps.Map(mapRef.current, {
            center: initialPos,
            zoom: 14,
            styles: [
              {
                "featureType": "all",
                "elementType": "labels.text.fill",
                "stylers": [{ "color": "#746855" }]
              },
              {
                "featureType": "water",
                "elementType": "geometry.fill",
                "stylers": [{ "color": "#c9d1d1" }]
              },
              {
                "featureType": "landscape",
                "elementType": "geometry.fill",
                "stylers": [{ "color": "#f5f5f5" }]
              }
            ],
            disableDefaultUI: true,
          });
          setMap(googleMap);

          // Customer Marker
          new googleNamespace.maps.Marker({
            position: initialPos,
            map: googleMap,
            icon: {
              path: 'M12 21l-8.228-11.916C3.129 8.03 3.551 5 6.002 5h11.996c2.451 0 2.873 3.03 2.23 4.084L12 21z',
              fillColor: '#1565C0',
              fillOpacity: 1,
              strokeWeight: 2,
              strokeColor: '#FFFFFF',
              scale: 2,
            }
          });
        }
      } catch (error) {
        console.error("Error loading Google Maps:", error);
        setLoadError(true);
      }
    };

    loadGoogleMaps();

    startTracking(orderId);
    return () => stopTracking(orderId);
  }, []);

  useEffect(() => {
    if (map && driverLocation && googleLib) {
      const pos = { lat: driverLocation.driverLat, lng: driverLocation.driverLng };
      
      if (!driverMarker) {
        const marker = new googleLib.maps.Marker({
          position: pos,
          map: map,
          icon: {
            path: 'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z',
            fillColor: '#F57C00',
            fillOpacity: 1,
            strokeWeight: 0,
            scale: 1.5,
          }
        });
        setDriverMarker(marker);
      } else {
        // Smoothly animate marker position
        driverMarker.setPosition(pos);
      }
      
      // Auto zoom to fit markers
      const bounds = new googleLib.maps.LatLngBounds();
      bounds.extend({ lat: 24.7136, lng: 46.6753 }); // Customer
      bounds.extend(pos); // Driver
      map.fitBounds(bounds, 80);
    }
  }, [map, driverLocation, driverMarker, googleLib]);

  const steps = [
    { label: 'Confirmed', done: true },
    { label: 'Preparing', done: true },
    { label: 'On Way', done: true },
    { label: 'Delivered', done: false },
  ];

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Back Button Overlay */}
      <button 
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-10 w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center text-primary border border-blue-50"
      >
        <LucideArrowLeft size={24} />
      </button>

      {/* Map Area (65% height) */}
      <div ref={mapRef} className="flex-[0.65] w-full bg-blue-50 relative overflow-hidden">
        {loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-slate-50">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4 animate-pulse">
              <LucideMapPin size={32} />
            </div>
            <h3 className="text-lg font-black text-slate-800">Demo Tracking Map</h3>
            <p className="text-xs text-slate-400 mt-2 max-w-xs uppercase font-bold tracking-widest">
              Live updates are running in demo mode
            </p>
            <div className="mt-6 flex flex-col items-center">
              <div className="w-32 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-600"
                  animate={{ x: [-128, 128] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <span className="text-[10px] text-blue-500 font-bold mt-2">SIMULATING DRIVER POSITION</span>
            </div>
          </div>
        )}
      </div>

      {/* Tracking Bottom Sheet (35% height) */}
      <motion.div 
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        className="flex-[0.35] bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 flex flex-col relative z-20 border-t border-blue-50"
      >
        <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-6"></div>

        <div className="flex items-center space-x-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border-2 border-primary overflow-hidden flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-primary mt-6"></div>
          </div>
          <div className="flex-1">
            <h4 className="text-base font-black text-text-primary">
              {driverLocation?.driverName || 'Ahmed Al-Saeed'}
            </h4>
            <div className="flex items-center mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
              <p className="text-xs text-green-600 font-bold">
                Arriving in {driverLocation?.estimatedMinutes || 12} mins
              </p>
            </div>
          </div>
          <a 
            href="tel:+966500000000"
            className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 shadow-sm"
          >
            <LucidePhone size={22} />
          </a>
        </div>

        {/* Stepper */}
        <div className="flex justify-between relative px-2 mb-8">
          <div className="absolute top-2.5 left-8 right-8 h-0.5 bg-slate-50"></div>
          <div className="absolute top-2.5 left-8 w-2/3 h-0.5 bg-primary"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="z-10 flex flex-col items-center">
              <div className={`w-5 h-5 rounded-full border-4 border-white shadow-md flex items-center justify-center ${step.done ? 'bg-primary' : 'bg-slate-200'}`}>
                {step.done && <LucideCheckCircle2 size={10} className="text-white" />}
              </div>
              <span className={`text-[10px] mt-2 font-black ${step.done ? 'text-primary' : 'text-slate-300'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl text-sm font-black shadow-lg shadow-blue-200"
        >
          Back to Home
        </button>
      </motion.div>
    </div>
  );
};
