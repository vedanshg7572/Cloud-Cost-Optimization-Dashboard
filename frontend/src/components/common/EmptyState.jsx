export default function EmptyState({ icon: Icon, title, message }) {
  return (
    <div className="glass-card p-12 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 max-w-sm">{message}</p>
    </div>
  );
}
