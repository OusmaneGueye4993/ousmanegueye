// const SERVER_IP   = import.meta.env.VITE_SERVER_IP   || "127.0.0.1";
// const SERVER_PORT = import.meta.env.VITE_SERVER_PORT  || "8000";

// export const API_BASE_URL = `http://${SERVER_IP}:${SERVER_PORT}`;

// export function getImageUrl(imagePath) {
//   if (!imagePath) return null;
//   if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
//     return imagePath;
//   }
//   const cleanPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
//   return `${API_BASE_URL}${cleanPath}`;
// }


const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const API_BASE_URL = API_URL;

export function getImageUrl(imagePath) {
  if (!imagePath) return null;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const cleanPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${API_BASE_URL}${cleanPath}`;
}