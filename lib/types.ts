/* ========== Auth Types ========== */

export interface RegisterBody {
  email: string;
  password: string;
  firstName: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface VerifyOtpBody {
  email: string;
  otp: string;
}

export interface SendOtpBody {
  email: string;
}

export interface VerifyOtpLoginBody {
  email: string;
  otp: string;
  purpose?: 'password-reset';
}

export interface ResetPasswordBody {
  email: string;
  otp: string;
  newPassword: string;
}

export interface GoogleAuthBody {
  email: string;
  name: string;
  image?: string;
  idToken?: string;
}

export interface RefreshTokenBody {
  refreshToken: string;
}

export interface AuthUser {
  id: string;
  firstName: string;
  email: string;
  role: { name: string };
  image?: string;
  credits?: number;
  createdAt?: string;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export interface RegisterResponse {
  user: AuthUser;
  otp: string;
}

export interface SendOtpResponse {
  otp: string;
  email: string;
  isNewUser: boolean;
}

export interface VerifyOtpResponse {
  refreshToken?: string;
  resetToken?: string;
  verified: boolean;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface GoogleAuthResponse extends AuthResponse {}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface LogoutResponse {
  message: string;
}

/* ========== User Types ========== */

export interface UserProfile {
  id: string;
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  image?: string;
  dob?: string;
  gender?: Gender;
  city?: string;
  state?: string;
  country?: string;
  role: { name: string };
  credits: number;
  birthDetails?: BirthDetails;
  chartData?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface BirthDetails {
  fullName?: string;
  dateOfBirth?: string;
  timeOfBirth?: string;
  placeOfBirth?: string;
}

export type Gender = 'MALE' | 'FEMALE' | 'OTHER';

export interface UpdateProfileBody {
  firstName?: string;
  lastName?: string;
  phone?: string;
  dob?: string;
  gender?: Gender;
  city?: string;
  state?: string;
  country?: string;
  image?: string;
  birthDetails?: BirthDetails;
  chartData?: Record<string, unknown>;
}

export interface CreditsResponse {
  credits: number;
}

export interface ClaimDailyResponse {
  credits: number;
}

export interface AddCreditsBody {
  amount: number;
  packageId?: string;
}

export interface DeductCreditsBody {
  amount: number;
}

export interface FcmTokenBody {
  token: string;
}

/* ========== Payment Types ========== */

export interface CreditPackage {
  id: string;
  credits: number;
  price: number;
  label: string;
  isBestValue?: boolean;
}

export interface CreateOrderBody {
  packageId: string;
}

export interface CreateOrderResponse {
  order: { id: string; amount: number; currency: string };
  key: string;
}

export interface VerifyPaymentBody {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface VerifyPaymentResponse {
  credits: number;
  creditsAdded: number;
  alreadyProcessed: boolean;
}

export interface UpdateOrderStatusBody {
  razorpay_order_id: string;
  status: 'cancelled' | 'failed';
}

export interface GenerateSessionResponse {
  sessionId: string;
  expiresIn: number;
}

export interface VerifySessionBody {
  sessionId: string;
}

export interface VerifySessionResponse {
  email: string;
}

/* ========== Chat Types ========== */

export type MessageRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  role: MessageRole;
  content: string;
  timestamp?: string;
}

export interface Chat {
  _id: string;
  userId: string;
  title: string;
  persona: Persona;
  isActive: boolean;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export type Persona = 'Tejas' | 'Raani';

export interface ChatHistoryQuery {
  userId?: string;
  page?: number;
  limit?: number;
}

export interface ChatHistoryResponse {
  chats: Chat[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

export interface SaveChatBody {
  messages: ChatMessage[];
  title?: string;
  chatId?: string;
  persona?: Persona;
}

export interface SaveChatResponse {
  chat: Chat;
}

export interface DeleteChatBody {
  chatId: string;
}

export interface ChatInferenceBody {
  chartData: Record<string, unknown>;
  messages: ChatMessage[];
  persona?: Persona;
  pastConversationsSummary?: string;
  sessionId?: string;
}

export interface ChatInferenceResponse {
  response: string;
}

/* ========== Location Types ========== */

export interface State {
  id: number;
  name: string;
  code: string;
}

export interface District {
  id: number;
  name: string;
  state_id: number;
}

export interface GeocodeBody {
  city?: string;
  state?: string;
  place?: string;
}

export interface GeocodeResponse {
  latitude: number;
  longitude: number;
  timezone: number;
  place: string;
  source: 'nominatim' | 'opencage' | 'local';
}

/* ========== Admin Types ========== */

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'BLOCKED' | 'DELETED';

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  credits: number;
  authProvider: string;
  createdAt: string;
  userStatus: UserStatus;
}

export interface AdminSetCreditsBody {
  userId: string;
  credits: number;
}

export interface AdminSetCreditsResponse {
  id: string;
  email: string;
  firstName: string;
  credits: number;
}

/* ========== Role & Permission Types ========== */

export interface Permission {
  id: string;
  name: string;
  description?: string;
}

export interface RolePermission {
  id: string;
  roleId: string;
  permissionId: string;
  permission: Permission;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  rolePermissions: RolePermission[];
  _count: { users: number };
}

export interface CreateRoleBody {
  name: string;
  description?: string;
}

export interface UpdateRoleBody {
  name?: string;
  description?: string;
}

export interface AssignPermissionsBody {
  permissionIds: string[];
}

export interface CreatePermissionBody {
  name: string;
  description?: string;
}

export interface UpdatePermissionBody {
  name?: string;
  description?: string;
}

/* ========== WebSocket Types ========== */

export interface SocketChatMessage {
  chartData: Record<string, unknown>;
  messages: ChatMessage[];
  persona?: Persona;
  pastConversationsSummary?: string;
  sessionId?: string;
}

export interface SocketTokenEvent {
  token: string;
}

export interface SocketErrorEvent {
  message: string;
}

/* ========== API Response Wrapper ========== */

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface ApiError {
  success: false;
  message: string;
}

/* ========== JWT Payload ========== */

export interface JwtPayload {
  id: string;
  email: string;
  role: string;
  permissions: string[];
  iat: number;
  exp: number;
}
