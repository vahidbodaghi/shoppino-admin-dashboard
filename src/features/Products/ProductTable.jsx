
import { useState } from "react";

import Table from "../../components/DataTable/Table";
import TableRow from "../../components/DataTable/components/TableRow";
import TableHead from "../../components/DataTable/components/TableHead";
import TableBody from "../../components/DataTable/components/TableBody";
import TableCell from "../../components/DataTable/components/TableCell";
import TablePagination from "../../components/DataTable/components/TablePagination";

import PageButton from "../../components/common/Button/Button";
import SectionTitle from "../../components/common/SectionTitle";
import useFetch from "../../hooks/useFetch";

export default function ProductTable() {
  const {
    data: productsData,
    loading: productsLoading,
    error: productsError,
  } = useFetch("products");

  const {
    data: categoriesData,
    loading: categoriesLoading,
    error: categoriesError,
  } = useFetch("categories");

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // Products
  const products = productsData
    ? Object.entries(productsData).flatMap(([parentKey, value]) => {
        // Product directly inside products
        if (value?.name) {
          return [
            {
              ...value,
              firebaseKey: parentKey,
            },
          ];
        }

        // Products inside nested objects
        if (value && typeof value === "object") {
          return Object.entries(value).map(
            ([firebaseKey, product]) => ({
              ...product,
              firebaseKey,
            })
          );
        }

        return [];
      })
    : [];

  // Numeric ID
  const getProductId = (product, index) => {
    return product.id || index + 1;
  };

  // Category name
  const getCategoryName = (categoryId) => {
    return categoriesData?.[categoryId]?.name || "-";
  };

  // Pagination
  const totalPages = Math.ceil(products.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const currentProducts = products.slice(
    startIndex,
    startIndex + pageSize
  );

  if (productsLoading || categoriesLoading) {
    return <p className="p-6">Loading products...</p>;
  }

  if (productsError || categoriesError) {
    return (
      <p className="p-6 text-red-500">
        {productsError || categoriesError}
      </p>
    );
  }

  return (
    <>
      <SectionTitle title="Products" />

      <Table
        header={{
          title: "Products List",
          Buttons: () => (
            <PageButton to="/products/add">
              Add Product
            </PageButton>
          ),
        }}
      >
        <TableHead>
          <TableCell>ID</TableCell>
          <TableCell>Image</TableCell>
          <TableCell>Product</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Stock</TableCell>
          <TableCell>Actions</TableCell>
        </TableHead>

        <TableBody>
          {currentProducts.map((product, index) => (
            <TableRow key={product.firebaseKey}>
              {/* Numeric Product ID */}
              <TableCell>
                {getProductId(product, startIndex + index)}
              </TableCell>

              {/* Product Image */}
              <TableCell>
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xs text-gray-400">
                    No Image
                  </div>
                )}
              </TableCell>

              {/* Product Name */}
              <TableCell>
                <div className="flex items-center gap-3">
                  <span className="font-medium text-[#25213b]">
                    {product.name}
                  </span>
                </div>
              </TableCell>

              {/* Category Name */}
              <TableCell>
                {getCategoryName(product.category)}
              </TableCell>

              {/* Price */}
              <TableCell>
                {Number(product.price).toLocaleString()}
              </TableCell>

              {/* Stock */}
              <TableCell>{product.stock}</TableCell>

              {/* Actions */}
              <TableCell>
                <button
                  type="button"
                  className="text-[#6425ff] hover:underline"
                  onClick={() => {
                    console.log("Product ID:", product.id);
                    console.log(
                      "Firebase Key:",
                      product.firebaseKey
                    );
                  }}
                >
                  Edit
                </button>
              </TableCell>
            </TableRow>
          ))}

          {products.length === 0 && (
            <TableRow>
              <TableCell>No products found</TableCell>
            </TableRow>
          )}

          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </TableBody>
      </Table>
    </>
  );
}
