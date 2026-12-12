import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { Building2, CheckCircle2, Clock, Crosshair, ExternalLink, MapPin } from 'lucide-react';
import type { ProjectItem, SiteConfig } from '../types';

const BUILD_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';
let cachedRuntimeMapsKey: string | null = BUILD_MAPS_API_KEY || null;

interface MapSitePin {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  lat: number;
  lng: number;
  kind: 'hq' | 'concluded' | 'ongoing';
  progressPercent?: number;
  project?: ProjectItem;
}

interface SiteMapSectionProps {
  siteConfig: SiteConfig;
  projects: ProjectItem[];
  compact?: boolean;
  focusedProject?: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
}

function MapCameraController({
  target,
  onResetComplete,
}: {
  target: { lat: number; lng: number; zoom: number } | null;
  onResetComplete: () => void;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !target) return;
    map.panTo({ lat: target.lat, lng: target.lng });
    map.setZoom(target.zoom);
    onResetComplete();
  }, [map, target, onResetComplete]);

  return null;
}

type MarkerInstance = ReturnType<typeof useAdvancedMarkerRef>[1];

function SiteMarker({
  site,
  isSelected,
  onSelect,
  onInspectProject,
}: {
  site: MapSitePin;
  isSelected: boolean;
  onSelect: (site: MapSitePin, marker: MarkerInstance) => void;
  onInspectProject: (project: ProjectItem) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const pinStyle =
    site.kind === 'hq'
      ? { background: '#0C3B82', borderColor: '#061E46', glyphColor: '#F5B400' }
      : site.kind === 'concluded'
        ? { background: '#15803D', borderColor: '#14532D', glyphColor: '#FFFFFF' }
        : { background: '#F5B400', borderColor: '#B45309', glyphColor: '#08295E' };

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: site.lat, lng: site.lng }}
        title={site.title}
        zIndex={isSelected ? 1000 : site.kind === 'hq' ? 500 : 100}
        onClick={() => onSelect(site, marker)}
      >
        <Pin
          background={pinStyle.background}
          borderColor={pinStyle.borderColor}
          glyphColor={pinStyle.glyphColor}
          scale={isSelected ? 1.25 : 1.05}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={280}
          onCloseClick={() => onSelect(site, null)}
        >
          <div className="p-1 space-y-2 text-slate-900">
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <span
                className={
                  site.kind === 'hq'
                    ? 'text-[#0C3B82]'
                    : site.kind === 'concluded'
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                }
              >
                {site.kind === 'hq'
                  ? 'Company HQ'
                  : site.kind === 'concluded'
                    ? 'Concluded Project'
                    : 'Ongoing Site'}
              </span>
              {site.progressPercent !== undefined && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{site.progressPercent}%</span>
                </>
              )}
            </div>
            <p className="font-bold text-sm text-[#08295E] leading-snug">{site.title}</p>
            <p className="text-xs text-slate-600">{site.location}</p>
            <p className="font-mono text-xs text-slate-500 tabular-nums">
              {site.lat.toFixed(4)}, {site.lng.toFixed(4)}
            </p>
            <div className="flex items-center gap-2 pt-1">
              {site.project && (
                <button
                  type="button"
                  onClick={() => onInspectProject(site.project!)}
                  className="px-3 py-1.5 rounded-md bg-[#08295E] text-white text-xs font-semibold hover:bg-[#0C3B82] cursor-pointer"
                >
                  View Details
                </button>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C3B82] hover:underline"
              >
                Google Maps
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function InteractiveMapCanvas({
  sites,
  selectedId,
  cameraTarget,
  onClearCameraTarget,
  onSelectSite,
  onInspectProject,
  defaultCenter,
}: {
  sites: MapSitePin[];
  selectedId: string | null;
  cameraTarget: { lat: number; lng: number; zoom: number } | null;
  onClearCameraTarget: () => void;
  onSelectSite: (site: MapSitePin | null) => void;
  onInspectProject: (project: ProjectItem) => void;
  defaultCenter: { lat: number; lng: number };
}) {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 p-6 text-center space-y-2">
        <MapPin className="w-8 h-8 text-[#0C3B82]" />
        <p className="font-display font-bold text-[#08295E]">
          Map Display Temporarily Unavailable
        </p>
        <p className="text-xs text-slate-600 max-w-sm">
          Select any site from the directory beside this panel to view coordinates or open directions in Google Maps.
        </p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={defaultCenter}
      defaultZoom={6}
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <MapCameraController
        target={cameraTarget}
        onResetComplete={onClearCameraTarget}
      />
      {sites.map((site) => (
        <SiteMarker
          key={site.id}
          site={site}
          isSelected={selectedId === site.id}
          onSelect={(clicked, marker) => {
            onSelectSite(marker ? clicked : null);
          }}
          onInspectProject={onInspectProject}
        />
      ))}
    </GoogleMap>
  );
}

