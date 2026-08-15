"use client";

import { useState } from "react";
import Image from "next/image";
import { pulsaDataProduct, Operator, Nominal } from "@/lib/pulsaProviders";

export default function PulsaPage() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [activeOperator, setActiveOperator] = useState<Operator | null>(null);
  const [selectedNominal, setSelectedNominal] = useState<Nominal | null>(null);
  const [activeTab, setActiveTab] = useState<"pulsa" | "kuota">("pulsa");
  const [selectedPayment, setSelectedPayment] = useState<string>("");
  const [waNumber, setWaNumber] = useState("");

  // Handler Deteksi Otomatis Provider
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);

    if (value.length >= 4) {
      const prefix = value.slice(0, 4);
      const found = pulsaDataProduct.operators.find((op) =>
        op.prefixes.includes(prefix)
      );
      setActiveOperator(found || null);
    } else {
      setActiveOperator(null);
      setSelectedNominal(null);
    }
  };

  const filteredNominals = activeOperator
    ? activeOperator.nominals.filter((item) => item.type === activeTab)
    : [];

  return (
    <div className="min-h-screen bg-[#080c14] text-white p-4 md:p-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* KIRI: BANNER PRODUK */}
        <div className="md:col-span-1">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-4 sticky top-6 shadow-xl">
            <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-slate-800 mb-4 border border-slate-700">
              {/* Logo Otomatis Berubah Ikut Provider yang Kedetect */}
              <Image
                src={activeOperator ? activeOperator.image : "/images/pulsa.jpeg"}
                alt="Pulsa & Paket Data"
                fill
                className="object-cover"
              />
            </div>
            <h1 className="text-xl font-bold text-white">Pulsa & Paket Data</h1>
            <p className="text-xs text-slate-400 mt-1">
              {activeOperator
                ? `Operator Terdeteksi: ${activeOperator.name}`
                : "Masukkan nomor HP untuk memilih paket pulsa atau data."}
            </p>
          </div>
        </div>

        {/* KANAN: FORM MATCHING DENGAN DESAIN STORE KAMU */}
        <div className="md:col-span-2 space-y-6">
          
          {/* STEP 1: MASUKKAN NOMOR HP */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h2 className="text-base font-bold text-white mb-3 flex items-center gap-2">
              <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              Masukkan Data Account / Nomor Tujuan
            </h2>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">
                Nomor Handphone
              </label>
              <div className="relative flex items-center">
                <input
                  type="number"
                  value={phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Contoh: 08123456789"
                  className="w-full bg-[#080c14] border border-slate-700 rounded-xl p-3.5 pr-12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium"
                />
                {activeOperator && (
                  <div className="absolute right-3 bg-white/10 p-1 rounded-lg">
                    <img
                      src={activeOperator.image}
                      alt={activeOperator.name}
                      className="w-6 h-6 object-contain"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* STEP 2: PILIH NOMINAL PULSA / DATA */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              Pilih Nominal Pulsa & Paket Data
            </h2>

            {/* TAB SWITCHER: PULSA vs KUOTA */}
            <div className="flex bg-[#080c14] p-1 rounded-xl mb-4 border border-slate-800">
              <button
                onClick={() => {
                  setActiveTab("pulsa");
                  setSelectedNominal(null);
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition ${
                  activeTab === "pulsa"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Pulsa Reguler
              </button>
              <button
                onClick={() => {
                  setActiveTab("kuota");
                  setSelectedNominal(null);
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition ${
                  activeTab === "kuota"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Paket Data / Kuota
              </button>
            </div>

            {/* GRID NOMINAL/PAKET */}
            {activeOperator ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredNominals.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedNominal(item)}
                    className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                      selectedNominal?.id === item.id
                        ? "border-blue-500 bg-blue-950/30 ring-1 ring-blue-500"
                        : "border-slate-800 bg-[#080c14]/50 hover:border-slate-700"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-bold text-xs text-white">{item.name}</span>
                        {item.tag && (
                          <span className="text-[9px] bg-red-500/20 text-red-400 font-bold px-1.5 py-0.5 rounded border border-red-500/30">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-[11px] text-slate-400 mt-1">{item.description}</p>
                      )}
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-800/80 flex justify-between items-center">
                      <span className="text-[10px] text-slate-500">
                        {item.period ? `Masa aktif ${item.period}` : activeOperator.name}
                      </span>
                      <span className="text-xs font-bold text-blue-400">
                        Rp {item.price.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl bg-[#080c14]/30">
                {phoneNumber.length < 4
                  ? "Masukkan minimal 4 digit nomor HP pada langkah 1"
                  : "Provider tidak dikenali"}
              </div>
            )}
          </div>

          {/* STEP 3: METODE PEMBAYARAN */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h2 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
              Pilih Metode Pembayaran
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "qris", name: "QRIS (All Payment)", sub: "Instant Auto" },
                { id: "gopay", name: "GoPay", sub: "E-Wallet" },
                { id: "dana", name: "DANA", sub: "E-Wallet" },
                { id: "ovo", name: "OVO", sub: "E-Wallet" },
                { id: "shopeepay", name: "ShopeePay", sub: "E-Wallet" },
                { id: "bca", name: "BCA Virtual Account", sub: "Bank Transfer" },
              ].map((pay) => (
                <button
                  key={pay.id}
                  onClick={() => setSelectedPayment(pay.id)}
                  className={`p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                    selectedPayment === pay.id
                      ? "border-blue-500 bg-blue-950/30 ring-1 ring-blue-500"
                      : "border-slate-800 bg-[#080c14]/50 hover:border-slate-700"
                  }`}
                >
                  <div className="w-3 h-3 rounded-full border border-slate-600 flex items-center justify-center">
                    {selectedPayment === pay.id && (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{pay.name}</div>
                    <div className="text-[10px] text-slate-500">{pay.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 4: KONFIRMASI WHATSAPP */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">4</span>
              Konfirmasi Nomor WhatsApp
            </h2>
            <input
              type="number"
              value={waNumber}
              onChange={(e) => setWaNumber(e.target.value)}
              placeholder="Masukkan Nomor WhatsApp (08xxxxxxxxx)"
              className="w-full bg-[#080c14] border border-slate-700 rounded-xl p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium"
            />
            
            <button
              disabled={!phoneNumber || !selectedNominal || !selectedPayment}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 font-bold py-3.5 rounded-xl shadow-lg transition text-sm flex items-center justify-center gap-2"
            >
              Beli Sekarang ⚡
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}