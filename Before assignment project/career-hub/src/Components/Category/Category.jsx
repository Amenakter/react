export default function Category({ category }) {
  const { logo, category_name, availability } = category;
  return (
    <div className="card card-dash bg-violet-50 w-96">
      <div className="card-body">
        <img src={logo} className="h-[80px] w-[80px] object-cover" alt="" />
        <h2 className="card-title pt-4">{category_name}</h2>
        <p>{availability}</p>
      </div>
    </div>
  );
}
