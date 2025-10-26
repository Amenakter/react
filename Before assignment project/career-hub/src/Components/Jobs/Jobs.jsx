import { useEffect, useState } from "react";
import Job from "../Job/Job";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("./jobs.json")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);
  return (
    <div className="my-18">
      <h1 className="text-6xl font-bold text-center">Featured Jobs</h1>
      <p className="text-center mt-4">
        Explore thousands of job opportunities with all the information you
        need. Its your future
      </p>
      <div className="flex flex-wrap gap-6 mt-16">
        {jobs.map((job) => (
          <Job job={job} key={job.id}></Job>
        ))}
      </div>
    </div>
  );
}
