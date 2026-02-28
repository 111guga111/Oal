import { useAuth } from "../contexts/authContext";

const ProfileCard = () => {
  const { user, uploadProfileImage } = useAuth();

  const username = user?.username;
  const { country, city, street } = user?.location || {};

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    await uploadProfileImage(formData);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-8">

      <div className="w-full max-w-md bg-white border border-gray-200 shadow-sm p-10 flex flex-col items-center gap-8">

        <div className="relative group">

          <img
            src={`${import.meta.env.VITE_BACKEND_URL}${user?.imgURL || "/photos/users/Default.jpg"}`}
            alt="Profile"
            className="w-40 h-40 object-cover rounded-full border border-gray-200 group-hover:scale-105 transition duration-300"
          />

          <label className="absolute inset-0 flex items-center justify-center bg-black/50 text-white text-sm opacity-0 group-hover:opacity-100 cursor-pointer transition duration-300 rounded-full">
            Change Image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

        </div>

        <h1 className="text-2xl font-semibold text-gray-900 text-center">
          {username || "Unknown User"}
        </h1>

        <div className="w-full text-center space-y-2 text-gray-500 text-sm border-t border-gray-200 pt-6">

          <h2 className="text-lg font-medium text-gray-900 mb-3">
            Address
          </h2>

          <p>Country: {country || "Unknown"}</p>
          <p>City: {city || "Unknown"}</p>
          <p>Street: {street || "Unknown"}</p>

        </div>

      </div>

    </div>
  );
};

export default ProfileCard;