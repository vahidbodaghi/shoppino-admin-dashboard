
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { FiSearch, FiUser, FiX } from "react-icons/fi";

import DynamicForm from "../../components/Form/DynamicForm";
import useFetch from "../../hooks/useFetch";

export default function AddOrder() {
  const navigate = useNavigate();

  // Search states
  const [customerSearch, setCustomerSearch] = useState("");
  const [productSearch, setProductSearch] = useState("");

  // Selected customer and product
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch users
  const {
    data: usersData,
    loading: usersLoading,
    error: usersError,
  } = useFetch("users");

  // Fetch products
  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
  } = useFetch("products");

  // Orders API
  const {
    sendData,
    loading: orderLoading,
    error: orderError,
  } = useFetch("orders");

  // Convert Firebase users to array
  const users = useMemo(() => {
    if (!usersData) return [];

    return Object.entries(usersData).map(([key, user]) => ({
      ...user,
      firebaseKey: key,
    }));
  }, [usersData]);

  // Convert Firebase products to array
  const products = useMemo(() => {
    if (!productsData) return [];

    return Object.entries(productsData).flatMap(
      ([parentKey, value]) => {
        // Product stored directly under products
        if (value?.name) {
          return [
            {
              ...value,
              firebaseKey: parentKey,
            },
          ];
        }

        // Products stored inside a nested object
        if (value && typeof value === "object") {
          return Object.entries(value).flatMap(
            ([key, product]) => {
              if (
                !product ||
                typeof product !== "object" ||
                !product.name
              ) {
                return [];
              }

              return [
                {
                  ...product,
                  firebaseKey: key,
                },
              ];
            }
          );
        }

        return [];
      }
    );
  }, [productsData]);

  // Search customers
  const filteredUsers = useMemo(() => {
    const search = customerSearch.trim().toLowerCase();

    if (!search) return [];

    return users
      .filter((user) => {
        const name = String(
          user.name || user.fullName || ""
        ).toLowerCase();

        const email = String(user.email || "").toLowerCase();

        return (
          name.includes(search) ||
          email.includes(search)
        );
      })
      .slice(0, 5);
  }, [users, customerSearch]);

  // Search products
  const filteredProducts = useMemo(() => {
    const search = productSearch.trim().toLowerCase();

    if (!search) return [];

    return products
      .filter((product) =>
        String(product.name || "")
          .toLowerCase()
          .includes(search)
      )
      .slice(0, 5);
  }, [products, productSearch]);

  // Dynamic form fields
  const fields = [
    {
      name: "quantity",
      label: "Quantity",
      type: "number",
      required: true,
      min: 1,
      placeholder: "Enter quantity",
    },
    {
      name: "shippingAddress",
      label: "Shipping Address",
      type: "textarea",
      required: true,
      placeholder: "Enter shipping address",
    },
    {
      name: "paymentMethod",
      label: "Payment Method",
      type: "select",
      required: true,
      options: [
        {
          value: "Online",
          label: "Online",
        },
        {
          value: "Cash",
          label: "Cash",
        },
      ],
    },
    {
      name: "paymentStatus",
      label: "Payment Status",
      type: "select",
      options: [
        {
          value: "Pending",
          label: "Pending",
        },
        {
          value: "Paid",
          label: "Paid",
        },
        {
          value: "Failed",
          label: "Failed",
        },
      ],
    },
    {
      name: "status",
      label: "Order Status",
      type: "select",
      options: [
        {
          value: "Pending",
          label: "Pending",
        },
        {
          value: "Processing",
          label: "Processing",
        },
        {
          value: "Shipped",
          label: "Shipped",
        },
        {
          value: "Delivered",
          label: "Delivered",
        },
        {
          value: "Cancelled",
          label: "Cancelled",
        },
      ],
    },
  ];

  // Submit order
  const handleSubmit = async (formData) => {
    // Validate customer
    if (!selectedCustomer) {
      alert("Please select a customer");
      return;
    }

    // Validate product
    if (!selectedProduct) {
      alert("Please select a product");
      return;
    }

    // Validate quantity
    const quantity = Number(formData.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      alert("Please enter a valid quantity");
      return;
    }

    // Validate product price
    const price = Number(selectedProduct.price);

    if (!Number.isFinite(price) || price < 0) {
      alert("Invalid product price");
      return;
    }

    // Calculate total
    const subtotal = price * quantity;
    const shipping = 0;
    const total = subtotal + shipping;

    // Create order object
    const order = {
      id: Date.now(),

      customer: {
        userId: selectedCustomer.firebaseKey,
        name:
          selectedCustomer.name ||
          selectedCustomer.fullName ||
          "",
        email: selectedCustomer.email || "",
        phone: selectedCustomer.phone || "",
      },

      items: [
        {
          productId: selectedProduct.firebaseKey,
          name: selectedProduct.name,
          price,
          quantity,
          image: selectedProduct.image || "",
        },
      ],

      subtotal,
      shipping,
      total,

      payment: {
        method: formData.paymentMethod,
        status: formData.paymentStatus || "Pending",
      },

      shippingAddress: {
        address: String(
          formData.shippingAddress || ""
        ).trim(),
      },

      status: formData.status || "Pending",

      createdAt: Date.now(),
    };

    try {
      await sendData("POST", order, "", "orders");

      navigate("/orders");
    } catch (error) {
      console.error("Failed to create order:", error);
    }
  };

  // Loading state
  if (usersLoading || productsLoading) {
    return (
      <p className="p-6 text-gray-500">
        Loading data...
      </p>
    );
  }

  // Fetch error
  if (usersError || productsError) {
    return (
      <p className="p-6 text-red-500">
        {String(usersError || productsError)}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">
        Add New Order
      </h2>

      {/* Customer Search */}
      <div className="relative space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Customer
        </label>

        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={
              selectedCustomer
                ? selectedCustomer.name ||
                  selectedCustomer.fullName ||
                  selectedCustomer.email ||
                  ""
                : customerSearch
            }
            onChange={(e) => {
              setSelectedCustomer(null);
              setCustomerSearch(e.target.value);
            }}
            placeholder="Search customer by name or email..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#6425ff]"
          />
        </div>

        {/* Customer Results */}
        {customerSearch.trim() && !selectedCustomer && (
          <div className="absolute z-20 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-lg">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <button
                  key={user.firebaseKey}
                  type="button"
                  onClick={() => {
                    setSelectedCustomer(user);
                    setCustomerSearch("");
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-purple-50"
                >
                  <FiUser className="text-gray-400" />

                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {user.name ||
                        user.fullName ||
                        "Unnamed User"}
                    </p>

                    <p className="text-xs text-gray-400">
                      {user.email || "-"}
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <p className="p-4 text-center text-sm text-gray-400">
                No customers found
              </p>
            )}
          </div>
        )}

        {/* Selected Customer */}
        {selectedCustomer && (
          <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 p-3">
            <div>
              <p className="text-sm font-medium text-gray-800">
                {selectedCustomer.name ||
                  selectedCustomer.fullName ||
                  "Unnamed User"}
              </p>

              <p className="text-xs text-gray-500">
                {selectedCustomer.email || "-"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
              className="text-red-500"
              title="Change customer"
            >
              <FiX size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Product Search */}
      <div className="relative space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Product
        </label>

        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={
              selectedProduct
                ? selectedProduct.name
                : productSearch
            }
            onChange={(e) => {
              setSelectedProduct(null);
              setProductSearch(e.target.value);
            }}
            placeholder="Search product by name..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#6425ff]"
          />
        </div>

        {/* Product Results */}
        {productSearch.trim() && !selectedProduct && (
          <div className="absolute z-20 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-lg">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <button
                  key={product.firebaseKey}
                  type="button"
                  onClick={() => {
                    setSelectedProduct(product);
                    setProductSearch("");
                  }}
                  className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-purple-50"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {product.name}
                    </p>

                    <p className="text-xs text-gray-400">
                      Price:{" "}
                      {Number(
                        product.price || 0
                      ).toLocaleString()}
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <p className="p-4 text-center text-sm text-gray-400">
                No products found
              </p>
            )}
          </div>
        )}

        {/* Selected Product */}
        {selectedProduct && (
          <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 p-3">
            <div>
              <p className="text-sm font-medium text-gray-800">
                {selectedProduct.name}
              </p>

              <p className="text-xs text-gray-500">
                Price:{" "}
                {Number(
                  selectedProduct.price || 0
                ).toLocaleString()}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="text-red-500"
              title="Change product"
            >
              <FiX size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Dynamic Form */}
      <DynamicForm
        fields={fields}
        onSubmit={handleSubmit}
        loading={orderLoading}
        submitText="Create Order"
      />

      {/* Order Error */}
      {orderError && (
        <p className="text-sm text-red-500">
          {String(orderError)}
        </p>
      )}
    </div>
  );
}
