"use client";

import { useState } from "react";

// 1. Data Produk & Nominal Khusus Masing-masing Game/Layanan
const GAMES = [
  {
    id: "mlbb",
    name: "Mobile Legends",
    publisher: "Moonton",
    category: "Mobile Game",
    image: "/images/mlbb.jpeg.jpeg",
    needsServer: true,
    nominals: [
      { id: "ml-wdp1", name: "1x Weekly Diamond Pass", price: 28000, category: "Weekly Diamond Pass" },
      { id: "ml-wdp2", name: "2x Weekly Diamond Pass", price: 56000, category: "Weekly Diamond Pass" },
      { id: "ml-wdp3", name: "3x Weekly Diamond Pass", price: 84000, category: "Weekly Diamond Pass" },
      { id: "ml-wdp4", name: "4x Weekly Diamond Pass", price: 112000, category: "Weekly Diamond Pass" },
      { id: "ml-wdp5", name: "5x Weekly Diamond Pass", price: 140000, category: "Weekly Diamond Pass" },
      { id: "ml-tp", name: "Twilight Pass", price: 150000, category: "Weekly Diamond Pass" },
      { id: "ml3", name: "3 Diamonds", price: 1200, category: "Diamond Reguler" },
      { id: "ml5", name: "5 Diamonds", price: 1500, category: "Diamond Reguler" },
      { id: "ml12", name: "12 Diamonds", price: 3500, category: "Diamond Reguler" },
      { id: "ml19", name: "19 Diamonds", price: 5500, category: "Diamond Reguler" },
      { id: "ml28", name: "28 Diamonds", price: 8000, category: "Diamond Reguler" },
      { id: "ml44", name: "44 Diamonds", price: 12500, category: "Diamond Reguler" },
      { id: "ml59", name: "59 Diamonds", price: 16500, category: "Diamond Reguler" },
      { id: "ml85", name: "85 Diamonds", price: 23000, category: "Diamond Reguler" },
      { id: "ml86", name: "86 Diamonds", price: 24000, category: "Diamond Reguler" },
      { id: "ml112", name: "112 Diamonds", price: 31000, category: "Diamond Reguler" },
      { id: "ml144", name: "144 Diamonds", price: 40000, category: "Diamond Reguler" },
      { id: "ml170", name: "170 Diamonds", price: 46000, category: "Diamond Reguler" },
      { id: "ml240", name: "240 Diamonds", price: 65000, category: "Diamond Reguler" },
      { id: "ml257", name: "257 Diamonds", price: 70000, category: "Diamond Reguler" },
      { id: "ml296", name: "296 Diamonds", price: 79000, category: "Diamond Reguler" },
      { id: "ml344", name: "344 Diamonds", price: 95000, category: "Diamond Reguler" },
      { id: "ml408", name: "408 Diamonds", price: 110000, category: "Diamond Reguler" },
      { id: "ml514", name: "514 Diamonds", price: 140000, category: "Diamond Reguler" },
      { id: "ml568", name: "568 Diamonds", price: 150000, category: "Diamond Reguler" },
      { id: "ml706", name: "706 Diamonds", price: 190000, category: "Diamond Reguler" },
      { id: "ml875", name: "875 Diamonds", price: 230000, category: "Diamond Reguler" },
      { id: "ml1050", name: "1050 Diamonds", price: 280000, category: "Diamond Reguler" },
      { id: "ml1220", name: "1220 Diamonds", price: 325000, category: "Diamond Reguler" },
      { id: "ml1412", name: "1412 Diamonds", price: 375000, category: "Diamond Reguler" },
      { id: "ml2010", name: "2010 Diamonds", price: 510000, category: "Diamond Reguler" },
      { id: "ml2195", name: "2195 Diamonds", price: 570000, category: "Diamond Reguler" },
      { id: "ml3688", name: "3688 Diamonds", price: 950000, category: "Diamond Reguler" },
      { id: "ml4830", name: "4830 Diamonds", price: 1200000, category: "Diamond Reguler" },
      { id: "ml5532", name: "5532 Diamonds", price: 1400000, category: "Diamond Reguler" },
      { id: "ml9288", name: "9288 Diamonds", price: 2350000, category: "Diamond Reguler" },
    ],
  },
  {
    id: "ff",
    name: "Free Fire",
    publisher: "Garena",
    category: "Mobile Game",
    image: "/images/FFIMAGE.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "ff-mingguan", name: "Mingguan (Weekly)", price: 33000, category: "Membership" },
      { id: "ff-bulanan", name: "Bulanan (Monthly)", price: 150000, category: "Membership" },
      { id: "ff-5", name: "5 Diamond", price: 1000, category: "Diamond Reguler" },
      { id: "ff-12", name: "12 Diamond", price: 2000, category: "Diamond Reguler" },
      { id: "ff-50", name: "50 Diamond", price: 8000, category: "Diamond Reguler" },
      { id: "ff-70", name: "70 Diamond", price: 10000, category: "Diamond Reguler" },
      { id: "ff-140", name: "140 Diamond", price: 20000, category: "Diamond Reguler" },
      { id: "ff-355", name: "355 Diamond", price: 50000, category: "Diamond Reguler" },
      { id: "ff-720", name: "720 Diamond", price: 100000, category: "Diamond Reguler" },
      { id: "ff-1450", name: "1.450 Diamond", price: 200000, category: "Diamond Reguler" },
      { id: "ff-2180", name: "2.180 Diamond", price: 300000, category: "Diamond Reguler" },
      { id: "ff-3640", name: "3.640 Diamond", price: 500000, category: "Diamond Reguler" },
    ],
  },
  {
    id: "ffmax",
    name: "Free Fire MAX",
    publisher: "Garena",
    category: "Mobile Game",
    image: "/images/FFMAX.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "ffmax-weekly", name: "Weekly Membership (Mingguan)", price: 33000, category: "Membership" },
      { id: "ffmax-monthly", name: "Monthly Membership (Bulanan)", price: 150000, category: "Membership" },
      { id: "ffmax-5", name: "5 Diamonds", price: 1000, category: "Diamond Reguler" },
      { id: "ffmax-12", name: "12 Diamonds", price: 2000, category: "Diamond Reguler" },
      { id: "ffmax-50", name: "50 Diamonds", price: 8000, category: "Diamond Reguler" },
      { id: "ffmax-70", name: "70 Diamonds", price: 10000, category: "Diamond Reguler" },
      { id: "ffmax-140", name: "140 Diamonds", price: 20000, category: "Diamond Reguler" },
      { id: "ffmax-355", name: "355 Diamonds", price: 50000, category: "Diamond Reguler" },
      { id: "ffmax-720", name: "720 Diamonds", price: 100000, category: "Diamond Reguler" },
      { id: "ffmax-1450", name: "1.450 Diamonds", price: 200000, category: "Diamond Reguler" },
      { id: "ffmax-2180", name: "2.180 Diamonds", price: 300000, category: "Diamond Reguler" },
      { id: "ffmax-3640", name: "3.640 Diamonds", price: 500000, category: "Diamond Reguler" },
    ],
  },
  {
    id: "pubg",
    name: "PUBG Mobile",
    publisher: "Tencent Games",
    category: "Mobile Game",
    image: "/images/PUBG.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "pubg-60", name: "60 UC", price: 16243, category: "UC Reguler" },
      { id: "pubg-120", name: "120 UC", price: 32485, category: "UC Reguler" },
      { id: "pubg-180", name: "180 UC", price: 48728, category: "UC Reguler" },
      { id: "pubg-240", name: "240 UC", price: 64971, category: "UC Reguler" },
      { id: "pubg-325", name: "300 + 25 Bonus UC", price: 81951, category: "UC Reguler" },
      { id: "pubg-385", name: "360 + 25 Bonus UC", price: 98194, category: "UC Reguler" },
      { id: "pubg-445", name: "420 + 25 Bonus UC", price: 114436, category: "UC Reguler" },
      { id: "pubg-505", name: "480 + 25 Bonus UC", price: 130678, category: "UC Reguler" },
      { id: "pubg-565", name: "540 + 25 Bonus UC", price: 146921, category: "UC Reguler" },
      { id: "pubg-660", name: "600 + 60 Bonus UC", price: 164086, category: "UC Reguler" },
      { id: "pubg-720", name: "660 + 60 Bonus UC", price: 180329, category: "UC Reguler" },
      { id: "pubg-780", name: "720 + 60 Bonus UC", price: 196571, category: "UC Reguler" },
      { id: "pubg-840", name: "780 + 60 Bonus UC", price: 212814, category: "UC Reguler" },
      { id: "pubg-900", name: "840 + 60 Bonus UC", price: 229055, category: "UC Reguler" },
      { id: "pubg-985", name: "900 + 85 Bonus UC", price: 246036, category: "UC Reguler" },
      { id: "pubg-1105", name: "1020 + 85 Bonus UC", price: 278521, category: "UC Reguler" },
      { id: "pubg-1165", name: "1080 + 85 Bonus UC", price: 294764, category: "UC Reguler" },
      { id: "pubg-1320", name: "1200 + 120 Bonus UC", price: 328172, category: "UC Reguler" },
      { id: "pubg-1440", name: "1320 + 120 Bonus UC", price: 360656, category: "UC Reguler" },
      { id: "pubg-1500", name: "1380 + 120 Bonus UC", price: 376899, category: "UC Reguler" },
      { id: "pubg-1800", name: "1500 + 300 Bonus UC", price: 410492, category: "UC Reguler" },
      { id: "pubg-1920", name: "1620 + 300 Bonus UC", price: 442976, category: "UC Reguler" },
      { id: "pubg-1980", name: "1680 + 300 Bonus UC", price: 459218, category: "UC Reguler" },
      { id: "pubg-2125", name: "1800 + 325 Bonus UC", price: 492442, category: "UC Reguler" },
      { id: "pubg-2460", name: "2100 + 360 Bonus UC", price: 574577, category: "UC Reguler" },
      { id: "pubg-2785", name: "2400 + 385 Bonus UC", price: 656528, category: "UC Reguler" },
      { id: "pubg-3120", name: "2700 + 420 Bonus UC", price: 738663, category: "UC Reguler" },
      { id: "pubg-3850", name: "3000 + 850 Bonus UC", price: 821167, category: "UC Reguler" },
      { id: "pubg-4030", name: "3180 + 850 Bonus UC", price: 869894, category: "UC Reguler" },
      { id: "pubg-4175", name: "3300 + 875 Bonus UC", price: 903117, category: "UC Reguler" },
      { id: "pubg-4510", name: "3600 + 910 Bonus UC", price: 985252, category: "UC Reguler" },
      { id: "pubg-4835", name: "3900 + 935 Bonus UC", price: 1067203, category: "UC Reguler" },
      { id: "pubg-5170", name: "4200 + 970 Bonus UC", price: 1149338, category: "UC Reguler" },
      { id: "pubg-5650", name: "4500 + 1150 Bonus UC", price: 1231657, category: "UC Reguler" },
      { id: "pubg-5975", name: "4800 + 1175 Bonus UC", price: 1313609, category: "UC Reguler" },
      { id: "pubg-6310", name: "5100 + 1210 Bonus UC", price: 1395743, category: "UC Reguler" },
      { id: "pubg-6635", name: "5400 + 1235 Bonus UC", price: 1477694, category: "UC Reguler" },
      { id: "pubg-6970", name: "5700 + 1270 Bonus UC", price: 1559828, category: "UC Reguler" },
      { id: "pubg-8100", name: "6000 + 2100 Bonus UC", price: 1642518, category: "UC Reguler" },
      { id: "pubg-16200", name: "12000 + 4200 Bonus UC", price: 3285035, category: "UC Reguler" },
      { id: "pubg-24300", name: "18000 + 6300 Bonus UC", price: 4927552, category: "UC Reguler" },
      { id: "pubg-32400", name: "24000 + 8400 Bonus UC", price: 6570069, category: "UC Reguler" },
      { id: "pubg-48600", name: "36000 + 12600 Bonus UC", price: 9855103, category: "UC Reguler" },
      { id: "pubg-64800", name: "48000 + 16800 Bonus UC", price: 13140137, category: "UC Reguler" },
    ],
  },
  {
    id: "genshin",
    name: "Genshin Impact",
    publisher: "HoYoverse",
    category: "PC & Mobile",
    image: "/images/GENSHIN.JPG.jpg",
    needsServer: true,
    nominals: [
      { id: "gi-60", name: "60 Genesis Crystals", price: 15410, category: "Genesis Crystals" },
      { id: "gi-330", name: "330 Genesis Crystals (300+30 Bonus)", price: 77783, category: "Genesis Crystals" },
      { id: "gi-1090", name: "1090 Genesis Crystals (980+110 Bonus)", price: 233712, category: "Genesis Crystals" },
      { id: "gi-2240", name: "2240 Genesis Crystals (1980+260 Bonus)", price: 467607, category: "Genesis Crystals" },
      { id: "gi-3880", name: "3880 Genesis Crystals (3280+600 Bonus)", price: 779469, category: "Genesis Crystals" },
      { id: "gi-8080", name: "8080 Genesis Crystals (6480+1600 Bonus)", price: 1559119, category: "Genesis Crystals" },
      { id: "gi-11960", name: "11960 Genesis Crystals (9760 + 2200 Bonus)", price: 2338587, category: "Genesis Crystals" },
    ],
  },
  {
    id: "hok",
    name: "Honor of Kings",
    publisher: "Level Infinite",
    category: "Mobile Game",
    image: "/images/HONOROFKING.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "hok-weekly-card", name: "Weekly Card", price: 17838, category: "Membership" },
      { id: "hok-weekly-card-plus", name: "Weekly Card Plus", price: 53494, category: "Membership" },
      { id: "hok-8", name: "8 Tokens", price: 1779, category: "Tokens" },
      { id: "hok-16", name: "16 Tokens", price: 3282, category: "Tokens" },
      { id: "hok-80", name: "80 Tokens", price: 15967, category: "Tokens" },
      { id: "hok-240", name: "240 Tokens", price: 48314, category: "Tokens" },
      { id: "hok-400", name: "400 Tokens", price: 80563, category: "Tokens" },
      { id: "hok-560", name: "560 Tokens", price: 113354, category: "Tokens" },
      { id: "hok-800", name: "800 + 30 Tokens", price: 162639, category: "Tokens" },
      { id: "hok-1200", name: "1200 + 45 Tokens", price: 242220, category: "Tokens" },
      { id: "hok-2400", name: "2400 + 108 Tokens", price: 483934, category: "Tokens" },
      { id: "hok-4000", name: "4000 + 180 Tokens", price: 797923, category: "Tokens" },
      { id: "hok-8000", name: "8000 + 360 Tokens", price: 1637577, category: "Tokens" },
    ],
  },
  {
    id: "codm",
    name: "Call of Duty Mobile",
    publisher: "Garena",
    category: "Mobile Game",
    image: "/images/CALLOFDUTY.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "cod-31", name: "31 CP", price: 4705, category: "CP Reguler" },
      { id: "cod-63", name: "63 CP", price: 9409, category: "CP Reguler" },
      { id: "cod-106", name: "106 CP", price: 19443, category: "CP Reguler" },
      { id: "cod-112", name: "112 CP", price: 21833, category: "CP Reguler" },
      { id: "cod-128", name: "128 CP", price: 23207, category: "CP Reguler" },
      { id: "cod-165", name: "165 CP", price: 28226, category: "CP Reguler" },
      { id: "cod-264", name: "264 CP", price: 42340, category: "CP Reguler" },
      { id: "cod-278", name: "278 CP", price: 45340, category: "CP Reguler" },
      { id: "cod-320", name: "320 CP", price: 47043, category: "CP Reguler" },
      { id: "cod-331", name: "331 CP", price: 51749, category: "CP Reguler" },
      { id: "cod-390", name: "390 CP", price: 61157, category: "CP Reguler" },
      { id: "cod-443", name: "443 CP", price: 65860, category: "CP Reguler" },
      { id: "cod-528", name: "528 CP", price: 79974, category: "CP Reguler" },
      { id: "cod-581", name: "581 CP", price: 94086, category: "CP Reguler" },
      { id: "cod-640", name: "640 CP", price: 97216, category: "CP Reguler" },
      { id: "cod-693", name: "693 CP", price: 103496, category: "CP Reguler" },
      { id: "cod-800", name: "800 CP", price: 113008, category: "CP Reguler" },
      { id: "cod-859", name: "859 CP", price: 126993, category: "CP Reguler" },
      { id: "cod-1024", name: "1024 CP", price: 150513, category: "CP Reguler" },
      { id: "cod-1056", name: "1056 CP", price: 155219, category: "CP Reguler" },
      { id: "cod-1288", name: "1288 CP", price: 188122, category: "CP Reguler" },
      { id: "cod-1584", name: "1584 CP", price: 221028, category: "CP Reguler" },
      { id: "cod-1675", name: "1675 CP", price: 235140, category: "CP Reguler" },
      { id: "cod-2059", name: "2059 CP", price: 282133, category: "CP Reguler" },
      { id: "cod-2067", name: "2067 CP", price: 291567, category: "CP Reguler" },
      { id: "cod-2640", name: "2640 CP", price: 385653, category: "CP Reguler" },
      { id: "cod-2750", name: "2750 CP", price: 385602, category: "CP Reguler" },
      { id: "cod-4013", name: "4013 CP", price: 564290, category: "CP Reguler" },
      { id: "cod-5280", name: "5280 CP", price: 728892, category: "CP Reguler" },
      { id: "cod-10560", name: "10560 CP", price: 1340097, category: "CP Reguler" },
      { id: "cod-15312", name: "15312 CP", price: 1911204, category: "CP Reguler" },
      { id: "cod-26400", name: "26400 CP", price: 3344607, category: "CP Reguler" },
      { id: "cod-38280", name: "38280 CP", price: 4748310, category: "CP Reguler" },
      { id: "cod-52800", name: "52800 CP", price: 6689215, category: "CP Reguler" },
      { id: "cod-76560", name: "76560 CP", price: 9496621, category: "CP Reguler" },
    ],
  },
  {
    id: "pb",
    name: "Point Blank",
    publisher: "Zepetto",
    category: "PC & Mobile",
    image: "/images/POINTBLANK.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "pb-1200", name: "1.200 PB Cash", price: 9456, category: "PB Cash" },
      { id: "pb-2400", name: "2.400 PB Cash", price: 18913, category: "PB Cash" },
      { id: "pb-6000", name: "6.000 PB Cash", price: 47282, category: "PB Cash" },
      { id: "pb-7200", name: "7.200 PB Cash", price: 55898, category: "PB Cash" },
      { id: "pb-12000", name: "12.000 PB Cash", price: 93163, category: "PB Cash" },
      { id: "pb-24000", name: "24.000 PB Cash", price: 186325, category: "PB Cash" },
      { id: "pb-30000", name: "30.000 PB Cash", price: 305424, category: "PB Cash" },
      { id: "pb-36000", name: "36.000 PB Cash", price: 279488, category: "PB Cash" },
      { id: "pb-60000", name: "60.000 PB Cash", price: 465813, category: "PB Cash" },
    ],
  },
  {
    id: "roblox",
    name: "Roblox",
    publisher: "Roblox Corp",
    category: "PC & Mobile",
    image: "/images/ROBLOX.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "rbx-80", name: "80 ROBUX", price: 16199, category: "Via Username" },
      { id: "rbx-160", name: "160 ROBUX", price: 32397, category: "Via Username" },
      { id: "rbx-240", name: "240 ROBUX", price: 48596, category: "Via Username" },
      { id: "rbx-320", name: "320 ROBUX", price: 64794, category: "Via Username" },
      { id: "rbx-400", name: "400 ROBUX", price: 81646, category: "Via Username" },
      { id: "rbx-640", name: "640 ROBUX", price: 130242, category: "Via Username" },
      { id: "rbx-800", name: "800 ROBUX", price: 163457, category: "Via Username" },
      { id: "rbx-880", name: "880 ROBUX", price: 179655, category: "Via Username" },
      { id: "rbx-960", name: "960 ROBUX", price: 195854, category: "Via Username" },
      { id: "rbx-1040", name: "1040 ROBUX", price: 212053, category: "Via Username" },
      { id: "rbx-1120", name: "1120 ROBUX", price: 228251, category: "Via Username" },
      { id: "rbx-1200", name: "1200 Robux", price: 237567, category: "Via Username" },
      { id: "rbx-1700", name: "1700 ROBUX", price: 327078, category: "Via Username" },
      { id: "rbx-3400", name: "3400 ROBUX", price: 654156, category: "Via Username" },
      { id: "rbx-500-hmt", name: "500 Robux", price: 81432, category: "Via Username - Hemat" },
      { id: "rbx-1000-hmt", name: "1000 Robux", price: 162540, category: "Via Username - Hemat" },
      { id: "rbx-1500-hmt", name: "1500 Robux", price: 241484, category: "Via Username - Hemat" },
      { id: "rbx-2000-hmt", name: "2000 Robux", price: 324540, category: "Via Username - Hemat" },
      { id: "rbx-3000-hmt", name: "3000 Robux", price: 483129, category: "Via Username - Hemat" },
      { id: "rbx-4000-hmt", name: "4000 Robux", price: 644494, category: "Via Username - Hemat" },
    ],
  },
  {
    id: "valorant",
    name: "Valorant",
    publisher: "Riot Games",
    category: "PC & Mobile",
    image: "/images/VALORANT.JPG.jpg",
    needsServer: false,
    nominals: [
      { id: "val-475", name: "Valorant ID 475 Points", price: 106285, category: "Valorant Points" },
      { id: "val-950", name: "Valorant ID 950 Points", price: 109805, category: "Valorant Points" },
      { id: "val-1000", name: "Valorant ID 1000 Points", price: 109870, category: "Valorant Points" },
      { id: "val-1350", name: "Valorant ID 1350 Points", price: 142042, category: "Valorant Points" },
      { id: "val-1475", name: "Valorant ID 1475 Points", price: 164692, category: "Valorant Points" },
      { id: "val-2000", name: "Valorant ID 2000 Points", price: 271183, category: "Valorant Points" },
      { id: "val-2050", name: "Valorant ID 2050 Points", price: 219531, category: "Valorant Points" },
      { id: "val-2525", name: "Valorant ID 2525 Points", price: 274625, category: "Valorant Points" },
      { id: "val-3050", name: "Valorant ID 3050 Points", price: 329465, category: "Valorant Points" },
      { id: "val-3650", name: "Valorant ID 3650 Points", price: 381460, category: "Valorant Points" },
      { id: "val-4100", name: "Valorant ID 4100 Points", price: 436366, category: "Valorant Points" },
      { id: "val-4125", name: "Valorant ID 4125 Points", price: 436366, category: "Valorant Points" },
      { id: "val-4650", name: "Valorant ID 4650 Points", price: 491517, category: "Valorant Points" },
      { id: "val-5350", name: "Valorant ID 5350 Points", price: 548156, category: "Valorant Points" },
      { id: "val-5700", name: "Valorant ID 5700 Points", price: 601283, category: "Valorant Points" },
      { id: "val-5825", name: "Valorant ID 5825 Points", price: 603370, category: "Valorant Points" },
      { id: "val-6350", name: "Valorant ID 6350 Points", price: 657666, category: "Valorant Points" },
      { id: "val-7300", name: "Valorant ID 7300 Points", price: 762778, category: "Valorant Points" },
      { id: "val-7400", name: "Valorant ID 7400 Points", price: 767440, category: "Valorant Points" },
      { id: "val-8990", name: "Valorant ID 8990 Points", price: 929202, category: "Valorant Points" },
    ],
  },
  {
    id: "pulsa-dan-data",
    name: "Pulsa & Paket Data",
    publisher: "All Operator",
    category: "Pulsa & Data",
    image: "/images/pulsa.jpeg.jpeg",
    needsServer: false,
    nominals: [
      // Pulsa reguler — berlaku semua operator
      { id: "p5", name: "Pulsa 5.000", price: 6500, type: "pulsa" },
      { id: "p10", name: "Pulsa 10.000", price: 11500, type: "pulsa" },
      { id: "p15", name: "Pulsa 15.000", price: 16500, type: "pulsa" },
      { id: "p20", name: "Pulsa 20.000", price: 21200, type: "pulsa" },
      { id: "p25", name: "Pulsa 25.000", price: 26500, type: "pulsa" },
      { id: "p30", name: "Pulsa 30.000", price: 31500, type: "pulsa" },
      { id: "p50", name: "Pulsa 50.000", price: 51000, type: "pulsa" },
      { id: "p75", name: "Pulsa 75.000", price: 76000, type: "pulsa" },
      { id: "p100", name: "Pulsa 100.000", price: 100500, type: "pulsa" },

      // Kuota — per provider, difilter otomatis sesuai nomor yang diketik
      { id: "kt-1gb-1h", name: "Telkomsel 1GB / 1 Hari", price: 15000, type: "kuota", provider: "telkomsel" },
      { id: "kt-2gb-3h", name: "Telkomsel 2GB / 3 Hari", price: 25000, type: "kuota", provider: "telkomsel" },
      { id: "kt-5gb-7h", name: "Telkomsel 5GB / 7 Hari", price: 45000, type: "kuota", provider: "telkomsel" },
      { id: "kt-10gb-30h", name: "Telkomsel 10GB / 30 Hari", price: 65000, type: "kuota", provider: "telkomsel" },
      { id: "kt-15gb-30h", name: "Telkomsel 15GB / 30 Hari", price: 80000, type: "kuota", provider: "telkomsel" },
      { id: "kt-25gb-30h", name: "Telkomsel 25GB / 30 Hari", price: 100000, type: "kuota", provider: "telkomsel" },

      { id: "ki-1gb-2h", name: "Indosat Freedom 1GB / 2 Hari", price: 6000, type: "kuota", provider: "indosat" },
      { id: "ki-1_5gb-3h", name: "Indosat Freedom 1.5GB / 3 Hari", price: 8500, type: "kuota", provider: "indosat" },
      { id: "ki-2_5gb-5h", name: "Indosat Freedom 2.5GB / 5 Hari", price: 13250, type: "kuota", provider: "indosat" },
      { id: "ki-5gb-5h", name: "Indosat Freedom 5GB / 5 Hari", price: 18000, type: "kuota", provider: "indosat" },
      { id: "ki-50gb-30h", name: "Indosat Freedom 50GB / 30 Hari", price: 100000, type: "kuota", provider: "indosat" },
      { id: "ki-70gb-30h", name: "Indosat Freedom 70GB / 30 Hari", price: 140000, type: "kuota", provider: "indosat" },

      { id: "kx-1gb-1h", name: "XL 1GB / 1 Hari", price: 10000, type: "kuota", provider: "xl" },
      { id: "kx-2gb-3h", name: "XL 2GB / 3 Hari", price: 20000, type: "kuota", provider: "xl" },
      { id: "kx-5gb-7h", name: "XL 5GB / 7 Hari", price: 35000, type: "kuota", provider: "xl" },
      { id: "kx-10gb-30h", name: "XL 10GB / 30 Hari", price: 55000, type: "kuota", provider: "xl" },
      { id: "kx-20gb-30h", name: "XL 20GB / 30 Hari", price: 85000, type: "kuota", provider: "xl" },

      { id: "k3-1gb-1h", name: "Tri 1GB / 1 Hari", price: 5000, type: "kuota", provider: "tri" },
      { id: "k3-2gb-3h", name: "Tri 2GB / 3 Hari", price: 12000, type: "kuota", provider: "tri" },
      { id: "k3-5gb-7h", name: "Tri 5GB / 7 Hari", price: 25000, type: "kuota", provider: "tri" },
      { id: "k3-10gb-30h", name: "Tri 10GB / 30 Hari", price: 40000, type: "kuota", provider: "tri" },
      { id: "k3-20gb-30h", name: "Tri 20GB / 30 Hari", price: 65000, type: "kuota", provider: "tri" },

      { id: "ks-1gb-1h", name: "Smartfren 1GB / 1 Hari", price: 5000, type: "kuota", provider: "smartfren" },
      { id: "ks-3gb-3h", name: "Smartfren 3GB / 3 Hari", price: 12000, type: "kuota", provider: "smartfren" },
      { id: "ks-6gb-7h", name: "Smartfren 6GB / 7 Hari", price: 22000, type: "kuota", provider: "smartfren" },
      { id: "ks-12gb-30h", name: "Smartfren 12GB / 30 Hari", price: 40000, type: "kuota", provider: "smartfren" },
      { id: "ks-25gb-30h", name: "Smartfren 25GB / 30 Hari", price: 65000, type: "kuota", provider: "smartfren" },
    ],
  },
  {
    id: "pln",
    name: "Token PLN / Listrik",
    publisher: "PT PLN (Persero)",
    category: "Tagihan PPOB",
    image: "/images/PLN.JPG.jpeg",
    needsServer: false,
    nominals: [
      { id: "pln5", name: "PLN 5.000", price: 6975 },
      { id: "pln10", name: "PLN 10.000", price: 11975 },
      { id: "pln15", name: "PLN 15.000", price: 16975 },
      { id: "pln20", name: "PLN 20.000", price: 21720 },
      { id: "pln25", name: "PLN 25.000", price: 26995 },
      { id: "pln50", name: "PLN 50.000", price: 51920 },
      { id: "pln100", name: "PLN 100.000", price: 101945 },
      { id: "pln200", name: "PLN 200.000", price: 201935 },
      { id: "pln500", name: "PLN 500.000", price: 501935 },
      { id: "pln1000", name: "PLN 1.000.000", price: 1001955 },
    ],
  },
];

