import './ProjectList.css';

export function ProjectList({ projects }) {
    return (
        <div className="projectList">
            {projects.map((project, index) => (
                <div key={index}>
                    <img src={project.img}/>
                </div>
            ))}
        </div>
    )
}
