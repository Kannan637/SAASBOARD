"use client";

import { useEffect, useRef, useState } from "react";
import type { LatLng, LatLngTuple, Map as LeafletMap, Marker } from "leaflet";
import { leadLocationPinSchema } from "@/lib/lead-validation";
import "leaflet/dist/leaflet.css";

const cityCenters: Record<string, LatLngTuple> = {
  Tiruvallur: [13.14, 79.91],
  Chennai: [13.08, 80.27],
  Coimbatore: [11.02, 76.96],
  Tiruppur: [11.11, 77.35],
  Erode: [11.34, 77.72],
  Salem: [11.66, 78.16],
  Madurai: [9.93, 78.12],
  Trichy: [10.81, 78.69],
  Vellore: [12.92, 79.13],
};

interface LeadLocationPickerProps {
  city?: string;
  initialPin?: string;
  onConfirm: (pin: string) => void;
  onSkip: () => void;
}

export default function LeadLocationPicker({
  city,
  initialPin,
  onConfirm,
  onSkip,
}: LeadLocationPickerProps) {
  const container = useRef<HTMLDivElement>(null);
  const pinMapCenter = useRef<(() => void) | null>(null);
  const [pin, setPin] = useState(initialPin ?? "");
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let active = true;
    let map: LeafletMap | undefined;

    void import("leaflet").then((leaflet) => {
      if (!active) return;
      const saved = leadLocationPinSchema.safeParse(initialPin);
      const cityCenter = city ? cityCenters[city] : undefined;
      const center: LatLngTuple = saved.success
        ? [saved.data.latitude, saved.data.longitude]
        : cityCenter ?? [11.15, 78.45];
      map = leaflet.map(element, { scrollWheelZoom: false }).setView(
        center,
        saved.success ? 17 : cityCenter ? 12 : 7
      );
      const activeMap = map;
      const tiles = leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      });
      tiles.on("tileload", () => {
        setMapReady(true);
        setMapError(false);
      });
      tiles.on("tileerror", () => setMapError(true));
      tiles.addTo(activeMap);

      let marker: Marker | undefined;
      const rememberPin = (point: LatLng) => {
        const wrapped = activeMap.wrapLatLng(point);
        setPin(`${wrapped.lat.toFixed(6)},${wrapped.lng.toFixed(6)}`);
      };
      const placePin = (point: LatLng) => {
        if (marker) {
          marker.setLatLng(point);
        } else {
          marker = leaflet.marker(point, {
            draggable: true,
            alt: "Installation pin",
            icon: leaflet.divIcon({
              className: "",
              html: '<span class="block size-6 rounded-full border-2 border-white bg-brand-red shadow-md"></span>',
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            }),
          }).addTo(activeMap);
          const selectedMarker = marker;
          marker.on("dragend", () => rememberPin(selectedMarker.getLatLng()));
        }
        rememberPin(point);
      };
      if (saved.success) placePin(leaflet.latLng(center));
      activeMap.on("click", (event) => placePin(event.latlng));
      pinMapCenter.current = () => placePin(activeMap.getCenter());
    }).catch(() => {
      if (active) setMapError(true);
    });

    return () => {
      active = false;
      pinMapCenter.current = null;
      map?.remove();
    };
  }, [city, initialPin]);

  return (
    <div className="space-y-2 rounded-xl border border-brand-navy/15 bg-white p-2.5 dark:border-white/15 dark:bg-neutral-900">
      <p className="px-0.5 text-xs text-neutral-600 dark:text-neutral-300">
        Zoom in, then tap the installation spot or move the pin. Share only the location where you want service.
      </p>
      <div
        ref={container}
        role="region"
        aria-label="Installation location map"
        className="isolate h-48 w-full rounded-lg bg-neutral-100 sm:h-52"
      />
      {mapError && !mapReady && (
        <p role="status" className="px-0.5 text-xs text-neutral-600 dark:text-neutral-300">
          The map couldn’t load. You can skip and use your locality or pincode.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <button
          type="button"
          onClick={() => pinMapCenter.current?.()}
          disabled={!mapReady}
          className="min-h-[44px] rounded-full border border-brand-navy/20 px-3 text-brand-navy disabled:opacity-50 dark:border-white/20 dark:text-white"
        >
          Pin map center
        </button>
        <button
          type="button"
          onClick={() => onConfirm(pin)}
          disabled={!pin || !mapReady}
          className="min-h-[44px] rounded-full bg-brand-red px-3 text-white disabled:opacity-50"
        >
          Confirm pin
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[44px] rounded-full px-3 text-brand-navy underline dark:text-white"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
