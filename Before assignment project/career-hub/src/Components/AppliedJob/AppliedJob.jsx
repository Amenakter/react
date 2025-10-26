import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getAppliedList } from "../Utilities/Utilities";
import Job from "../Job/Job";

export default function AppliedJob() {
  const [appliedJObs, setAppliedJObs] = useState([]);
  const jobs = useLoaderData();

  useEffect(() => {
    const getjobs = getAppliedList();
    const jobsPars = getjobs.map((id) => parseInt(id));

    const getjob = jobs.filter((job) => jobsPars.includes(job.id));

    setAppliedJObs(getjob);
  }, []);

  return (
    <div>
      <div className="bg-[url(./assets/Group.png)] h-[400px] flex items-center justify-center">
        <h1 className="text-3xl font-bold ">Appliede Jobs</h1>
        {/* <h1>Job:{appliedJOb.length}</h1> */}
      </div>

      <div className="flex gap-5 my-18">
        {appliedJObs.map((job) => (
          <Job job={job} key={job.id}></Job>
        ))}
      </div>
    </div>
  );
}
