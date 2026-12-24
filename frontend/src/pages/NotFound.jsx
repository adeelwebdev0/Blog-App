import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-gray-600">The page you requested could not be found.</p>
      <Link
        to="/"
        className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-800 duration-300"
      >
        Go Home
      </Link>
    </main>
  );
}

export default NotFound;
