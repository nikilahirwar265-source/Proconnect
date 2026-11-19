
import React, { useState, useEffect, useRef } from "react";
import { EducationsEditButton } from "./educationEditButton";
import { EducationDeleteButton } from "./educationDeleteButton"
import "../../Styles/Educations.css";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import AddSharpIcon from '@mui/icons-material/AddSharp';

export function Educations({ userProfileId }) {
    const [open, setOpen] = useState(false);
    const [scroll, setScroll] = useState("paper");
    const years = [
        1925, 1926, 1927, 1928, 1929, 1930, 1931, 1932, 1933, 1934, 1935, 1936, 1937, 1938, 1939, 1940, 1941, 1942, 1943, 1944,
        1945, 1946, 1947, 1948, 1949, 1950, 1951, 1952, 1953, 1954, 1955, 1956, 1957, 1958, 1959, 1960, 1961, 1962, 1963, 1964,
        1965, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984,
        1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004,
        2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024,
        2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036
    ];
    const months = ["January", "February", "March", "April", "May", "June", "July",
        "August", "September", "October", "November", "December"];

    const [education, setEducation] = useState({
        School: "", Degree: "", Field: "", startMonth: "", startYear: "", endMonth: "",
        endYear: "", Grade: "", Activity: ""
    });
    const [userEducations, setUserEducations] = useState([]);
    const [educationRefresh, setEducationRefresh] = useState(0);

    const getEducation = async () => {
        console.log("getEducation was called");
        if (!userProfileId) return;
        try {
            const res = await fetch("http://localhost:8080/userProfile/showEducations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,

                })
            });
            const response = await res.json();
            const data = response.Data.educations;
            setUserEducations(data);
        } catch (err) {
            console.log(err);
        }
    };


    // State update hone ke baad chalega
    useEffect(() => {
        getEducation();
    }, [userProfileId, educationRefresh]);


    const handleClickOpen = (scrollType) => () => {
        setOpen(true);
        setScroll(scrollType);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setEducation((prev) => ({
            ...prev,
            [name]: value
        }));
    };



    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            e.preventDefault();

            const res = await fetch("http://localhost:8080/userProfile/Educations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                    Education: education

                })
            });
            getEducation();

            setEducation("");
        } catch (err) {
            console.log(err);

        }

        handleClose();
    };

    const descriptionElementRef = useRef(null);

    useEffect(() => {
        if (open) {
            const { current: descriptionElement } =
                descriptionElementRef;

            if (descriptionElement !== null) {
                descriptionElement.focus();
            }
        }
    }, [open]);

    return (<>
        <div >
            <div className="education-header">
                <h3>Education</h3>
                <AddSharpIcon className="add-icon" sx={{ fontSize: 40 }} onClick={handleClickOpen("paper")} />
            </div>



            <Dialog
                open={open}
                onClose={handleClose}
                scroll={scroll}
                fullWidth
                maxWidth="sm"
                aria-labelledby="scroll-dialog-title"
            >

                <DialogTitle
                    id="scroll-dialog-title"
                    sx={{
                        fontSize: "24px",
                        fontWeight: "600",
                        borderBottom: "1px solid #e0e0e0",
                        padding: "18px 24px"
                    }}
                >
                    add education
                </DialogTitle>


                <DialogContent
                    dividers
                    sx={{
                        maxHeight: "65vh",
                        overflowY: "auto",
                        padding: "25px"
                    }}
                >

                    <form
                        onSubmit={handleSubmit}
                        className="education-form"
                    >

                        {/* School */}

                        <div className="form-group">
                            <label htmlFor="school">
                                School / University Name
                            </label>

                            <input
                                id="school"
                                type="text"
                                name="School"
                                placeholder="Enter university name"
                                value={education.School}
                                onChange={handleChange}
                            />
                        </div>


                        {/* Degree */}

                        <div className="form-group">
                            <label htmlFor="degree">
                                Degree
                            </label>

                            <input
                                id="degree"
                                type="text"
                                name="Degree"
                                placeholder="Example: B.Tech"
                                value={education.Degree}
                                onChange={handleChange}
                            />
                        </div>


                        {/* Field */}

                        <div className="form-group">
                            <label htmlFor="field">
                                Field of Study
                            </label>

                            <input
                                id="field"
                                type="text"
                                name="Field"
                                placeholder="Example: Computer Science"
                                value={education.Field}
                                onChange={handleChange}
                            />
                        </div>


                        {/* Start Date + Year */}
                        Start Date
                        <div className="two-column">

                            <div className="form-group">


                                <InputLabel>Month</InputLabel>
                                <Select


                                    name="startMonth"
                                    value={education.startMonth}
                                    label="Month"
                                    onChange={handleChange}
                                >
                                    <MenuItem>
                                        <em>Month</em>
                                    </MenuItem>
                                    {months.map((month) => {
                                        return (
                                            <MenuItem key={month} value={month}>{month}</MenuItem>
                                        );
                                    })}



                                </Select>
                            </div>


                            <div className="form-group">
                                <InputLabel >Year</InputLabel>
                                <Select
                                    name="startYear"
                                    value={education.startYear}
                                    label="Year"
                                    onChange={handleChange}
                                ><MenuItem>
                                        <em>Year</em>
                                    </MenuItem>
                                    {
                                        years.map((year) => {

                                            return <MenuItem key={year} value={year}>{year}</MenuItem>


                                        })
                                    }
                                </Select>

                            </div>

                        </div>

                        End Date (or expected)
                        {/* End Date + Year */}

                        <div className="two-column">

                            <div className="form-group">
                                <InputLabel >Month</InputLabel>

                                <Select

                                    name="endMonth"
                                    value={education.endMonth}
                                    label="Month"
                                    onChange={handleChange}
                                >
                                    <MenuItem>
                                        <em>Month</em>
                                    </MenuItem>
                                    {months.map((month) => {
                                        return (
                                            <MenuItem key={month} value={month}>{month}</MenuItem>
                                        );
                                    })}


                                </Select>
                            </div>


                            <div className="form-group">
                                <InputLabel >Year</InputLabel>
                                <Select
                                    name="endYear"
                                    value={education.endYear}
                                    label="Year"
                                    onChange={handleChange}
                                >
                                    <MenuItem>
                                        <em>Year</em>
                                    </MenuItem>
                                    {
                                        years.map((year) => {
                                            return <MenuItem key={year} value={year}>{year}</MenuItem>
                                        })
                                    }

                                </Select>
                            </div>

                        </div>


                        {/* Grade */}

                        <div className="form-group">
                            <label htmlFor="grade">
                                Grade
                            </label>

                            <input
                                id="grade"
                                type="text"
                                name="Grade"
                                placeholder="Example: 8.5 CGPA"
                                value={education.Grade}
                                onChange={handleChange}
                            />
                        </div>


                        {/* Activity */}

                        <div className="form-group">
                            <label htmlFor="activity">
                                Activities
                            </label>
                            <textarea
                                id="activity"
                                name="Activity"
                                placeholder="Enter your activities, achievements..."
                                value={education.Activity}
                                onChange={handleChange}
                                rows="4"
                            />
                        </div>

                    </form>

                </DialogContent>


                <DialogActions
                    sx={{
                        padding: "15px 24px",
                        borderTop: "1px solid #e0e0e0",
                        gap: "10px"
                    }}
                >

                    <Button
                        onClick={handleClose}
                        variant="outlined"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        form="education-form"
                        variant="contained"
                        onClick={handleSubmit}
                    >
                        Save Education
                    </Button>

                </DialogActions>

            </Dialog>



            <div className="education-container">



                {userEducations && userEducations.length > 0 ? (
                    <div className="education-list">
                        {userEducations.map((Education, index) => (
                            <div className="education-card" key={Education._id || index}>
                                <div className="education-icon">
                                    <span>🎓</span>
                                </div>

                                <div className="education-details">


                                    <p className="education-school">
                                        {Education.School}
                                    </p>

                                    {Education.Grade && (
                                        <p className="education-grade">
                                            Grade: {Education.Grade}
                                        </p>
                                    )}

                                    <div className="education-duration">
                                        <span>
                                            {Education.startMonth} {Education.startYear}
                                        </span>

                                        <span className="education-duration-separator">
                                            —
                                        </span>

                                        <span>
                                            {Education.endMonth} {Education.endYear}
                                        </span>
                                    </div>
                                    <p>Activity<h4 className="education-activity">{Education.Activity}</h4></p>
                                </div>

                                <div className="education-actions">
                                    <span onClick={getEducation}>
                                        <EducationsEditButton
                                            EducationData={Education}
                                        />
                                    </span>

                                    <span onClick={getEducation}>
                                        <EducationDeleteButton
                                            userProfileId={userProfileId}
                                            EducationId={Education._id}
                                        />
                                    </span>
                                </div>

                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="education-empty">
                        <p>No education details added yet.</p>
                    </div>
                )}

            </div>

        </div>

    </>
    );
}