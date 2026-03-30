import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginWithEmail, registerWithEmail, logoutFirebase } from "../firebase";
import * as api from "../services/api";

const LOCAL_USERS_KEY = "fms_local_users";

const normalizeRole = (role) => {
  if (!role) return role;
  if (role === "branch-manager") return "branchManager";
  return role;
};

const loadAuthState = () => {
  try {
    const stored = localStorage.getItem("fms_auth");
    const parsed = stored ? JSON.parse(stored) : null;
    if (!parsed) return null;
    return { ...parsed, role: normalizeRole(parsed.role) };
  } catch {
    return null;
  }
};

const getLocalUserByEmail = (email) => {
  try {
    const stored = localStorage.getItem(LOCAL_USERS_KEY);
    const users = stored ? JSON.parse(stored) : {};
    return users[email] || null;
  } catch {
    return null;
  }
};

const saveLocalUser = (user) => {
  try {
    const stored = localStorage.getItem(LOCAL_USERS_KEY);
    const users = stored ? JSON.parse(stored) : {};
    users[user.email] = user;
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore local storage failure
  }
};

const mapFirebaseError = (error) => {
  if (!error || !error.code) return error?.message || "Authentication failed.";
  switch (error.code) {
    case "auth/email-already-in-use":
      return "This email is already registered. Please log in instead.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Invalid password. Please try again.";
    case "auth/operation-not-allowed":
      return "Email/password authentication is not enabled in Firebase.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/invalid-credential":
      return "Firebase received an invalid credential. Check your Firebase project and try again.";
    default:
      return error.message || "Authentication failed.";
  }
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const credential = await loginWithEmail(email, password);
      let dbUser = null;
      try {
        dbUser = await api.getUserByEmail(email);
      } catch {
        dbUser = null;
      }
      if (!dbUser) {
        dbUser = getLocalUserByEmail(email);
      }
      if (!dbUser) {
        return rejectWithValue("No user record found. Please sign up first.");
      }
      const user = {
        uid: credential.user.uid,
        email: credential.user.email,
        ...dbUser,
      };
      saveLocalUser(user);
      return user;
    } catch (error) {
      return rejectWithValue(mapFirebaseError(error));
    }
  }
);

export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async ({ name, email, password, role }, { rejectWithValue }) => {
    try {
      const credential = await registerWithEmail(email, password);
      const newUser = {
        id: credential.user.uid,
        email,
        name,
        role,
        branchId: role === "branchManager" ? null : undefined,
      };
      let created = null;
      try {
        created = await api.createUser(newUser);
      } catch {
        created = newUser;
      }
      const user = {
        uid: credential.user.uid,
        email,
        ...created,
      };
      saveLocalUser(user);
      return user;
    } catch (error) {
      return rejectWithValue(mapFirebaseError(error));
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async (_, { rejectWithValue }) => {
  try {
    await logoutFirebase();
    return null;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: loadAuthState(),
    status: "idle",
    error: null,
  },
  reducers: {
    setUser(state, action) {
      const payload = { ...action.payload, role: normalizeRole(action.payload.role) };
      state.user = payload;
      state.status = "succeeded";
      state.error = null;
      localStorage.setItem("fms_auth", JSON.stringify(payload));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.error = null;
        localStorage.setItem("fms_auth", JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(signupUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.error = null;
        localStorage.setItem("fms_auth", JSON.stringify(action.payload));
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.status = "idle";
        state.error = null;
        localStorage.removeItem("fms_auth");
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
