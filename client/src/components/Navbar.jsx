import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navbar({ sidebarOpen, setSidebarOpen }) {
    return (
        <nav className="navbar navbar-dark bg-dark fixed-top">
            <div className="container-fluid h-100 px-3 px-md-4">

                {/* Left */}
                <div className="d-flex align-items-center">
        
                    {/* Menu Button */}
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="btn btn-dark d-md-none me-2"
                    >
                        {sidebarOpen ? (
                            <i className="bi bi-x-lg fs-5"></i>
                        ) : (
                            <i className="bi bi-list fs-4"></i>
                        )}
                    </button>

                    {/* Dashboard Title */}
                    <h1 className="h5 text-white mb-0 ">
                        My Dashboard
                    </h1>

                </div>

                {/* Right */}
                <div className="d-flex align-items-center gap-3">

                    {/* Notification */}
                    <button
                        type="button"
                        className="btn btn-dark position-relative"
                    >
                        <i className="bi bi-bell fs-5"></i>

                        {/* Notification Dot */}
                        <span
                            className="position-absolute top-0 start-100
                                       translate-middle p-1
                                       bg-danger border border-light
                                       rounded-circle"
                        >
                            <span className="visually-hidden">
                                New notifications
                            </span>
                        </span>
                    </button>

                    {/* User */}
                    <div className="d-none d-sm-flex align-items-center gap-2">

                        {/* User Circle */}
                        <div
                            className="rounded-circle bg-primary text-white
                                       d-flex align-items-center
                                       justify-content-center fw-bold"
                            style={{
                                width: "36px",
                                height: "36px",
                            }}
                        >
                            U
                        </div>

                        {/* User Name */}
                        <span className="text-white small">
                            User
                        </span>

                    </div>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;
