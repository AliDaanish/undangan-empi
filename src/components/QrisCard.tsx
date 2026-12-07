import Image from "next/image";
import { wedding } from "@/config/wedding";

export default function QrisCard() {
  const { qris } = wedding.gift;
  if (!qris) {
    return (
      <p className="mt-4 text-sm text-maroon-dark/80">
        Jika berkenan memberikan tanda kasih, dapat melalui rekening di bagian Tanda Kasih.
      </p>
    );
  }
  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-gold">QRIS</p>
      <div className="relative mx-auto mt-3 h-56 w-56 overflow-hidden rounded-xl border border-gold/50 bg-white">
        <Image src={qris} alt="QRIS tanda kasih" fill sizes="224px" className="object-contain p-2" />
      </div>
      <p className="mt-3 text-xs text-maroon-dark/60">
        Screenshot gambar ini, lalu pilih scan dari galeri di aplikasi pembayaran Anda.
      </p>
    </div>
  );
}