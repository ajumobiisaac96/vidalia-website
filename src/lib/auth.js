export function isLoggedIn() {
  if (typeof window === "undefined") return false;
  return !!sessionStorage.getItem("auth_user");
}
