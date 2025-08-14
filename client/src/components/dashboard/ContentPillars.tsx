const ContentPillars = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-neutral-100">
      <h3 className="text-lg font-semibold text-neutral-900 mb-4">Content Pillars</h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-sage/5 rounded-xl">
          <h4 className="font-medium text-neutral-900">Education</h4>
          <p className="text-sm text-neutral-600 mt-1">Teaching and tutorials</p>
        </div>
        <div className="p-4 bg-warm-blue/5 rounded-xl">
          <h4 className="font-medium text-neutral-900">Innovation</h4>
          <p className="text-sm text-neutral-600 mt-1">Latest trends and insights</p>
        </div>
      </div>
    </div>
  );
};

export default ContentPillars;