type AmbientShapesProps = {
  variant?: 'hero' | 'section';
};

const AmbientShapes = ({ variant = 'section' }: AmbientShapesProps) => {
  if (variant === 'hero') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-24 -left-16 w-[28rem] h-[28rem] rounded-full bg-[#bdb4de]/45 blur-3xl animate-float" />
        <div className="absolute top-[20%] -right-20 w-[32rem] h-[32rem] rounded-full bg-[#9f93c9]/35 blur-3xl animate-float-delayed" />
        <div className="absolute -bottom-10 left-[20%] w-72 h-72 rounded-full bg-[#cfc8e8]/50 blur-3xl animate-float-slow" />

        <div className="absolute top-[18%] left-[42%] w-24 h-24 rounded-full border border-[#b7add8]/70 bg-[#e8e4f4]/40 animate-float" />
        <div className="absolute top-[58%] left-[8%] w-16 h-16 rounded-2xl border border-[#b7add8]/60 bg-white/50 rotate-12 animate-float-delayed" />
        <div className="absolute bottom-[22%] right-[38%] w-10 h-10 rounded-full bg-[#7b6faf]/25 animate-float-slow" />
        <div className="absolute top-[12%] right-[28%] w-3 h-3 rounded-full bg-[#7b6faf]/50" />
        <div className="absolute top-[30%] left-[4%] w-2 h-2 rounded-full bg-[#9f93c9]/70" />
        <div className="absolute bottom-[30%] right-[8%] w-20 h-20 rounded-full border-2 border-dashed border-[#b7add8]/50 animate-spin-slow" />
        <div className="absolute top-[48%] right-[18%] w-14 h-14 rounded-xl border border-[#c4bce0] bg-[#f3f0fa]/80 -rotate-6 shadow-[0_8px_30px_rgba(123,111,175,0.12)] animate-float" />

        <div className="hidden lg:block absolute top-1/2 right-[6%] -translate-y-1/2 w-[26rem] h-[26rem] rounded-full border border-[#cfc8e8]/80" />
        <div className="hidden lg:block absolute top-1/2 right-[4%] -translate-y-1/2 w-[30rem] h-[30rem] rounded-full border border-[#ddd6ec]/50" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -top-20 right-0 w-64 h-64 rounded-full bg-[#c4bce0]/25 blur-3xl" />
      <div className="absolute bottom-0 -left-10 w-48 h-48 rounded-full bg-[#b8aed8]/20 blur-3xl" />
      <div className="absolute top-1/3 left-[5%] w-12 h-12 rounded-full border border-[#cfc8e8]/80" />
      <div className="absolute bottom-1/4 right-[8%] w-8 h-8 rounded-lg rotate-12 bg-[#ece9f6]/90 border border-[#ddd6ec]" />
    </div>
  );
};

export default AmbientShapes;
