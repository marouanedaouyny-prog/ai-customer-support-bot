import ChatWidget from "./components/ChatWidget";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to SkySaaS</h1>
        <p className="text-gray-600 mb-8">
          Click the chat button in the bottom right corner to talk with our AI support assistant.
        </p>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Get Help Instantly</h2>
          <p className="text-gray-600">
            Our AI assistant can answer questions about pricing, features, and support hours.
          </p>
        </div>
      </div>
      <ChatWidget />
    </div>
  );
}

export default App;
