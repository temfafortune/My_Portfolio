'use client';

export default function WaveBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 mesh-backdrop" />
      <div className="absolute inset-0 wave-lines" />
      <div className="absolute -left-20 top-10 h-56 w-[420px] rounded-full bg-[radial-gradient(circle,rgba(177,140,255,0.35),transparent_70%)] blur-3xl" />
      <div className="absolute right-0 top-1/3 h-64 w-[480px] rounded-full bg-[radial-gradient(circle,rgba(177,140,255,0.28),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-48 w-96 rounded-full bg-[radial-gradient(circle,rgba(177,140,255,0.25),transparent_70%)] blur-3xl" />
    </div>
  );
}
