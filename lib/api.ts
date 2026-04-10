import {
  mockPlaces,
  mockStates,
  mockTrips,
  mockUsers,
  type MockPlace,
  type MockState,
  type MockTrip,
  type MockUser,
} from "@/lib/mockData";

const API_BASE_URL = "https://hackathon-nuzn.onrender.com";
const NETWORK_DELAY_MS = 400;

export interface ApiUser {
  id: number;
  name: string;
  email: string;
  stateId?: number;
}

export interface Place {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  cityId?: string;
  city?: { name: string };
}

export interface ApiPlaceDto {
  id: string;
  name: string;
  description: string;
  city: number;
  category: string;
  isFamilyFriendly: boolean;
  hasParking: boolean;
  priceRange: string;
  mapsLink: string;
  grade: number;
  createdBy: string;
  createdAt: string;
  imgs: string[];
  type: string;
}

export interface PagedResponse<T> {
  totalElements: number;
  totalPages: number;
  size: number;
  content: T[];
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface UpdatePlacePayload {
  name: string;
  description: string;
  city: number;
  category: string;
  isFamilyFriendly: boolean;
  hasParking: boolean;
  priceRange: string;
  mapsLink: string;
  grade: number;
  createdBy: string;
  createdAt: string;
  type: string;
  imgs: string[];
}

export interface CreatePlacePayload {
  name: string;
  description: string;
  city: number;
  category: string;
  isFamilyFriendly: boolean;
  hasParking: boolean;
  priceRange: string;
  mapsLink: string;
  grade: number;
  type?: string;
  createdBy?: string;
  createdAt?: string;
  images?: File[];
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function mockRequest(endpoint: string, options?: RequestInit) {
  await wait(NETWORK_DELAY_MS);
  const method = options?.method ?? "GET";
  const body = options?.body ? JSON.parse(String(options.body)) : {};

  if (endpoint === "/api/v1/states" && method === "GET") {
    return mockStates;
  }

  if (endpoint === "/api/v1/places" && method === "GET") {
    return mockPlaces;
  }

  if (endpoint === "/api/v1/trips" && method === "GET") {
    return mockTrips;
  }

  if (endpoint === "/api/v1/users/search" && method === "POST") {
    const email = String(body.email ?? "").toLowerCase();
    const user = mockUsers.find((item) => item.email.toLowerCase() === email);

    if (!user) {
      throw new Error("User not found");
    }

    return sanitizeUser(user);
  }

  if (endpoint === "/api/v1/users" && method === "POST") {
    const existing = mockUsers.find(
      (item) => item.email.toLowerCase() === String(body.email ?? "").toLowerCase(),
    );

    if (existing) {
      throw new Error("Email already exists");
    }

    const newUser: MockUser = {
      id: mockUsers.length + 1,
      name: String(body.name ?? ""),
      email: String(body.email ?? ""),
      password: String(body.password ?? ""),
      stateId: Number(body.stateId),
    };

    mockUsers.push(newUser);
    return sanitizeUser(newUser);
  }

  throw new Error(`Unsupported endpoint: ${method} ${endpoint}`);
}

function sanitizeUser(user: MockUser): ApiUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    stateId: user.stateId,
  };
}

export async function fetchAPI(endpoint: string, options?: RequestInit) {
  return mockRequest(endpoint, options);
}

async function fetchLiveAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getPlacesPage(params?: {
  page?: number;
  size?: number;
  sort?: string[];
}) {
  const page = params?.page ?? 0;
  const size = params?.size ?? 12;
  const sort = params?.sort ?? [];

  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("size", String(size));
  sort.forEach((value) => query.append("sort", value));

  return fetchLiveAPI<PagedResponse<ApiPlaceDto>>(`/api/v1/places?${query.toString()}`);
}

export async function getPlaceById(id: string) {
  return fetchLiveAPI<ApiPlaceDto>(`/api/v1/places/${id}`);
}

export async function deletePlaceById(id: string) {
  const response = await fetch(`${API_BASE_URL}/api/v1/places/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Delete failed: ${response.status}`);
  }

  return true;
}

