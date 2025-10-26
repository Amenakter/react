import { NavLink } from "react-router-dom";

export default function Job({ job }) {
  const {
    salary,
    job_type,
    location,
    remote_or_onsite,
    company_name,
    job_title,
    logo,
    id,
  } = job;
  return (
    <div className="card bg-base-100 w-[45%] shadow-sm">
      <figure className="">
        <img src={logo} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{job_title}</h2>
        <p>{company_name}</p>
        <div className="card-actions justify-startmt-2">
          <div className="btn border-indigo-300">{job_type}</div>
          <div className="btn  border-violet-300">{remote_or_onsite}</div>
        </div>
        <div className="card-actions justify-between my-2">
          <p className="text-base">{location}</p>
          <p className="text-base">{salary}</p>
        </div>
        <div>
          <NavLink to={`/job/${id}`}>
            <button className="btn bg-linear-to-r/oklab from-indigo-400 to-violet-400 text-white">
              View Details
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}
