import {
  getData,
  addData,
  updateData,
  deleteData,
} from "./services/firebaseService";

// 1. دریافت محصولات
async function testGetProducts() {
  try {
    const products = await getData("products");
    console.log("Products:", products);
  } catch (error) {
    console.error(error);
  }
}

// 2. اضافه کردن محصول
async function testAddProduct() {
  try {
    const product = await addData("products", {
      title: "iPhone 17",
      price: 1200,
      category: "Mobile",
    });

    console.log("Added product:", product);
  } catch (error) {
    console.error(error);
  }
}

// 3. آپدیت محصول
async function testUpdateProduct() {
  try {
    const result = await updateData("products", "PRODUCT_ID", {
      price: 1500,
    });

    console.log("Updated product:", result);
  } catch (error) {
    console.error(error);
  }
}

// 4. حذف محصول
async function testDeleteProduct() {
  try {
    const result = await deleteData("products", "PRODUCT_ID");
    console.log("Deleted:", result);
  } catch (error) {
    console.error(error);
  }
}

testGetProducts();