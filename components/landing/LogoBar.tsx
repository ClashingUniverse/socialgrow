export default function LogoBar() {
  const logos = ['TechCrunch', 'Forbes', 'Product Hunt', 'Entrepreneur', 'Inc.', 'Wired']

  return (
    <div className="border-y border-white/[0.06] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs text-white/25 uppercase tracking-widest mb-6">
          As featured in
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {logos.map((logo) => (
            <span key={logo} className="text-white/20 font-semibold text-sm tracking-wide hover:text-white/40 transition-colors cursor-default">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
