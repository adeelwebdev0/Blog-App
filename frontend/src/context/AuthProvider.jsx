import {
  Children,
  createContext,
  useState,
  useEffect,
  useContext,
} from "react";
import axios from "axios";
const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/blog/all-blogs/",
          {
            withCredentials: true,
          },
        );

        console.log(response);
        setBlogs(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div>
      <AuthContext.Provider value={{ blogs }}>{children}</AuthContext.Provider>
    </div>
  );
};
const useAuth = () => useContext(AuthContext);
export { AuthContext, AuthProvider, useAuth };
