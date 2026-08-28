import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Dashboard() {
    const [course, setCourse] = useState("");
    const [description, setDescription] = useState("");
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    //fetch API
    const fetchCourses = async () => {
        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/get-course/"
            );

            const data = await response.json();

            if (response.ok && data.success) {
                const formattedCourses = data.courses.map((item) => ({
                    id: item.id,
                    course: item.course_name,
                    description: item.description,
                }));

                setCourses(formattedCourses);
            } else {
                alert(data.message || "Failed to fetch courses");
            }
        } catch (error) {
            console.error("Error fetching courses:", error);
            alert("Something went wrong while fetching courses");
        }
    };
    // fetch components loads
    useEffect(() => {
        fetchCourses();
    })

    // Add Course
    const addCourse = async () => {
        if (course.trim() === "" || description.trim() === "") {
            alert("Please enter Course and Description");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/create-course/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        course_name: course,
                        description: description,
                    }),
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {
                // Add newly created course to the UI
                const newCourse = {
                    id: data.course.id,
                    course: data.course.course_name,
                    description: data.course.description,
                };

                setCourses((prevCourses) => [
                    newCourse,
                    ...prevCourses,
                ]);

                // Clear form
                setCourse("");
                setDescription("");

                // Close modal
                document.getElementById("closeModal").click();
            } else {
                alert(data.message || "Failed to create course");
            }
        } catch (error) {
            console.error("Error creating course:", error);
            alert("Something went wrong while creating the course");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid bg-light min-vh-100 p-4">

            {/* Add Course Button */}
            <div className="mb-4">
                <button
                    className="btn btn-success"
                    data-bs-toggle="modal"
                    data-bs-target="#addCourseModal"
                >
                    + Add Course
                </button>
            </div>

            {/* Add Course Modal */}
            <div
                className="modal fade"
                id="addCourseModal"
                tabIndex="-1"
                aria-labelledby="addCourseModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">

                        {/* Modal Header */}
                        <div className="modal-header bg-primary text-white">
                            <h5
                                className="modal-title"
                                id="addCourseModalLabel"
                            >
                                Add Course
                            </h5>

                            <button
                                type="button"
                                className="btn-close btn-close-white"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>

                        {/* Modal Body */}
                        <div className="modal-body">

                            {/* Course */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Course
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter course name"
                                    value={course}
                                    onChange={(e) =>
                                        setCourse(e.target.value)
                                    }
                                />
                            </div>

                            {/* Description */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Description
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder="Enter course description"
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                />
                            </div>

                        </div>

                        {/* Modal Footer */}
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                                id="closeModal"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className="btn btn-success"
                                onClick={addCourse}
                            >
                                OK
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* Course Cards */}
            <div className="row">
                {courses.map((item) => (
                    <div
                        className="col-md-4 col-lg-3 mb-4"
                        key={item.id}
                    >
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title">
                                    {item.course}
                                </h5>

                                <p className="card-text text-muted">
                                    {item.description}
                                </p>

                                <button className="btn btn-primary btn-sm">
                                    View Course
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default Dashboard;
