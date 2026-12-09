
import DynamicForm from "../../components/Form/DynamicForm";
import useFetch from "../../hooks/useFetch";

function AddProduct() {
  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
    sendData,
  } = useFetch("products");

  // Generate numeric Product ID
  const generateProductId = () => {
    if (!productsData) return 1;

    const allProducts = Object.values(productsData).flatMap((value) => {
      // Product directly inside products
      if (value?.name || value?.title) {
        return [value];
      }

      // Products inside nested objects
      if (value && typeof value === "object") {
        return Object.values(value);
      }

      return [];
    });

    const ids = allProducts.map((product) => Number(product.id) || 0);

    return Math.max(0, ...ids) + 1;
  };

  const productFields = [
    {
      name: "name",
      label: "Product Name",
      type: "text",
      placeholder: "Enter product name",
      required: true,
    },
    {
      name: "price",
      label: "Price",
      type: "number",
      placeholder: "Enter product price",
      required: true,
    },
    {
      name: "category",
      label: "Category",
      type: "select",
      placeholder: "Choose product category",
      required: true,
      options: [
        {
          value: "electronics",
          label: "Electronics",
        },
        {
          value: "fashion",
          label: "Fashion",
        },
        {
          value: "home",
          label: "Home & Living",
        },
        {
          value: "accessories",
          label: "Accessories",
        },
      ],
    },
    {
      name: "stock",
      label: "Stock",
      type: "number",
      placeholder: "Enter available stock",
      required: true,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      placeholder: "Enter product description",
      fullWidth: true,
    },
    {
      name: "image",
      label: "Product Image",
      type: "file",
      accept: "image/png,image/jpeg,image/webp",
      fullWidth: true,
    },
    {
      name: "status",
      label: "Active Product",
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
    const product = {
      ...data,
      id: generateProductId(),
      price: Number(data.price),
      stock: Number(data.stock),
      status: Boolean(data.status),
    };

    // Image
    const imageFile = data.image;

    if (imageFile instanceof File && imageFile.size > 0) {
      product.image = await convertImageToBase64(imageFile);
    } else {
      product.image = "";
    }

    // Save product
    await sendData("POST", product, "", "products");

    form?.reset();
  } catch (error) {
    console.error("Failed to add product:", error.message);
  }
};

  if (productsLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (productsError) {
    return <p className="p-6 text-red-500">{productsError}</p>;
  }

  return (
    <div className="p-6">
      <DynamicForm
        title="Add Product"
        description="Add a new product to your store"
        fields={productFields}
        submitText="Create Product"
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default AddProduct;
