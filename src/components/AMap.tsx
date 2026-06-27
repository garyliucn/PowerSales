import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Customer } from '../types';

interface AMapProps {
  customers: Customer[];
}

declare global {
  interface Window {
    AMap: any;
    _AMapSecurityConfig: any;
  }
}

const AMAP_KEY = import.meta.env.VITE_AMAP_KEY?.trim() || '';
const AMAP_SECURITY_CODE = import.meta.env.VITE_AMAP_SECURITY_CODE?.trim() || '';

const MapLegend = () => (
  <div className="absolute bottom-6 left-6 z-[1000] flex flex-col gap-2">
    <div className="bg-white/95 backdrop-blur px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
      <div className="w-3 h-3 bg-[#16a34a] rounded-full shadow-sm" />
      <span className="text-xs font-bold text-slate-700">已签约客户</span>
    </div>
    <div className="bg-white/95 backdrop-blur px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
      <div className="w-3 h-3 bg-[#2563eb] rounded-full shadow-sm" />
      <span className="text-xs font-bold text-slate-700">跟进中商机</span>
    </div>
  </div>
);

const LeafletMap = ({ customers, showFallbackBanner = false, errorReason }: { customers: Customer[]; showFallbackBanner?: boolean; errorReason?: string | null }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [34.7486, 113.6654],
      zoom: 7,
      zoomControl: true,
    });

    L.tileLayer('https://wprd0{s}.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=7&ltype=11', {
      subdomains: ['1', '2', '3', '4'],
      attribution: '&copy; 高德地图',
      maxZoom: 18,
    }).addTo(map);

    customers.forEach((customer) => {
      if (!customer.lat || !customer.lng) return;

      const color = customer.isMarketActive ? '#16a34a' : '#2563eb';
      const marker = L.circleMarker([customer.lat, customer.lng], {
        radius: 8,
        fillColor: color,
        color: '#fff',
        weight: 2,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.bindPopup(`
        <div style="min-width: 180px; font-family: sans-serif;">
          <h4 style="margin: 0 0 8px; font-size: 14px; font-weight: bold;">${customer.name}</h4>
          <p style="margin: 0; font-size: 12px; color: #64748b;">${customer.industry} · ${customer.grade}级</p>
          <p style="margin: 4px 0 0; font-size: 12px; color: #64748b;">年电量: ${customer.annualConsumption}万度</p>
          <p style="margin: 8px 0 0; font-size: 11px; font-weight: bold; color: ${color};">
            ${customer.isMarketActive ? '● 已入市' : '● 跟进中'}
          </p>
        </div>
      `);
    });

    mapInstanceRef.current = map;
    requestAnimationFrame(() => map.invalidateSize());

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [customers]);

  return (
    <div className="relative w-full h-[450px] rounded-3xl border border-slate-200 overflow-hidden card-shadow bg-slate-50">
      <div ref={mapRef} className="w-full h-full min-h-[450px]" />
      {showFallbackBanner && (
        <div className="absolute top-4 left-4 right-4 z-[1000] bg-amber-50 text-amber-900 text-xs px-4 py-3 rounded-2xl border border-amber-200 shadow-sm space-y-1">
          <p className="font-bold">高德 JS API 不可用，已切换备用地图</p>
          {errorReason && <p className="text-amber-800 leading-relaxed">{errorReason}</p>}
          <p className="text-amber-700 leading-relaxed">
            修复方法：登录 <a href="https://console.amap.com/dev/key/app" target="_blank" rel="noreferrer" className="underline font-medium">高德开放平台</a> → 应用管理 → 选择 Key → 服务平台勾选「Web端(JS API)」→ 域名白名单添加 <code className="bg-amber-100 px-1 rounded">localhost</code> 和 <code className="bg-amber-100 px-1 rounded">127.0.0.1</code>
          </p>
        </div>
      )}
      <MapLegend />
    </div>
  );
};

