import React from "react";

const Sidebar = () => {
    return (
        <div
            style={{
                width: "250px", height: "100vh", position: "fixed", top: 0, left: 0, backgroundColor: "#212529", color: "white", display: "flex",
                flexDirection: "column",
                padding: "20px 15px",
            }}
        >
            {/* Dashboard */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px 15px",
                    marginBottom: "8px",
                    marginTop: "60px",
                    borderRadius: "8px",
                    color: "white",
                    cursor: "pointer",
                    transition: "0.2s",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#2375f0";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                }}
            >
                <i className="bi bi-speedometer2 fs-5"></i>
                <span>Dashboard</span>
            </div>

            {/* Courses */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px 15px",
                    marginBottom: "8px",
                    borderRadius: "8px",
                    color: "#ffffff",
                    cursor: "pointer",
                    transition: "0.2s",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#2375f0";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                }}
            >
                <i className="bi bi-book-fill fs-5"></i>
                <span>Courses</span>
            </div>

            {/* Logout */}
            <div
                style={{
                    marginTop: "auto",
                    borderTop: "1px solid #495057",
                    paddingTop: "15px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "12px 15px",
                        borderRadius: "8px",
                        color: "#ffffff",
                        cursor: "pointer",
                    }}
                >
                    <i className="bi bi-box-arrow-right fs-5"></i>
                    <span>Logout</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;