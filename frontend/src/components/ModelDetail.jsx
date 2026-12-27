import { useState } from "react";
import { ArrowLeft, Star, StarHalf, Truck, BadgeCheck, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import "./ModelDetail.css";
import Footer from "./Footer";
import { MODELS, ProductCard } from "./Models";

const DETAIL_SPECS = {
  "speed-400": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel" },
          { label: "Front Wheel", val: "Cast aluminium 17 x 3 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 4 in" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 140mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 130mm travel" },
          { label: "Front Brakes", val: "300mm fixed disc, 4-piston radial caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, floating caliper, ABS" },
          { label: "Seat Height", val: "790 mm" },
          { label: "Wheelbase", val: "1,377 mm" },
          { label: "Fuel Capacity", val: "13 Litres" },
          { label: "Wet Weight", val: "170 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 300mm front disc",
      "LED headlamp",
      "17-inch cast alloy wheels with tubeless tyres",
      "110/70 R17 front and 150/60 R17 rear tyres",
    ],
  },
   "scrambler-400X": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel, bolt-on rear subframe" },
          { label: "Front Wheel", val: "Cast aluminium 19 x 2.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 3.5 in" },
          { label: "Front Tyre", val: "100/90-19" },
          { label: "Rear Tyre", val: "140/80-17" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 150mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 150mm travel" },
          { label: "Front Brakes", val: "320mm fixed disc, 4-piston radial caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, ByBre floating caliper, ABS" },
          { label: "Seat Height", val: "835 mm" },
          { label: "Wheelbase", val: "1,418 mm" },
          { label: "Fuel Capacity", val: "13 Litres" },
          { label: "Wet Weight", val: "179 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 320mm front disc",
      "High-mounted front mudguard",
      "Upright scrambler ergonomics with wide handlebars",
      "19-inch front / 17-inch rear cast alloy wheels",
      "100/90-19 front and 140/80-17 rear tubeless tyres",
      "Stainless steel twin-skin exhaust",
    ],
  },
  "scrambler-400xc": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel, bolt-on rear subframe" },
          { label: "Front Wheel", val: "Spoked 19 x 2.5 in" },
          { label: "Rear Wheel", val: "Spoked 17 x 3.5 in" },
          { label: "Front Tyre", val: "100/90-19" },
          { label: "Rear Tyre", val: "140/80-17" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 150mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 150mm travel" },
          { label: "Front Brakes", val: "320mm fixed disc, 4-piston radial caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, ByBre floating caliper, ABS" },
          { label: "Seat Height", val: "790 mm" },
          { label: "Wheelbase", val: "1,418 mm" },
          { label: "Fuel Capacity", val: "13 Litres" },
          { label: "Wet Weight", val: "180 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 320mm front disc",
      "High-mounted front mudguard",
      "Classic scrambler ergonomics with wide handlebars",
      "Spoked 19-inch front / 17-inch rear wheels",
      "100/90-19 front and 140/80-17 rear tubeless tyres",
      "Brushed aluminium panels with classic brown leather seat",
      "Stainless steel twin-skin exhaust",
    ],
  },
  "tracker-400": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel, bolt-on rear subframe" },
          { label: "Front Wheel", val: "Cast aluminium 19 x 2.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 3.5 in" },
          { label: "Front Tyre", val: "110/80-19" },
          { label: "Rear Tyre", val: "150/70-17" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 150mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 150mm travel" },
          { label: "Front Brakes", val: "320mm fixed disc, 4-piston radial caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, ByBre floating caliper, ABS" },
          { label: "Seat Height", val: "800 mm" },
          { label: "Wheelbase", val: "1,418 mm" },
          { label: "Fuel Capacity", val: "13 Litres" },
          { label: "Wet Weight", val: "178 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 320mm front disc",
      "High-mounted front mudguard",
      "Upright adventure ergonomics with wide handlebars",
      "19-inch front / 17-inch rear cast alloy wheels",
      "110/80-19 front and 150/70-17 rear tubeless tyres",
      "Stainless steel twin-skin exhaust",
    ],
  },
  "thruxton-400": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel" },
          { label: "Front Wheel", val: "Cast aluminium 19 x 2.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 3.5 in" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 130mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 120mm travel" },
          { label: "Front Brakes", val: "310mm fixed disc, 4-piston radial caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, floating caliper, ABS" },
          { label: "Seat Height", val: "770 mm" },
          { label: "Wheelbase", val: "1,377 mm" },
          { label: "Fuel Capacity", val: "13 Litres" },
          { label: "Wet Weight", val: "170 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 310mm front disc",
      "Bobber styling with solo floating seat and low swept-back bars",
      "19-inch front / 17-inch cast alloy wheels",
      "LED headlamp with signature daytime running light",
      "Stainless steel twin-skin exhaust",
    ],
  },
  "bonneville-t40": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel" },
          { label: "Front Wheel", val: "Cast aluminium 18 x 2.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 4 in" },
          { label: "Front Suspension", val: "41mm conventional forks, 120mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 120mm travel" },
          { label: "Front Brakes", val: "310mm fixed disc, 2-piston caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, floating caliper, ABS" },
          { label: "Seat Height", val: "790 mm" },
          { label: "Wheelbase", val: "1,395 mm" },
          { label: "Fuel Capacity", val: "14.5 Litres" },
          { label: "Wet Weight", val: "170 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 310mm front disc",
      "Classic Bonneville styling with solo bench seat and chrome accents",
      "18-inch front / 17-inch cast alloy wheels",
      "LED headlamp with signature daytime running light",
      "Stainless steel twin-skin exhaust with reverse-cone silencer",
    ],
  },
  "t4": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC single-cylinder" },
          { label: "Capacity", val: "398.15 cc" },
          { label: "Bore x Stroke", val: "89.0 mm x 64.0 mm" },
          { label: "Compression", val: "12:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless twin-skin header with steel silencer" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Hybrid spine/perimeter tubular steel" },
          { label: "Front Wheel", val: "Cast aluminium 17 x 3 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 4 in" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 140mm travel" },
          { label: "Rear Suspension", val: "Gas monoshock RSU, preload adjustable, 130mm travel" },
          { label: "Front Brakes", val: "300mm fixed disc, 4-piston radial caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, floating caliper, ABS" },
          { label: "Seat Height", val: "790 mm" },
          { label: "Wheelbase", val: "1,377 mm" },
          { label: "Fuel Capacity", val: "13 Litres" },
          { label: "Wet Weight", val: "170 kg" },
        ],
      },
    ],
    equipment: [
      "Analogue speedometer with integrated multi-function LCD screen",
      "Switchable traction control",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with 300mm front disc",
      "LED headlamp",
      "17-inch cast alloy wheels with tubeless tyres",
      "110/70 R17 front and 150/60 R17 rear tyres",
    ],
  },
  "speed-twin": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC 270° parallel twin" },
          { label: "Capacity", val: "649 cc" },
          { label: "Bore x Stroke", val: "78.0 mm x 68.0 mm" },
          { label: "Compression", val: "11.5:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless steel 2-into-2-into-1-into-2 with twin silencers" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Tubular steel cradle" },
          { label: "Front Wheel", val: "Cast aluminium 17 x 3 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 4 in" },
          { label: "Front Suspension", val: "41mm telescopic forks, 130mm travel" },
          { label: "Rear Suspension", val: "Twin gas shocks, preload adjustable, 120mm travel" },
          { label: "Front Brakes", val: "310mm fixed disc, 2-piston caliper, ABS" },
          { label: "Rear Brakes", val: "220mm fixed disc, ByBre caliper, ABS" },
          { label: "Seat Height", val: "790 mm" },
          { label: "Wheelbase", val: "1,415 mm" },
          { label: "Fuel Capacity", val: "16 Litres" },
          { label: "Wet Weight", val: "209 kg" },
        ],
      },
    ],
    equipment: [
      "Full LED lighting with cornering lights",
      "Semi-digital instrument cluster with My Triumph connectivity",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS",
      "Keyless ignition",
      "USB charging port",
      "17-inch cast alloy wheels",
      "110/70 R17 front and 150/60 R17 rear tubeless tyres",
    ],
  },
  "trident-660": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC 12-valve inline triple" },
          { label: "Capacity", val: "660 cc" },
          { label: "Bore x Stroke", val: "74.55 mm x 50.55 mm" },
          { label: "Compression", val: "11.2:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless steel 3-into-1-into-2 with twin silencers" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Steel perimeter frame with aluminium subframe" },
          { label: "Front Wheel", val: "Cast aluminium 17 x 3.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 5.5 in" },
          { label: "Front Suspension", val: "Showa 41mm upside-down forks, 140mm travel" },
          { label: "Rear Suspension", val: "Showa monoshock, preload adjustable, 134mm travel" },
          { label: "Front Brakes", val: "310mm fixed disc, 2-piston sliding caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, ByBre floating caliper, ABS" },
          { label: "Seat Height", val: "805 mm" },
          { label: "Wheelbase", val: "1,401 mm" },
          { label: "Fuel Capacity", val: "14 Litres" },
          { label: "Wet Weight", val: "188 kg" },
        ],
      },
    ],
    equipment: [
      "Full LED lighting with cornering lights",
      "TFT colour display with My Triumph connectivity",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with cornering ABS",
      "Keyless ignition",
      "USB charging port",
      "17-inch cast alloy wheels",
      "120/70 R17 front and 180/55 R17 rear tubeless tyres",
    ],
  },
  "street-triple-765": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, DOHC 12-valve inline triple" },
          { label: "Capacity", val: "765 cc" },
          { label: "Bore x Stroke", val: "78.0 mm x 59.1 mm" },
          { label: "Compression", val: "12.5:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless steel 3-into-1-into-2 with twin silencers" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Steel perimeter frame with aluminium subframe" },
          { label: "Front Wheel", val: "Cast aluminium 17 x 3.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 5.5 in" },
          { label: "Front Suspension", val: "Showa 41mm upside-down forks, 140mm travel" },
          { label: "Rear Suspension", val: "Showa monoshock, preload adjustable, 134mm travel" },
          { label: "Front Brakes", val: "310mm fixed disc, 2-piston caliper, ABS" },
          { label: "Rear Brakes", val: "230mm fixed disc, ByBre floating caliper, ABS" },
          { label: "Seat Height", val: "825 mm" },
          { label: "Wheelbase", val: "1,405 mm" },
          { label: "Fuel Capacity", val: "14 Litres" },
          { label: "Wet Weight", val: "189 kg" },
        ],
      },
    ],
    equipment: [
      "Full LED lighting with cornering lights",
      "TFT colour display with My Triumph connectivity",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS with cornering ABS",
      "Keyless ignition",
      "USB charging port",
      "17-inch cast alloy wheels",
      "120/70 R17 front and 180/55 R17 rear tubeless tyres",
    ],
  },
  "thruxton-1200": {
    detailedSpecs: [
      {
        category: "Engine & Transmission",
        items: [
          { label: "Type", val: "Liquid-cooled, 4-valve, SOHC 270° parallel twin" },
          { label: "Capacity", val: "1200 cc" },
          { label: "Bore x Stroke", val: "97.6 mm x 80.0 mm" },
          { label: "Compression", val: "11.0:1" },
          { label: "Fuel System", val: "Bosch EFI with ride-by-wire throttle" },
          { label: "Exhaust", val: "Stainless steel 2-into-2-into-1-into-2 with twin silencers" },
          { label: "Final Drive", val: "X-ring chain" },
          { label: "Clutch", val: "Wet, multi-plate, slip & assist" },
          { label: "Gearbox", val: "6-speed" },
        ],
      },
      {
        category: "Chassis & Dimensions",
        items: [
          { label: "Frame", val: "Steel cradle with aluminium subframe" },
          { label: "Front Wheel", val: "Cast aluminium 17 x 3.5 in" },
          { label: "Rear Wheel", val: "Cast aluminium 17 x 5.5 in" },
          { label: "Front Suspension", val: "43mm upside-down Big Piston forks, 120mm travel" },
          { label: "Rear Suspension", val: "Twin gas shocks, preload adjustable, 120mm travel" },
          { label: "Front Brakes", val: "310mm fixed disc, 2-piston caliper, ABS" },
          { label: "Rear Brakes", val: "220mm fixed disc, ByBre caliper, ABS" },
          { label: "Seat Height", val: "765 mm" },
          { label: "Wheelbase", val: "1,445 mm" },
          { label: "Fuel Capacity", val: "14.5 Litres" },
          { label: "Wet Weight", val: "226 kg" },
        ],
      },
    ],
    equipment: [
      "Full LED lighting",
      "Semi-digital instrument cluster with My Triumph connectivity",
      "Ride-by-wire electronic throttle",
      "Wet multi-plate slip & assist clutch",
      "Dual-channel ABS",
      "Keyless ignition",
      "Low-slung bobber ergonomics with pulled-back bars",
      "17-inch cast alloy wheels",
      "Stainless steel twin exhaust",
    ],
  },
};

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="detail-stars">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full)
          return <Star key={i} size={16} fill="currentColor" strokeWidth={0} />;
        if (i === full && half)
          return <StarHalf key={i} size={16} fill="currentColor" strokeWidth={0} />;
        return <Star key={i} size={16} className="star-empty" strokeWidth={0} />;
      })}
    </div>
  );
}

