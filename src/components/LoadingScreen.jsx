export default function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="w-9 h-9 rounded-full" style={{
        border: '3px solid var(--surface-3)',
        borderTopColor: 'var(--indigo)',
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
