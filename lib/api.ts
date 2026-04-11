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

export interface ApiFavoriteDto {
  id: number;
  user: string;
  place: string;
  city: number;
  tripType: string;
  targetGroup: string;
  budgetLevel: string;
  preferences: string;
  places: string[];
}

export interface ApiTripPlaceDto {
  id: number;
  trip: string;
  place: string | ApiPlaceDto;
  orderInTrip: number;
}

export interface ApiCityDto {
  id: number;
  name: string;
  state: number;
}

export interface MatchTripDto {
  id: string;
  title: string;
  description: string;
  maxPeople: number;
  currentPeople: number;
  meetingPoint: string;
  tripDate: string;
  estimatedDays: number;
  contactInfo: string;
  status: string;
}

export interface ApiTripDto {
  tripId: string;
  city: number;
  tripType: string;
  targetGroup: string;
  budgetLevel: string;
  preferences: string;
  createdAt: string;
  matchTrip?: MatchTripDto;
  places: ApiTripPlaceDto[];
}

export interface UpdateTripPayload {
  city?: number;
  tripType?: string;
  targetGroup?: string;
  budgetLevel?: string;
  preferences?: string;
  places?: string[];
  creator?: string;
  title?: string;
  description?: string;
  maxPeople?: number;
  currentPeople?: number;
  meetingPoint?: string;
  tripDate?: string;
  estimatedDays?: number;
  contactInfo?: string;
  status?: string;
}

// Shape returned by PUT /api/v1/trips/{id} — matches backend response
export interface UpdateTripResponse {
  tripId: string;
  city: number;
  tripType: string;
  targetGroup: string;
  budgetLevel: string;
  createdAt: string;
  matchTrip?: MatchTripDto;
  places?: ApiTripPlaceDto[];
}

export interface CreateTripPayload {
  city: number;
  tripType: string;
  targetGroup: string;
  budgetLevel: string;
  preferences: string;
  places: string[];
  creator: string;
  title: string;
  description: string;
  maxPeople: number;
  currentPeople: number;
  meetingPoint: string;
  tripDate: string;
  estimatedDays: number;
  contactInfo: string;
}

export interface CreateFavoritePayload {
  user: string;
  city: number;
  tripType: string;
  targetGroup: string;
  budgetLevel: string;
  preferences: string;
  places: string[];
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
    const errorBody = await response.text().catch(() => "");
    throw new Error(
      `Request failed: ${response.status} ${response.statusText}${errorBody ? ` – ${errorBody}` : ""}`.trim(),
    );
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

export async function getCitiesPage(params?: {
  page?: number;
  size?: number;
  sort?: string[];
}) {
  const page = params?.page ?? 0;
  const size = params?.size ?? 100; // Enough size to get most cities by default
  const sort = params?.sort ?? [];

  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("size", String(size));
  sort.forEach((value) => query.append("sort", value));

  return fetchLiveAPI<PagedResponse<ApiCityDto>>(`/api/v1/citys?${query.toString()}`);
}

export async function getPlaceById(id: string) {
  return fetchLiveAPI<ApiPlaceDto>(`/api/v1/places/${id}`);
}

export async function getTripsPage(params?: {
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

  return fetchLiveAPI<PagedResponse<ApiTripDto>>(`/api/v1/trips?${query.toString()}`);
}

export async function getTripById(id: string) {
  return fetchLiveAPI<ApiTripDto>(`/api/v1/trips/${id}`);
}

export async function createTrip(payload: CreateTripPayload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/trips`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Trip create failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return (await response.json()) as ApiTripDto;
}

export async function updateTripById(id: string, payload: UpdateTripPayload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/trips/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Trip update failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return (await response.json()) as UpdateTripResponse;
}

export async function deleteTripById(id: string) {
  const response = await fetch(`${API_BASE_URL}/api/v1/trips/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Trip delete failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return true;
}

export interface JoinTripPayload {
  tripId: string;
  userId: string;
}

export async function joinTrip(payload: JoinTripPayload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/trips/join`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Join trip failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return true;
}

export interface GenerateGroupsPayload {
  cityId: number;
  hasParking: boolean;
  isFamilyFriendly: boolean;
  priceRange: string;
  type?: string;  // Made optional - backend fails if empty string sent
  groupSize: number;
}

export interface GeneratedGroup {
  filters: {
    cityId: number;
    hasParking: boolean;
    isFamilyFriendly: boolean;
    priceRange: string;
    type: string;
    groupSize: number;
  };
  places: ApiPlaceDto[];
}

export async function generatePlaceGroups(payload: GenerateGroupsPayload) {
  const response = await fetch(`${API_BASE_URL}/api/v1/places/generate-groups`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Generate groups failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return (await response.json()) as GeneratedGroup[];
}

export async function getFavoritesPage(params?: {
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

  return fetchLiveAPI<PagedResponse<ApiFavoriteDto>>(`/api/v1/favorites?${query.toString()}`);
}

export async function getFavoriteById(id: number) {
  return fetchLiveAPI<ApiFavoriteDto>(`/api/v1/favorites/${id}`);
}

export async function createFavorite(payload: CreateFavoritePayload) {
  return fetchLiveAPI<ApiFavoriteDto>("/api/v1/favorites", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function deleteFavoriteById(id: number) {
  const response = await fetch(`${API_BASE_URL}/api/v1/favorites/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Favorite delete failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
  }

  return true;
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
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Place delete failed: ${response.status} ${response.statusText}${errorText ? ` - ${errorText}` : ""}`.trim(),
    );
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
  if (!payload.images || payload.images.length === 0) {
    throw new Error("Create failed: backend currently requires at least one image file.");
  }

  if (!payload.createdBy?.trim()) {
    throw new Error("Create failed: backend requires createdBy UUID.");
  }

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

  formData.append("createdBy", payload.createdBy.trim());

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
