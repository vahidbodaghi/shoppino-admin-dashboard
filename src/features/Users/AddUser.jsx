import DynamicForm from "../../components/Form/DynamicForm";
import useFetch from "../../hooks/useFetch";

function AddUser() {
  const {
    data: usersData,
    loading: usersLoading,
    error: usersError,
    sendData,
  } = useFetch("users");

  // Generate numeric User ID
  const generateUserId = () => {
    if (!usersData) return 1;

    const allUsers = Object.values(usersData).flatMap((value) => {
      // User directly inside users
      if (value?.name || value?.email) {
        return [value];
      }

      // Users inside nested objects
      if (value && typeof value === "object") {
        return Object.values(value);
      }

      return [];
    });

    const ids = allUsers.map((user) => Number(user.id) || 0);

    return Math.max(0, ...ids) + 1;
  };

  const userFields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Enter full name",
      required: true,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Enter email address",
      required: true,
    },
    {
      name: "phone",
      label: "Phone",
      type: "tel",
      placeholder: "Enter phone number",
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      placeholder: "Choose user role",
      required: true,
      options: [
        {
          value: "user",
          label: "User",
        },
        {
          value: "admin",
          label: "Admin",
        },
      ],
    },
    {
      name: "avatar",
      label: "Profile Image",
      type: "file",
      accept: "image/png,image/jpeg,image/webp",
      fullWidth: true,
    },
    {
      name: "status",
      label: "Active User",
      type: "checkbox",
    },
  ];

  // Convert image to Base64
  const convertImageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
    });
  };

  const handleSubmit = async (data, form) => {
    try {
      const user = {
        ...data,
        id: generateUserId(),
        status: Boolean(data.status),
      };

      // Image
      const imageFile = data.avatar;

      if (imageFile instanceof File && imageFile.size > 0) {
        user.avatar = await convertImageToBase64(imageFile);
      } else {
        user.avatar = "";
      }

      // Save user inside users
      await sendData("POST", user, "", "users");

      // Reset form after successful submission
      form?.reset();
    } catch (error) {
      console.error("Failed to add user:", error.message);
    }
  };

  if (usersLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (usersError) {
    return <p className="p-6 text-red-500">{usersError}</p>;
  }

  return (
    <div className="p-6">
      <DynamicForm
        title="Add User"
        description="Add a new user to your dashboard"
        fields={userFields}
        submitText="Create User"
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default AddUser;