export async function updatePlaceById(id: string, payload: UpdatePlacePayload) {
  const formData = new FormData();
  const allowedCategories = new Set(["Nature", "City", "Fun"]);
  const allowedTypes = new Set([
    "TOURIST_LANDMARK",
    "BEACH",
    "RESTAURANT",
    "ZOO",
    "HISTORICAL_SITE",
    "MUSEUM",
    "PARK",
    "MOUNTAIN",
    "FOREST",
    "WATERFALL",
    "ENTERTAINMENT",
    "SHOPPING_MALL",
  ]);

  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("city", String(payload.city));
  if (allowedCategories.has(payload.category)) {
    formData.append("category", payload.category);
  }
  formData.append("isFamilyFriendly", String(payload.isFamilyFriendly));
  formData.append("hasParking", String(payload.hasParking));
  formData.append("priceRange", payload.priceRange);
  formData.append("mapsLink", payload.mapsLink);
  formData.append("grade", String(Math.round(payload.grade)));
  if (payload.type && allowedTypes.has(payload.type)) {
    formData.append("type", payload.type);
  }
  // Backend expects multipart binary files for `imgs`; URL strings cause 400 Bad Request.
  // Keep existing server-side images unchanged unless real file upload support is added.

  const response = await fetch(`${API_BASE_URL}/api/v1/places/${id}`, {
    method: "PUT",
    body: formData,
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Update failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return (await response.json()) as ApiPlaceDto;
}

export async function createPlace(payload: CreatePlacePayload) {
  const formData = new FormData();
  const allowedCategories = new Set(["Nature", "City", "Fun"]);
  const allowedTypes = new Set([
    "TOURIST_LANDMARK",
    "BEACH",
    "RESTAURANT",
    "ZOO",
    "HISTORICAL_SITE",
    "MUSEUM",
    "PARK",
    "MOUNTAIN",
    "FOREST",
    "WATERFALL",
    "ENTERTAINMENT",
    "SHOPPING_MALL",
  ]);

  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("city", String(payload.city));
  formData.append("category", allowedCategories.has(payload.category) ? payload.category : "Nature");
  formData.append("isFamilyFriendly", String(payload.isFamilyFriendly));
  formData.append("hasParking", String(payload.hasParking));
  formData.append("priceRange", payload.priceRange);
  formData.append("mapsLink", payload.mapsLink);
  formData.append("grade", String(Math.round(payload.grade)));

  if (payload.type && allowedTypes.has(payload.type)) {
    formData.append("type", payload.type);
  }

  if (payload.createdBy?.trim()) {
    formData.append("createdBy", payload.createdBy.trim());
  }

  if (payload.createdAt?.trim()) {
    formData.append("createdAt", payload.createdAt.trim());
  }

  payload.images?.forEach((file) => {
    if (file.size > 0) {
      formData.append("images", file);
    }
  });

  const response = await fetch("/api/places", {
    method: "POST",
    body: formData,
    cache: "no-store",
  }).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Unknown network error";
    throw new Error(`Create failed: network error (${message})`);
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Create failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return (await response.json()) as ApiPlaceDto;
}

export async function getMockPlaces() {
  return fetchAPI("/api/v1/places") as Promise<MockPlace[]>;
}

export async function getMockTrips() {
  return fetchAPI("/api/v1/trips") as Promise<MockTrip[]>;
}

export async function getMockStates() {
  return fetchAPI("/api/v1/states") as Promise<MockState[]>;
}

export async function searchUserByEmail(email: string) {
  return fetchAPI("/api/v1/users/search", {
    method: "POST",
    body: JSON.stringify({ email }),
    headers: { "Content-Type": "application/json" },
  }) as Promise<ApiUser>;
}

export async function createUser(payload: {
  name: string;
  email: string;
  password: string;
  stateId: number;
}) {
  return fetchAPI("/api/v1/users", {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
  }) as Promise<ApiUser>;
}
