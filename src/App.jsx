import { Badge, Card } from "@radix-ui/themes";
import { FaRegClock, FaRegUser, FaArrowTrendUp } from "react-icons/fa6";

const ProjectsSection = ({ projects }) => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center gradient-text">
          Projects
        </h2>

        <div>
          {projects.map((project) => (
            <Card key={project.id}>
              <div>
                <div>
                  <div>
                    <h3>{project.name}</h3>
                    <div>
                      <FaRegClock />
                      {project.period}
                    </div>
                  </div>

                  <div>
                    <Badge>{project.role}</Badge>
                  </div>

                  <p>{project.summary}</p>

                  <div>
                    <h4>주요 성과</h4>
                    <ul>
                      {project.responsibilities.map((responsibility, index) => (
                        <li key={index}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>

                  {project.metrics && (
                    <div>
                      <h4>성과 지표</h4>
                      <div>
                        {project.metrics.users && (
                          <div>
                            <FaRegUser />
                            {project.metrics.users.toLocaleString()} users
                          </div>
                        )}
                        {project.metrics.teams && (
                          <div>
                            <FaRegUser />
                            <span>{project.metrics.teams} teams</span>
                          </div>
                        )}
                        {project.metrics.monthly_active_users && (
                          <div>
                            <FaArrowTrendUp />
                            <span>
                              {project.metrics.monthly_active_users} MAU
                            </span>
                          </div>
                        )}
                        {project.metrics.peak_rps && (
                          <div>
                            <FaArrowTrendUp />
                            <span>{project.metrics.peak_rps} RPS</span>
                          </div>
                        )}
                        {project.metrics.peak_rps && (
                          <div>
                            <FaArrowTrendUp />
                            <span>{project.metrics.peak_rps} RPS</span>
                          </div>
                        )}
                        {project.metrics.p95_latency_ms && (
                          <div>
                            <FaRegClock />
                            <span>p95: {project.metrics.p95_latency_ms}ms</span>
                          </div>
                        )}
                        {project.metrics.availability && (
                          <div>
                            <FaArrowTrendUp />
                            <span>{project.metrics.availability} uptime</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    {Object.entries(project.stack).map(([category, techs]) =>
                      techs?.map((tech, techIndex) => (
                        <Badge
                          key={`${category}-${techIndex}`}
                          variant="outline"
                        >
                          {tech}
                        </Badge>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
