const QuickActions = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        <button className="p-4 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
          <span className="text-sm font-medium text-neutral-700">Create Content</span>
        </button>
        <button className="p-4 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors">
          <span className="text-sm font-medium text-neutral-700">Schedule Post</span>
        </button>
      </div>
    </div>
  );
};

export default QuickActions;