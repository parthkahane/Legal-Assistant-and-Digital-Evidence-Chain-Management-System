const LoadingSpinner = ({ size = 'md' }) => {
  const s = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' };
  return (
    <div className="flex items-center justify-center py-12">
      <div className={`${s[size]} border-4 border-indigo-200 dark:border-indigo-800 border-t-indigo-600 rounded-full animate-spin`} />
    </div>
  );
};
export default LoadingSpinner;
