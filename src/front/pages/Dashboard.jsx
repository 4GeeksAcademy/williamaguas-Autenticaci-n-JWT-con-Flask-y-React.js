import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = sessionStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-body p-5">
              <h1 className="text-center mb-4">Panel Privado</h1>
              <div className="alert alert-success" role="alert">
                <h4 className="alert-heading">¡Bienvenido!</h4>
                <p>Has iniciado sesión correctamente.</p>
                <hr />
                {user && (
                  <p className="mb-0">
                    <strong>Email:</strong> {user.email}
                  </p>
                )}
              </div>
              <div className="text-center mt-4">
                <p className="lead">
                  Esta es una página privada. Solo los usuarios autenticados pueden verla.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
