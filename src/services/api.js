import axios from "axios";

const baseURL = import.meta.env.VITE_JSON_SERVER_URL || "http://localhost:4000";
const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getUserByEmail = async (email) => {
  const response = await api.get("/users", { params: { email } });
  return response.data[0] || null;
};

export const createUser = async (user) => {
  const response = await api.post("/users", user);
  return response.data;
};

export const fetchUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const fetchBranches = async () => {
  const response = await api.get("/branches");
  return response.data;
};

export const createBranch = async (branch) => {
  const response = await api.post("/branches", branch);
  return response.data;
};

export const updateBranch = async (branchId, payload) => {
  const response = await api.patch(`/branches/${branchId}`, payload);
  return response.data;
};

export const deleteBranch = async (branchId) => {
  const response = await api.delete(`/branches/${branchId}`);
  return response.data;
};

export const fetchProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const createProduct = async (product) => {
  const response = await api.post("/products", product);
  return response.data;
};

export const updateProduct = async (productId, payload) => {
  const response = await api.patch(`/products/${productId}`, payload);
  return response.data;
};

export const deleteProduct = async (productId) => {
  const response = await api.delete(`/products/${productId}`);
  return response.data;
};

export const fetchOffers = async () => {
  const response = await api.get("/offers");
  return response.data;
};

export const createOffer = async (offer) => {
  const response = await api.post("/offers", offer);
  return response.data;
};

export const updateOffer = async (offerId, payload) => {
  const response = await api.patch(`/offers/${offerId}`, payload);
  return response.data;
};

export const deleteOffer = async (offerId) => {
  const response = await api.delete(`/offers/${offerId}`);
  return response.data;
};

export const fetchOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

export const fetchOrdersByUser = async (userId) => {
  const response = await api.get("/orders", { params: { userId } });
  return response.data;
};

export const createOrder = async (order) => {
  const response = await api.post("/orders", order);
  return response.data;
};

export const deleteOrder = async (orderId) => {
  const response = await api.delete(`/orders/${orderId}`);
  return response.data;
};

export const addBranchReview = async (branchId, review) => {
  const branchResponse = await api.get(`/branches/${branchId}`);
  const branch = branchResponse.data;
  const reviews = branch.reviews ? [...branch.reviews, review] : [review];
  const response = await api.patch(`/branches/${branchId}`, { reviews });
  return response.data;
};

export const fetchBranchEmployees = async (branchId) => {
  const response = await api.get(`/branches/${branchId}`);
  return response.data.employees || [];
};

export const addBranchEmployee = async (branchId, employee) => {
  const branchResponse = await api.get(`/branches/${branchId}`);
  const branch = branchResponse.data;
  const employees = branch.employees ? [...branch.employees, employee] : [employee];
  const response = await api.patch(`/branches/${branchId}`, { employees });
  return response.data;
};

export const updateBranchEmployee = async (branchId, employee) => {
  const branchResponse = await api.get(`/branches/${branchId}`);
  const branch = branchResponse.data;
  const employees = branch.employees.map((item) => (item.id === employee.id ? employee : item));
  const response = await api.patch(`/branches/${branchId}`, { employees });
  return response.data;
};

export const deleteBranchEmployee = async (branchId, employeeId) => {
  const branchResponse = await api.get(`/branches/${branchId}`);
  const branch = branchResponse.data;
  const employees = branch.employees.filter((item) => item.id !== employeeId);
  const response = await api.patch(`/branches/${branchId}`, { employees });
  return response.data;
};

export const updateBranchInventory = async (branchId, inventory) => {
  const response = await api.patch(`/branches/${branchId}`, { inventory });
  return response.data;
};
