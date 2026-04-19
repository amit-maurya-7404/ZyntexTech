'use client'

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Animated Gradient Orbs */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-primary/20 rounded-full mix-blend-screen filter blur-3xl opacity-70 animate-floatUp" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 -right-40 w-80 h-80 bg-secondary/20 rounded-full mix-blend-screen filter blur-3xl opacity-70 animate-floatUp" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-cyan/10 rounded-full mix-blend-screen filter blur-3xl opacity-50 animate-floatUp" style={{ animationDuration: '12s', animationDelay: '4s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(91,141,239,.05)_25%,rgba(91,141,239,.05)_26%,transparent_27%,transparent_74%,rgba(91,141,239,.05)_75%,rgba(91,141,239,.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(91,141,239,.05)_25%,rgba(91,141,239,.05)_26%,transparent_27%,transparent_74%,rgba(91,141,239,.05)_75%,rgba(91,141,239,.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px] opacity-40" />
    </div>
  )
}
