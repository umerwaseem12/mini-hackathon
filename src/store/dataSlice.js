import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as api from "../services/api";

export const fetchBranches = createAsyncThunk("data/fetchBranches", async () => {
  return await api.fetchBranches();
});

export const fetchProducts = createAsyncThunk("data/fetchProducts", async () => {
  return await api.fetchProducts();
});

export const fetchOffers = createAsyncThunk("data/fetchOffers", async () => {
  return await api.fetchOffers();
});

export const fetchOrders = createAsyncThunk("data/fetchOrders", async () => {
  return await api.fetchOrders();
});

export const createBranch = createAsyncThunk("data/createBranch", async (branch) => {
  return await api.createBranch(branch);
});

export const updateBranch = createAsyncThunk("data/updateBranch", async ({ branchId, payload }) => {
  return await api.updateBranch(branchId, payload);
});

export const deleteBranch = createAsyncThunk("data/deleteBranch", async (branchId) => {
  await api.deleteBranch(branchId);
  return branchId;
});

export const createProduct = createAsyncThunk("data/createProduct", async (product) => {
  return await api.createProduct(product);
});

export const updateProduct = createAsyncThunk("data/updateProduct", async ({ productId, payload }) => {
  return await api.updateProduct(productId, payload);
});

export const deleteProduct = createAsyncThunk("data/deleteProduct", async (productId) => {
  await api.deleteProduct(productId);
  return productId;
});

export const createOffer = createAsyncThunk("data/createOffer", async (offer) => {
  return await api.createOffer(offer);
});

export const updateOffer = createAsyncThunk("data/updateOffer", async ({ offerId, payload }) => {
  return await api.updateOffer(offerId, payload);
});

export const deleteOffer = createAsyncThunk("data/deleteOffer", async (offerId) => {
  await api.deleteOffer(offerId);
  return offerId;
});

export const createOrder = createAsyncThunk("data/createOrder", async (order) => {
  return await api.createOrder(order);
});

export const addBranchReview = createAsyncThunk(
  "data/addBranchReview",
  async ({ branchId, review }) => {
    return await api.addBranchReview(branchId, review);
  }
);

export const addBranchEmployee = createAsyncThunk(
  "data/addBranchEmployee",
  async ({ branchId, employee }) => {
    return await api.addBranchEmployee(branchId, employee);
  }
);

export const updateBranchEmployee = createAsyncThunk(
  "data/updateBranchEmployee",
  async ({ branchId, employee }) => {
    return await api.updateBranchEmployee(branchId, employee);
  }
);

export const deleteBranchEmployee = createAsyncThunk(
  "data/deleteBranchEmployee",
  async ({ branchId, employeeId }) => {
    return await api.deleteBranchEmployee(branchId, employeeId);
  }
);

export const updateBranchInventory = createAsyncThunk(
  "data/updateBranchInventory",
  async ({ branchId, inventory }) => {
    return await api.updateBranchInventory(branchId, inventory);
  }
);

const dataSlice = createSlice({
  name: "data",
  initialState: {
    branches: [],
    products: [],
    offers: [],
    orders: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBranches.fulfilled, (state, action) => {
        state.branches = action.payload;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offers = action.payload;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      })
      .addCase(createBranch.fulfilled, (state, action) => {
        state.branches.push(action.payload);
      })
      .addCase(updateBranch.fulfilled, (state, action) => {
        state.branches = state.branches.map((branch) =>
          branch.id === action.payload.id ? action.payload : branch
        );
      })
      .addCase(deleteBranch.fulfilled, (state, action) => {
        state.branches = state.branches.filter((branch) => branch.id !== action.payload);
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.products = state.products.map((product) =>
          product.id === action.payload.id ? action.payload : product
        );
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((product) => product.id !== action.payload);
      })
      .addCase(createOffer.fulfilled, (state, action) => {
        state.offers.push(action.payload);
      })
      .addCase(updateOffer.fulfilled, (state, action) => {
        state.offers = state.offers.map((offer) =>
          offer.id === action.payload.id ? action.payload : offer
        );
      })
      .addCase(deleteOffer.fulfilled, (state, action) => {
        state.offers = state.offers.filter((offer) => offer.id !== action.payload);
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload);
      })
      .addCase(addBranchReview.fulfilled, (state, action) => {
        state.branches = state.branches.map((branch) =>
          branch.id === action.payload.id ? action.payload : branch
        );
      })
      .addCase(addBranchEmployee.fulfilled, (state, action) => {
        state.branches = state.branches.map((branch) =>
          branch.id === action.payload.id ? action.payload : branch
        );
      })
      .addCase(updateBranchEmployee.fulfilled, (state, action) => {
        state.branches = state.branches.map((branch) =>
          branch.id === action.payload.id ? action.payload : branch
        );
      })
      .addCase(deleteBranchEmployee.fulfilled, (state, action) => {
        state.branches = state.branches.map((branch) =>
          branch.id === action.payload.id ? action.payload : branch
        );
      })
      .addCase(updateBranchInventory.fulfilled, (state, action) => {
        state.branches = state.branches.map((branch) =>
          branch.id === action.payload.id ? action.payload : branch
        );
      });
  },
});

export default dataSlice.reducer;