const PAYMENT_METHODS = [
  { id: "dana", name: "DANA", type: "E-Wallet", icon: "/images/dana.jpeg", fee: 1000, url: "https://link.dana.id" },
  { id: "gopay", name: "GoPay", type: "E-Wallet", icon: "/images/gopay.jpeg", fee: 1500, url: "https://gopay.co.id" },
  { id: "ovo", name: "OVO", type: "E-Wallet", icon: "/images/ovo.jpeg", fee: 1500, url: "https://ovo.id" },
  { id: "bca", name: "BCA", type: "Bank Transfer", icon: "/images/bca.jpeg", fee: 4000, url: "https://www.klikbca.com" },
  { id: "mandiri", name: "Mandiri", type: "Bank Transfer", icon: "/images/mandiri.jpeg", fee: 4000, url: "https://www.bankmandiri.co.id" },
  { id: "bni", name: "BNI", type: "Bank Transfer", icon: "/images/bni.jpeg", fee: 4000, url: "https://www.bni.co.id" },
];

// Helper untuk deteksi provider berdasarkan 4 digit pertama nomor HP
const getProviderLogo = (number: string) => {
  if (!number || number.length < 4) return null;

  const prefix = number.slice(0, 4);

  // Telkomsel
  if (["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"].includes(prefix)) {
    return "/images/telkomsel.jpeg.jpeg";
  }
  // Indosat
  if (["0814", "0815", "0816", "0855", "0856", "0857", "0858"].includes(prefix)) {
    return "/images/indosat.png.png";
  }
  // XL
  if (["0817", "0818", "0819", "0859", "0877", "0878"].includes(prefix)) {
    return "/images/xl-axis.jpeg.jpeg";
  }
  // Tri (3)
  if (["0895", "0896", "0897", "0898", "0899"].includes(prefix)) {
    return "/images/tri.jpeg.jpeg";
  }
  // Smartfren
  if (["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"].includes(prefix)) {
    return "/images/smartfren.jpeg.jpeg";
  }

  return null;
};