export function SiteMapSection({
  siteConfig,
  projects,
  compact = false,
  focusedProject = null,
  onSelectProject,
}: SiteMapSectionProps) {
  const [mapsApiKey, setMapsApiKey] = useState<string>(cachedRuntimeMapsKey || '');
  const [keyResolved, setKeyResolved] = useState<boolean>(cachedRuntimeMapsKey !== null);
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'concluded'>('all');
  const [selectedId, setSelectedId] = useState<string | null>(
    focusedProject ? focusedProject.id : null
  );
  const [cameraTarget, setCameraTarget] = useState<{
    lat: number;
    lng: number;
    zoom: number;
  } | null>(
    focusedProject
      ? { lat: focusedProject.lat, lng: focusedProject.lng, zoom: 13 }
      : null
  );

  useEffect(() => {
    if (cachedRuntimeMapsKey !== null) {
      setMapsApiKey(cachedRuntimeMapsKey);
      setKeyResolved(true);
      return;
    }

    let cancelled = false;
    fetch('/api/public-config')
      .then((res) => (res.ok ? res.json() : { googleMapsApiKey: '' }))
      .then((data: { googleMapsApiKey?: string }) => {
        if (cancelled) return;
        const resolved = typeof data?.googleMapsApiKey === 'string' ? data.googleMapsApiKey : '';
        cachedRuntimeMapsKey = resolved;
        setMapsApiKey(resolved);
        setKeyResolved(true);
      })
      .catch(() => {
        if (cancelled) return;
        cachedRuntimeMapsKey = '';
        setKeyResolved(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (focusedProject) {
      setSelectedId(focusedProject.id);
      setCameraTarget({
        lat: focusedProject.lat,
        lng: focusedProject.lng,
        zoom: 13,
      });
    }
  }, [focusedProject]);

  const allSites = useMemo<MapSitePin[]>(() => {
    const hqPin: MapSitePin = {
      id: 'hq-main',
      title: `${siteConfig.companyName} (HQ)`,
      subtitle: 'Corporate Headquarters',
      location: siteConfig.hqAddress,
      lat: siteConfig.hqLat,
      lng: siteConfig.hqLng,
      kind: 'hq',
    };

    const projectPins: MapSitePin[] = projects
      .filter((p) => (filter === 'all' ? true : p.status === filter))
      .map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.sector,
        location: p.location,
        lat: p.lat,
        lng: p.lng,
        kind: p.status,
        progressPercent: p.progressPercent,
        project: p,
      }));

    return [hqPin, ...projectPins];
  }, [siteConfig, projects, filter]);

  const defaultCenter = useMemo(
    () => ({
      lat: focusedProject?.lat ?? siteConfig.hqLat ?? 7.4,
      lng: focusedProject?.lng ?? siteConfig.hqLng ?? 5.2,
    }),
    [focusedProject, siteConfig.hqLat, siteConfig.hqLng]
  );

  const handleFocusSite = useCallback((site: MapSitePin) => {
    setSelectedId(site.id);
    setCameraTarget({ lat: site.lat, lng: site.lng, zoom: 13 });
  }, []);

  const handleResetOverview = useCallback(() => {
    setSelectedId(null);
    setCameraTarget({ lat: siteConfig.hqLat, lng: siteConfig.hqLng, zoom: 6 });
  }, [siteConfig.hqLat, siteConfig.hqLng]);

  const clearTarget = useCallback(() => setCameraTarget(null), []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="px-4 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-full sm:w-auto self-start">
          {[
            { id: 'all' as const, label: `All Sites (${projects.length + 1})` },
            {
              id: 'ongoing' as const,
              label: `Ongoing (${projects.filter((p) => p.status === 'ongoing').length})`,
            },
            {
              id: 'concluded' as const,
              label: `Concluded (${projects.filter((p) => p.status === 'concluded').length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`flex-1 sm:flex-initial text-center px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-[#08295E] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0C3B82]" aria-hidden="true" />
            Headquarters
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F5B400]" aria-hidden="true" />
            Ongoing Site
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-700" aria-hidden="true" />
            Concluded Site
          </span>
          <button
            type="button"
            onClick={handleResetOverview}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C3B82] hover:text-[#08295E] cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5" />
            Reset View
          </button>
        </div>
      </div>

      {/* Split Map + Site Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 divide-y divide-slate-100 overflow-y-auto ${
            compact ? 'max-h-[240px] lg:max-h-[420px]' : 'max-h-[260px] lg:max-h-[580px]'
          }`}
        >
          {allSites.map((site) => {
            const active = selectedId === site.id;
            return (
              <div
                key={site.id}
                onClick={() => handleFocusSite(site)}
                className={`group p-4 cursor-pointer transition-all duration-200 ${
                  active
                    ? 'bg-blue-50/90 translate-x-0.5'
                    : 'hover:bg-[#0F172A] hover:pl-5'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                      site.kind === 'hq'
                        ? 'text-[#0C3B82] group-hover:text-[#F5B400]'
                        : site.kind === 'concluded'
                          ? 'text-emerald-700 group-hover:text-emerald-400'
                          : 'text-amber-700 group-hover:text-[#F5B400]'
                    }`}
                  >
                    {site.kind === 'hq' ? (
                      <Building2 className="w-3.5 h-3.5" />
                    ) : site.kind === 'concluded' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {site.kind === 'hq'
                      ? 'Company HQ'
                      : site.kind === 'concluded'
                        ? 'Concluded'
                        : 'Ongoing'}
                  </span>
                  <span className="font-mono text-xs text-slate-400 group-hover:text-slate-300 tabular-nums">
                    {site.lat.toFixed(2)}, {site.lng.toFixed(2)}
                  </span>
                </div>
                <p
                  className={`font-display text-sm font-bold leading-snug transition-colors ${
                    active ? 'text-[#08295E]' : 'text-[#08295E] group-hover:text-white'
                  }`}
                >
                  {site.title}
                </p>
                <p
                  className={`text-xs mt-0.5 truncate transition-colors ${
                    active ? 'text-slate-600' : 'text-slate-600 group-hover:text-slate-300'
                  }`}
                >
                  {site.location}
                </p>
                {site.project && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(site.project!);
                    }}
                    className={`mt-2 text-xs font-semibold hover:underline cursor-pointer transition-colors ${
                      active ? 'text-[#0C3B82]' : 'text-[#0C3B82] group-hover:text-[#F5B400]'
                    }`}
                  >
                    Inspect Project Specs
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div
          className={`lg:col-span-8 relative ${
            compact ? 'h-[340px] sm:h-[420px]' : 'h-[380px] sm:h-[460px] lg:h-[580px]'
          }`}
        >
          {!keyResolved ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 p-6 text-center space-y-2">
              <MapPin className="w-8 h-8 text-[#0C3B82]" />
              <p className="font-display font-bold text-[#08295E]">
                Loading Interactive Site Map...
              </p>
              <p className="text-xs text-slate-600 max-w-sm">
                Connecting live map tiles and construction site markers.
              </p>
            </div>
          ) : mapsApiKey ? (
            <APIProvider apiKey={mapsApiKey} libraries={['marker']} language="en" region="NG">
              <InteractiveMapCanvas
                sites={allSites}
                selectedId={selectedId}
                cameraTarget={cameraTarget}
                onClearCameraTarget={clearTarget}
                onSelectSite={(s) => setSelectedId(s ? s.id : null)}
                onInspectProject={onSelectProject}
                defaultCenter={defaultCenter}
              />
            </APIProvider>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 p-6 text-center space-y-2">
              <MapPin className="w-8 h-8 text-[#0C3B82]" />
              <p className="font-display font-bold text-[#08295E]">
                Google Maps API Key Not Configured
              </p>
              <p className="text-xs text-slate-600 max-w-sm">
                Configure VITE_GOOGLE_MAPS_API_KEY in environment secrets to enable the interactive map canvas.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
