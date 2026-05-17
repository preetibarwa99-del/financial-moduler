function App() {
  const modules = [
    {
      title: "Stock Market Basics",
      description: "Learn how stock market works."
    },
    {
      title: "Mutual Funds",
      description: "Understand mutual fund investments."
    },
    {
      title: "Cryptocurrency",
      description: "Introduction to digital currency."
    },
    {
      title: "Portfolio Management",
      description: "Manage your investments smartly."
    }
  ];

  return (
    <div className="container">
      <h1>Financial Education Modules</h1>

      <div className="card-container">
        {modules.map((item, index) => (
          <div className="card" key={index}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <button>Start Learning</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;