// Sama seperti getProviderLogo, tapi mengembalikan key provider (dipakai buat filter kuota)
const getProviderKey = (number: string) => {
  if (!number || number.length < 4) return null;
  const prefix = number.slice(0, 4);

  if (["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"].includes(prefix)) return "telkomsel";
  if (["0814", "0815", "0816", "0855", "0856", "0857", "0858"].includes(prefix)) return "indosat";
  if (["0817", "0818", "0819", "0859", "0877", "0878"].includes(prefix)) return "xl";
  if (["0895", "0896", "0897", "0898", "0899"].includes(prefix)) return "tri";
  if (["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"].includes(prefix)) return "smartfren";

  return null;
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedGame, setSelectedGame] = useState<any>(null);

  // State Form
  const [userId, setUserId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [selectedNominal, setSelectedNominal] = useState<any>(null);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [waNumber, setWaNumber] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<"pulsa" | "kuota">("pulsa");

  const categories = ["Semua", "Mobile Game", "PC & Mobile", "Pulsa & Data", "Tagihan PPOB"];

  const filteredGames = GAMES.filter((game) => {
    const searchLower = search ? search.toLowerCase() : "";
    const matchesName = game.name?.toLowerCase().includes(searchLower) || false;
    const matchesPublisher = game.publisher?.toLowerCase().includes(searchLower) || false;

    const matchesSearch = matchesName || matchesPublisher;
    const matchesCategory = selectedCategory === "Semua" || game.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleOrder = () => {
    if (!userId) return alert("Mohon isi ID / Nomor HP tujuan!");
    if (!selectedNominal) return alert("Mohon pilih nominal item!");
    if (!selectedPayment) return alert("Mohon pilih metode pembayaran!");
    if (!waNumber) return alert("Mohon masukkan No WhatsApp kamu!");

    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen relative isolate bg-[#F6F5EF] text-[#2F3B27] font-sans pb-16 overflow-hidden">
      {/* Background Gradient Blur ala referensi (pink-oranye soft, disesuaikan biar nyatu sama tema hijau) */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-full bg-gradient-to-l from-pink-300 via-orange-200 to-transparent opacity-70 blur-[80px]" />
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-gradient-to-br from-pink-400 via-orange-300 to-transparent rounded-full blur-[100px] opacity-60" />
        <div className="absolute -bottom-20 -right-10 w-[550px] h-[550px] bg-gradient-to-tr from-orange-300 via-pink-300 to-transparent rounded-full blur-[100px] opacity-60" />

        {/* Definisi gradient cube, dipakai bareng oleh semua instance - warna dipekatkan sesuai request terakhir */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbb6c2" />
              <stop offset="100%" stopColor="#f4839c" />
            </linearGradient>
            <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef6f8f" />
              <stop offset="100%" stopColor="#d94574" />
            </linearGradient>
            <linearGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7a06b" />
              <stop offset="100%" stopColor="#ee7d4a" />
            </linearGradient>
          </defs>
        </svg>

        {/* --- 3 Cube di KANAN --- */}
        <svg className="absolute top-20 right-10 w-32 sm:w-48 opacity-95 rotate-6" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 170,60 100,100 30,60" fill="url(#cubeTop)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="30,60 100,100 100,180 30,140" fill="url(#cubeLeft)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="100,100 170,60 170,140 100,180" fill="url(#cubeRight)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>

        <svg className="absolute top-1/2 right-24 w-20 sm:w-28 opacity-80 -rotate-12" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 170,60 100,100 30,60" fill="url(#cubeTop)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="30,60 100,100 100,180 30,140" fill="url(#cubeLeft)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="100,100 170,60 170,140 100,180" fill="url(#cubeRight)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>

        <svg className="absolute bottom-24 right-4 w-16 sm:w-24 opacity-70 rotate-12" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 170,60 100,100 30,60" fill="url(#cubeTop)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="30,60 100,100 100,180 30,140" fill="url(#cubeLeft)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="100,100 170,60 170,140 100,180" fill="url(#cubeRight)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>

        {/* --- 3 Cube di KIRI --- */}
        <svg className="absolute top-32 left-6 w-16 sm:w-24 opacity-65 -rotate-6" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 170,60 100,100 30,60" fill="url(#cubeTop)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="30,60 100,100 100,180 30,140" fill="url(#cubeLeft)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="100,100 170,60 170,140 100,180" fill="url(#cubeRight)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>

        <svg className="absolute top-1/2 -left-4 w-20 sm:w-32 opacity-60 rotate-12" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 170,60 100,100 30,60" fill="url(#cubeTop)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="30,60 100,100 100,180 30,140" fill="url(#cubeLeft)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="100,100 170,60 170,140 100,180" fill="url(#cubeRight)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>

        <svg className="absolute bottom-16 left-12 w-14 sm:w-20 opacity-55 -rotate-12" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,20 170,60 100,100 30,60" fill="url(#cubeTop)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="30,60 100,100 100,180 30,140" fill="url(#cubeLeft)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
          <polygon points="100,100 170,60 170,140 100,180" fill="url(#cubeRight)" stroke="#7a2540" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>
      </div>

      {/* Dekorasi Samping - hanya tampil di layar besar biar konten utama nggak sempit */}
      <img
        src="/images/sl-left.jpeg"
        alt=""
        className="hidden xl:block fixed left-2 bottom-0 h-[85vh] object-contain pointer-events-none select-none z-0"
      />
      <img
        src="/images/waifu-right.jpeg"
        alt=""
        className="hidden xl:block fixed right-2 bottom-0 h-[85vh] object-contain pointer-events-none select-none z-0"
      />

      {/* Navbar */}
      <header className="bg-[#6B8E4E] sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => {
              setSelectedGame(null);
              setIsSuccess(false);
            }}
          >
            <span className="text-xl sm:text-2xl font-black text-white tracking-wide drop-shadow-sm">
              MIDSTORE
            </span>
          </div>
          <div className="relative">
            <input
              type="text"
              placeholder="Cari game, pulsa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/95 border-2 border-white text-[#2F3B27] placeholder:text-[#8FA080] rounded-full px-4 py-1.5 text-sm focus:outline-none focus:border-[#EFEEE5] w-40 sm:w-64 transition shadow-inner"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {!selectedGame ? (
          <>
            {/* Banner Promo */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#E8EDDD] via-[#F1EFE3] to-[#EFEEE5] rounded-2xl p-6 sm:p-10 mb-8 border border-[#8FA875]/30 shadow-2xl">
              <div className="relative z-10">
                <span className="bg-[#7DA05C]/20 text-[#6B8E4E] text-xs font-semibold px-3 py-1 rounded-full border border-[#8FA875]/40 mb-3 inline-block">
                  PROMO SPESIAL ⚡
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold mb-2 text-[#2F3B27]">
                  Top Up Game & Isi Pulsa / Kuota Murah
                </h1>
                <p className="text-[#5B6B52] text-sm sm:text-base max-w-xl">
                  Layanan otomatis 24 jam. Beli Diamond, Kuota Internet, hingga Token PLN dalam sekali klik!
                </p>
              </div>
            </div>

            {/* Filter Kategori */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition ${
                    selectedCategory === cat
                      ? "bg-[#6B8E4E] text-white shadow-lg shadow-[#6B8E4E]/20"
                      : "bg-white text-[#5C7A42] border-2 border-[#8FA875] hover:text-[#2F3B27] hover:border-[#6B8E4E]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* List Game Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 sm:gap-6">
              {filteredGames.map((game) => (
                <div
                  key={game.id}
                  onClick={() => {
                    setSelectedGame(game);
                    setSelectedNominal(null);
                    setSelectedPayment(null);
                    setIsSuccess(false);
                  }}
                  className="bg-white border-2 border-[#2F3B27]/15 rounded-xl overflow-hidden shadow-md hover:border-[#6B8E4E] hover:shadow-lg hover:shadow-[#6B8E4E]/20 hover:-translate-y-1 transition duration-200 group cursor-pointer flex flex-col justify-between"
                >
                  <div className="h-32 sm:h-36 overflow-hidden relative">
                    <img
                      src={game.image}
                      alt={game.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-2 left-2 bg-[#F6F5EF]/80 text-[10px] text-[#5C7A42] font-semibold px-2 py-0.5 rounded backdrop-blur border border-[#DCE3D3]">
                      {game.category}
                    </span>
                  </div>
                  <div className="p-3 bg-white">
                    <h3 className="font-bold text-xs sm:text-sm text-[#3A4A32] truncate">{game.name}</h3>
                    <p className="text-[10px] text-[#7C8B71] mt-0.5 truncate">{game.publisher}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : isSuccess ? (
          /* Struk / Status Rincian Pembayaran */
          <div className="max-w-md mx-auto bg-white border border-[#DCE3D3] rounded-2xl p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-3xl mx-auto border border-green-500/30">
              ✓
            </div>
            <h2 className="text-2xl font-bold">Instruksi Pembayaran</h2>
            <p className="text-xs text-[#7C8B71]">
              Transfer ke <span className="font-bold text-[#2F3B27]">{selectedPayment?.name}</span> sebesar:
            </p>
            <p className="text-3xl font-black text-[#5C7A42]">
              Rp {selectedNominal?.price.toLocaleString("id-ID")}
            </p>
            <div className="bg-[#EFEEE5] p-4 rounded-xl text-left text-xs space-y-2 border border-[#C9D4BC]">
              <p><span className="text-[#7C8B71]">Layanan:</span> {selectedGame.name}</p>
              <p><span className="text-[#7C8B71]">Nominal Item:</span> {selectedNominal.name}</p>
              <p><span className="text-[#7C8B71]">Tujuan ID/No:</span> {userId} {zoneId ? `(${zoneId})` : ""}</p>
              <p><span className="text-[#7C8B71]">Metode Bayar:</span> {selectedPayment.name}</p>
              <p><span className="text-[#7C8B71]">No. WhatsApp:</span> {waNumber}</p>
            </div>
            <button
              onClick={() => {
                setSelectedGame(null);
                setIsSuccess(false);
              }}
              className="w-full py-3 bg-[#6B8E4E] hover:bg-[#7DA05C] text-[#2F3B27] font-bold rounded-xl transition"
            >
              Kembali ke Beranda
            </button>
          </div>
        ) : (
          /* Form Top Up Detail */
          <div className="max-w-4xl mx-auto space-y-6">
            <button
              onClick={() => setSelectedGame(null)}
              className="text-xs text-[#7C8B71] hover:text-[#2F3B27] flex items-center gap-1 mb-2"
            >
              ← Kembali
            </button>

            {/* Header Informasi Game / Layanan */}
            <div className="bg-white border border-[#DCE3D3] rounded-2xl p-4 sm:p-6 flex items-center gap-4">
              <img
                src={selectedGame.image}
                alt={selectedGame.name}
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border-[3px] border-[#8FA875]"
              />
              <div>
                <span className="text-[10px] text-[#5C7A42] font-bold bg-[#7DA05C]/10 px-2 py-0.5 rounded border border-[#8FA875]/30">
                  {selectedGame.category}
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-[#2F3B27] mt-1">
                  {selectedGame.name}
                </h1>
                <p className="text-xs text-[#7C8B71]">{selectedGame.publisher}</p>
              </div>
            </div>

            {/* Step 1: Input ID / Nomor HP */}
            <div className="bg-white border border-[#DCE3D3] rounded-2xl p-4 sm:p-6 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#6B8E4E] text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h2 className="font-bold text-sm sm:text-base">
                  {selectedGame.id === "pulsa-dan-data"
                    ? "Masukkan Nomor HP"
                    : selectedGame.id === "pln"
                    ? "Masukkan Nomor Meter / ID Pelanggan"
                    : "Masukkan ID Game"}
                </h2>
              </div>

              {/* Form Input Khusus Pulsa/Data vs Game Biasa */}
              {selectedGame.id === "pulsa-dan-data" ? (
                <div className="relative flex items-center">
                  {/* Logo Provider Otomatis Terdeteksi */}
                  {getProviderLogo(userId) && (
                    <div className="absolute left-3 w-8 h-8 rounded-full overflow-hidden border border-[#C9D4BC] bg-[#F6F5EF] flex items-center justify-center">
                      <img
                        src={getProviderLogo(userId)!}
                        alt="Provider Logo"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <input
                    type="tel"
                    placeholder="Contoh: 08813315293"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className={`w-full bg-[#F6F5EF] border border-[#DCE3D3] rounded-xl py-3 text-sm focus:outline-none focus:border-[#6B8E4E] transition ${
                      getProviderLogo(userId) ? "pl-14 pr-10" : "px-4"
                    }`}
                  />
                  {userId && (
                    <button
                      onClick={() => setUserId("")}
                      className="absolute right-3 text-[#8FA080] hover:text-[#2F3B27] font-bold text-sm"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder={
                      selectedGame.id === "pln"
                        ? "Nomor Meter / ID Pelanggan"
                        : "User ID"
                    }
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="bg-[#F6F5EF] border border-[#DCE3D3] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B8E4E]"
                  />
                  {selectedGame.needsServer && (
                    <input
                      type="text"
                      placeholder="Zone ID / Server"
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="bg-[#F6F5EF] border border-[#DCE3D3] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6B8E4E]"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Step 2: Pilih Nominal Produk */}
            <div className="bg-white border border-[#DCE3D3] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#6B8E4E] text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h2 className="font-bold text-sm sm:text-base">Pilih Nominal Item</h2>
              </div>

              {/* Tab Khusus Produk Pulsa & Kuota */}
              {selectedGame.id === "pulsa-dan-data" && (
                <div className="flex border-b border-[#DCE3D3] mb-4">
                  <button
                    onClick={() => setActiveTab("pulsa")}
                    className={`pb-2 px-4 text-xs sm:text-sm font-bold border-b-2 transition ${
                      activeTab === "pulsa"
                        ? "border-[#6B8E4E] text-[#5C7A42]"
                        : "border-transparent text-[#7C8B71] hover:text-[#2F3B27]"
                    }`}
                  >
                    Pulsa Reguler
                  </button>
                  <button
                    onClick={() => setActiveTab("kuota")}
                    className={`pb-2 px-4 text-xs sm:text-sm font-bold border-b-2 transition ${
                      activeTab === "kuota"
                        ? "border-[#6B8E4E] text-[#5C7A42]"
                        : "border-transparent text-[#7C8B71] hover:text-[#2F3B27]"
                    }`}
                  >
                    Paket Data / Kuota
                  </button>
                </div>
              )}

              {/* Pesan kalau tab Kuota tapi provider belum kedeteksi dari nomor HP */}
              {selectedGame.id === "pulsa-dan-data" &&
                activeTab === "kuota" &&
                !getProviderKey(userId) && (
                  <p className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2 mb-3">
                    Masukkan nomor HP yang valid dulu di Step 1 supaya paket kuota sesuai provider bisa muncul.
                  </p>
                )}

              {/* Grid Pilihan Nominal */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {selectedGame.nominals
                  .filter((item: any) => {
                    if (selectedGame.id !== "pulsa-dan-data") return true;
                    if (item.type !== activeTab) return false;
                    if (activeTab === "kuota") return item.provider === getProviderKey(userId);
                    return true;
                  })
                  .map((item: any) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedNominal(item)}
                      className={`p-3 sm:p-4 rounded-xl border text-left flex flex-col justify-between transition ${
                        selectedNominal?.id === item.id
                          ? "bg-[#6B8E4E]/10 border-[#6B8E4E] text-[#2F3B27] shadow-lg shadow-[#6B8E4E]/10"
                          : "bg-[#F6F5EF] border-[#DCE3D3] text-[#5B6B52] hover:border-[#C9D4BC]"
                      }`}
                    >
                      <span className="text-xs font-semibold block truncate">
                        {item.name}
                      </span>
                      <span className="text-sm font-black text-[#5C7A42] mt-2 block">
                        Rp {item.price.toLocaleString("id-ID")}
                      </span>
                    </button>
                  ))}
              </div>
            </div>

            {/* Step 3: Pilih Metode Pembayaran */}
            <div className="bg-white border border-[#DCE3D3] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#6B8E4E] text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h2 className="font-bold text-sm sm:text-base">Metode Pembayaran</h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PAYMENT_METHODS.map((pay) => {
                  const basePrice = selectedNominal ? selectedNominal.price : 0;
                  const totalPrice = basePrice + pay.fee;

                  return (
                    <button
                      key={pay.id}
                      onClick={() => setSelectedPayment({ ...pay, finalPrice: totalPrice })}
                      className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition ${
                        selectedPayment?.id === pay.id
                          ? "bg-amber-600/10 border-amber-500 text-[#2F3B27] shadow-md shadow-amber-500/10"
                          : "bg-[#F6F5EF] border-[#DCE3D3] text-[#5B6B52] hover:border-[#C9D4BC]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg p-1 border border-[#DCE3D3] flex items-center justify-center overflow-hidden flex-shrink-0">
                          <img src={pay.icon} alt={pay.name} className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-bold">{pay.name}</p>
                          <p className="text-[10px] text-[#8FA080]">{pay.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs sm:text-sm font-black text-amber-400">
                          Rp {totalPrice.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Nomor WhatsApp & Checkout */}
            <div className="bg-white border border-[#DCE3D3] rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#6B8E4E] text-xs font-bold flex items-center justify-center">
                  4
                </span>
                <h2 className="font-bold text-sm sm:text-base">Nomor WhatsApp</h2>
              </div>
              <input
                type="tel"
                placeholder="Contoh: 08123456789"
                value={waNumber}
                onChange={(e) => setWaNumber(e.target.value)}
                className="w-full bg-[#F6F5EF] border border-[#DCE3D3] rounded-xl p-3 text-[#2F3B27] text-sm"
              />
              <button
                onClick={handleOrder}
                className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 rounded-xl font-bold text-[#2F3B27] shadow-lg hover:opacity-90 transition"
              >
                BAYAR SEKARANG
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}