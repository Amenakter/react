import { useLoaderData, useParams } from "react-router-dom";
import { addAppliedList } from "../Utilities/Utilities";

export default function JobDetails({ perams }) {
  const { jobId } = useParams(perams);

  const jobs = useLoaderData();
  //   const jobsIdInt = jobs.filter((job) => parseInt(job.id));
  const id = parseInt(jobId);
  const jobttt = jobs.find((job) => job.id === id);

  const {
    experiences,
    educational_requirements,
    job_responsibility,
    job_description,
    salary,
    contact_information,
    job_title,
  } = jobttt;
  console.log(jobttt);

  const handleApplied = (id) => {
    addAppliedList(id);
  };
  return (
    <div>
      <div className="bg-[url(./assets/Group.png)] h-[400px] flex items-center justify-center">
        <h1 className="text-3xl font-bold ">Job Details</h1>
      </div>
      <div className="my-16 flex gap-18">
        <div className="w-[70%]">
          <p className="text-xl">
            <strong>Job Description: </strong>
            {job_description}
          </p>
          <p className="my-8 text-xl">
            <strong>Job Responsibility: </strong>
            {job_responsibility}
          </p>
          <p className="text-xl">
            <strong>Educational Requirements: </strong>
            {educational_requirements}
          </p>
          <p className="mt-8 text-xl">
            <strong>Experiences: </strong>
            {experiences}
          </p>
        </div>
        <div className="w-[30%] bg-violet-100 p-8 rounded-2xl">
          <h1 className="text-xl font-semibold ">Job Details</h1>
          <div className="divider border-dashed"></div>
          <p className="mb-2 p-2">
            <strong>SALARY : </strong>
            {salary}
          </p>
          <p className="mb-2 p-2">
            <strong>TITLE : </strong>
            {job_title}
          </p>
          <h1 className="text-xl font-semibold ">Contact Information</h1>
          <div className="divider border-dashed"></div>
          {/* {Object.entries(contact_information).map(([key, value])) => (
            <div key={index}>
              <p>Phone: {info.phone}</p>
              <p>Email: {info.email}</p>
              <p>Address: {info.address}</p>
            </div>;
          ))} */}

          {Object.entries(contact_information).map(([key, value]) => (
            <div key={key} className="mb-2 p-2">
              <p>
                <strong>{key.toUpperCase()} : </strong>
                {value}
              </p>
            </div>
          ))}
          <div>
            <button
              onClick={() => handleApplied(id)}
              className="btn bg-linear-to-r/oklab from-indigo-400 to-violet-400 text-white w-[100%] mt-5"
            >
              Appy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
