import Cookies from "js-cookie";

export const handleLogout = (router) => {
  Cookies.remove("token"); // delete token
  router.push("/login"); // redirect to login
};
