import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export const Navbar = () => {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const navigate = useNavigate();

	useEffect(() => {
		const token = sessionStorage.getItem("token");
		setIsAuthenticated(!!token);
	}, []);

	const handleLogout = () => {
		sessionStorage.removeItem("token");
		sessionStorage.removeItem("user");
		setIsAuthenticated(false);
		navigate("/login");
	};

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Ir a Home</span>
				</Link>
				<div className="ml-auto">
					{isAuthenticated ? (
						<>
							<Link to="/dashboard" className="me-2">
								<button className="btn btn-success">Dashboard</button>
							</Link>
							<button onClick={handleLogout} className="btn btn-danger">
								Cerrar Sesión
							</button>
						</>
					) : (
						<>
							<Link to="/login" className="me-2">
								<button className="btn btn-primary">Iniciar Sesión</button>
							</Link>
							<Link to="/register">
								<button className="btn btn-secondary">Registrarse</button>
							</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	);
};