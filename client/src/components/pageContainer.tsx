function PageContainer({ children }: { children: React.ReactNode }) {
    return (
      <div className="min-h-screen bg-orange-50 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </div>
    );
  }
  
  export default PageContainer;