import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";
function NotFound() {
  return (
    <>
      <MainLayout>
        <section className="container text-center py-5" >
          <h1 className="display-1 fw-bold">404</h1>
          <h3>Oops! Page Not Found</h3>
          <p className="text-muted">
            The page you are looking for does not exist.
          </p>
          <Link to="/" className="btn btn-primary mt-3" >
            Back To Home
          </Link>
        </section>
      </MainLayout>
    </>
  );
}
export default NotFound;
