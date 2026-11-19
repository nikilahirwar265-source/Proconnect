import '../../Styles/Networks/UserEducations.css';


export function UserEducations({ Educations }) {
    return (
        <div className="education-container">

            <h2 className="education-heading">Education</h2>

            {Educations && Educations.length > 0 ? (
                Educations.map((Education) => {
                    return (
                        <div className="education-card" key={Education._id}>

                            <div className="education-icon">
                                <span>🎓</span>
                            </div>

                            <div className="education-details">

                                <div className="education-school">
                                    {Education.School}
                                </div>

                                <div className="education-degree">
                                    {Education.Degree}
                                    {Education.Field && (
                                        <span> · {Education.Field}</span>
                                    )}
                                </div>

                                <div className="education-duration">
                                    {Education.startMonth} {Education.startYear}
                                    {" - "}
                                    {Education.endMonth} {Education.endYear}
                                </div>

                                {Education.Grade && (
                                    <div className="education-grade">
                                        <strong>Grade:</strong> {Education.Grade}
                                    </div>
                                )}

                                {Education.Activity && (
                                    <div className="education-activity">
                                        <strong>Activities:</strong>
                                        <p>{Education.Activity}</p>
                                    </div>
                                )}

                            </div>

                        </div>
                    );
                })
            ) : (
                <p className="education-empty">
                    No education details added yet.
                </p>
            )}

        </div>
    );
}


