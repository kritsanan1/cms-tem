const RecentActivity = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Recent Activity</h3>
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-sage rounded-full"></div>
          <p className="text-sm text-neutral-600">Content scheduled for tomorrow</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <p className="text-sm text-neutral-600">New idea added to board</p>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;