function ModelDetail({ model, onBack, onTestRide, onSelect }) {
  const detail = DETAIL_SPECS[model.id] || { detailedSpecs: [], equipment: [] };
  const images = model.images?.length ? model.images : model.image ? [model.image] : [];
  const [imgIndex, setImgIndex] = useState(0);

  const prevImage = () =>
    setImgIndex((i) => (i - 1 + images.length) % images.length);
  const nextImage = () => setImgIndex((i) => (i + 1) % images.length);

  return (
    <div className="model-detail">
      {/* Back bar */}
      <div className="model-detail__topbar">
        <button className="model-detail__back" onClick={onBack}>
          <ArrowLeft size={16} />
          All Models
        </button>
      </div>

      {/* Hero */}
      <div className="model-detail__hero">
        <div className="model-detail__image">
          {images.length > 0 && (
            <div className="model-detail__carousel">
              <div
                className="model-detail__carousel-track"
                style={{ transform: `translateX(-${imgIndex * 100}%)` }}
              >
                {images.map((src, i) => (
                  <img key={i} src={src} alt={`${model.name} ${i + 1}`} />
                ))}
              </div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="model-detail__carousel-btn model-detail__carousel-btn--prev"
                    onClick={prevImage}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="model-detail__carousel-btn model-detail__carousel-btn--next"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div className="model-detail__carousel-dots">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`model-detail__carousel-dot${i === imgIndex ? " is-active" : ""}`}
                        onClick={() => setImgIndex(i)}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="model-detail__info">
          <span className="model-detail__brand">{model.brand}</span>
          <h1 className="model-detail__title">{model.name}</h1>

          {model.rating > 0 && (
            <div className="model-detail__rating">
              <Stars rating={model.rating} />
              <span className="model-detail__rating-value">{model.rating}</span>
              <span className="model-detail__reviews">({model.reviews} reviews)</span>
            </div>
          )}

          <p className="model-detail__tag">{model.tag}</p>

          <div className="model-detail__price-row">
            <span className="model-detail__price">{model.price}</span>
            {model.mrp !== "—" && (
              <span className="model-detail__mrp">{model.mrp}</span>
            )}
            {model.discount && (
              <span className="model-detail__discount">{model.discount}</span>
            )}
          </div>
          <p className="model-detail__emi">{model.emi}</p>

          <div className="model-detail__delivery">
            <Truck size={14} />
            <span>Free test ride at your nearest showroom</span>
          </div>

          <button className="model-detail__cta" onClick={onTestRide}>
            <BadgeCheck size={15} />
            Book Test Ride
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Full Specifications */}
      {detail.detailedSpecs.length > 0 && (
      <div className="model-detail__specs">
        <h2 className="model-detail__section-title">Full Specifications</h2>
        <div className="model-detail__spec-grid">
          {detail.detailedSpecs.map((group) => (
            <div key={group.category} className="model-detail__spec-group">
              <h3>{group.category}</h3>
              <div className="model-detail__spec-items">
                {group.items.map((item) => (
                  <div key={item.label} className="model-detail__spec-item">
                    <span className="model-detail__spec-label">{item.label}</span>
                    <span className="model-detail__spec-value">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* Standard Equipment */}
      {detail.equipment.length > 0 && (
      <div className="model-detail__equipment">
        <h2 className="model-detail__section-title">Standard Equipment</h2>
        <div className="model-detail__equipment-grid">
          {detail.equipment.map((item) => (
            <div key={item} className="model-detail__equipment-item">
              <CheckCircle2 size={15} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      )}

      {detail.detailedSpecs.length === 0 && detail.equipment.length === 0 && (
        <p className="model-detail__coming-soon">
          Full specifications for this model are coming soon. Book a test ride
          to learn more.
        </p>
      )}
      <div className="related-models">
        <h2 className="related-title">You may also like</h2>
        <div className="related-grid">
          {MODELS.filter((m) => m.id !== model.id)
            .slice(0, 4)
            .map((m) => (
              <ProductCard
                key={m.id}
                model={m}
                onTestRide={onTestRide}
                onSelect={onSelect}
              />
            ))}
        </div>
      </div>
      <Footer className="model-detail__footer" />
    </div>
  );
}

export default ModelDetail;
