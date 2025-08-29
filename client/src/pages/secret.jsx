import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Secret = () => {
  const [secret, setSecret] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const fetchSecret = async () => {
      try {
        const secret = await axios.get("http://localhost:5000/secret");
        setSecret(secret.data);
        setLoading(false);
      } catch (e) {
        navigate("/login");
      }
    };
    fetchSecret();
  }, []);

  const handleLogout = async () => {
    try {
      const logout = await axios.post("http://localhost:5000/logout");
      console.log(logout.data);
      navigate("/login");
    } catch (e) {
      console.log("could not logout ");
    }
  };

  return (
    <>
      {!loading && (
        <div>
          <h1>This is the secret page</h1>
          <h3>{secret}</h3>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </>
  );
};

export default Secret;
