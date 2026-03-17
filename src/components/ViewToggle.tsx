interface ViewToggleProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const views = ["Data Flow", "Architecture", "AI Logic"];

const ViewToggle = ({ activeView, onViewChange }: ViewToggleProps) => {
  return (
    <div className="inline-flex glass rounded-lg p-1 gap-1">
      {views.map((view) => (
        <button
          key={view}
          onClick={() => onViewChange(view)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            activeView === view
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
          }`}
        >
          {view}
        </button>
      ))}
    </div>
  );
};

export default ViewToggle;
