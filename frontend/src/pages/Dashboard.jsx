function Dashboard({ user }) {
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
          <h1 className="text-3xl font-bold mb-4">Welcome, Guest!</h1>
          <p className="mb-6 text-gray-600">
            Please{' '}
            <a
              href="/login"
              className="text-blue-600 hover:underline font-medium"
            >
              login
            </a>{' '}
            to access your dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-4">
          Welcome, {user.name}!
        </h1>
        <p className="text-lg text-gray-700">Your role: <span className="font-medium">{user.role}</span></p>
      </div>
    </div>
  );
}

export default Dashboard;

