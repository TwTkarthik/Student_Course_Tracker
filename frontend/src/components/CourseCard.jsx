import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const progressColor =
    course.progress >= 75 ? '#10b981' : course.progress >= 40 ? '#f59e0b' : '#6366f1';

  return (
    <div className="course-card" onClick={() => navigate(`/courses/${course._id}`)}>
      <div className="course-card-header">
        <span className="course-code">{course.courseCode}</span>
        <div className="course-card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            className="btn-icon"
            title="Edit"
            onClick={() => onEdit(course)}
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-danger"
            title="Delete"
            onClick={() => onDelete(course._id)}
          >
            🗑️
          </button>
        </div>
      </div>

      <h3 className="course-name">{course.courseName}</h3>
      <p className="course-instructor">👤 {course.instructor}</p>
      <p className="course-semester">📅 {course.semester}</p>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-header">
          <span>Progress</span>
          <span style={{ color: progressColor, fontWeight: 600 }}>{course.progress}%</span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${course.progress}%`, background: progressColor }}
          />
        </div>
        <p className="progress-label">
          {course.completedAssignments}/{course.totalAssignments} assignments done
        </p>
      </div>
    </div>
  );
};

export default CourseCard;
