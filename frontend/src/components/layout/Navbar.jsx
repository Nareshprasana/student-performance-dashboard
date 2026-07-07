export default function Navbar() {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <header className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <h2 className="text-2xl font-semibold">
        Welcome 👋
      </h2>

      <div className="text-right">

        <h3 className="font-bold">
          {user.name}
        </h3>

        <p className="text-sm text-gray-500 capitalize">
          {user.role}
        </p>

      </div>

    </header>
  );
}