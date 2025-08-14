const UpcomingDeadlines = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Upcoming Deadlines</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-warm-amber/5 rounded-lg">
          <span className="text-sm font-medium text-neutral-900">Blog Post Draft</span>
          <span className="text-xs text-warm-amber font-medium">Tomorrow</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
          <span className="text-sm font-medium text-neutral-900">Social Media Content</span>
          <span className="text-xs text-red-600 font-medium">Today</span>
        </div>
      </div>
    </div>
  );
};

export default UpcomingDeadlines;