const AmapMap = ({ customers }: { customers: Customer[] }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorReason, setErrorReason] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let loadTimer: ReturnType<typeof setTimeout> | null = null;

    const fail = (reason?: string) => {
      if (cancelled) return;
      setErrorReason(reason || '高德地图加载失败');
      setStatus('error');
    };

    const initMap = () => {
      if (cancelled || !mapRef.current || !window.AMap) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.destroy();
        mapInstanceRef.current = null;
      }

      const AMap = window.AMap;
      const map = new AMap.Map(mapRef.current, {
        zoom: 7,
        center: [113.6654, 34.7486],
        viewMode: '2D',
        resizeEnable: true,
      });

      mapInstanceRef.current = map;

      customers.forEach((customer) => {
        if (!customer.lat || !customer.lng) return;

        const marker = new AMap.Marker({
          position: [customer.lng, customer.lat],
          title: customer.name,
          map,
        });

        const infoContent = `
          <div style="padding: 12px; font-family: sans-serif; min-width: 180px;">
            <h4 style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #1e293b;">${customer.name}</h4>
            <div style="display: flex; gap: 4px; margin-bottom: 8px;">
              <span style="font-size: 10px; padding: 2px 6px; background: #eff6ff; color: #2563eb; border-radius: 4px;">${customer.industry}</span>
              <span style="font-size: 10px; padding: 2px 6px; background: #fef2f2; color: #ef4444; border-radius: 4px;">${customer.grade}级</span>
            </div>
            <p style="margin: 0; font-size: 12px; color: #64748b;">年电量: ${customer.annualConsumption}万度</p>
            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #f1f5f9;">
              <span style="font-size: 11px; font-weight: bold; color: ${customer.isMarketActive ? '#16a34a' : '#2563eb'};">
                ${customer.isMarketActive ? '● 已入市' : '● 跟进中'}
              </span>
            </div>
          </div>
        `;

        const infoWindow = new AMap.InfoWindow({
          content: infoContent,
          offset: new AMap.Pixel(0, -30),
        });

        marker.on('click', () => {
          infoWindow.open(map, marker.getPosition());
        });
      });

      map.on('complete', () => {
        if (cancelled) return;
        setStatus('ready');
        map.resize();
      });

      map.on('error', (err: any) => {
        if (err?.type === 'v_err') {
          fail('域名白名单校验失败：请在高德开放平台将该 Key 的「服务平台」设为 Web端(JS API)，并在「域名白名单」中添加 localhost 和 127.0.0.1');
        }
      });

      loadTimer = setTimeout(() => {
        const canvas = mapRef.current?.querySelector('canvas');
        if (!canvas && !cancelled) {
          fail('地图渲染超时：通常是 Key 无效、安全密钥不匹配，或未配置 localhost 白名单');
        }
      }, 8000);
    };

    window._AMapSecurityConfig = {
      securityJsCode: AMAP_SECURITY_CODE,
    };

    if (window.AMap) {
      initMap();
    } else {
      const script = document.createElement('script');
      script.src = `https://webapi.amap.com/maps?v=2.0&key=${AMAP_KEY}`;
      script.async = true;
      script.onload = () => initMap();
      script.onerror = () => fail('无法加载高德地图 SDK，请检查网络或 Key 配置');
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (loadTimer) clearTimeout(loadTimer);
      mapInstanceRef.current?.destroy();
      mapInstanceRef.current = null;
    };
  }, [customers]);

  if (status === 'error') {
    return <LeafletMap customers={customers} showFallbackBanner errorReason={errorReason} />;
  }

  return (
    <div className="relative w-full h-[450px] rounded-3xl border border-slate-200 overflow-hidden card-shadow bg-slate-50">
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-bold text-slate-500">正在初始化高德地图...</p>
          </div>
        </div>
      )}

      <div ref={mapRef} className="w-full h-full min-h-[450px]" />
      <MapLegend />
    </div>
  );
};

export const AMapComponent = ({ customers }: AMapProps) => {
  if (!AMAP_KEY) {
    return <LeafletMap customers={customers} />;
  }

  return <AmapMap customers={customers} />;
};
