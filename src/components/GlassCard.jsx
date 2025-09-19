const GlassCard = ({ children, className = "" }) => {
  return (
    <div
      className={`glass-card relative bg-white/10 backdrop-blur-md border border-white/20 
                  rounded-2xl p-6 shadow-lg overflow-hidden ${className}`}
    >
      {/* Glint overlay */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
        <div className="glint" />
      </div>

      {children}
    </div>
  )
}


export default GlassCard
