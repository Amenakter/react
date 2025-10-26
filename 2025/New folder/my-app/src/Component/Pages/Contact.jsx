import useInputState from "../../customHook";

export default function Contact() {
  // const [email, setEmail] = useState(null);
  // const [name, setName] = useState(null);
  // const [password, setPassword] = useState(null);
  // const [error, setError] = useState(null);

  // console.log(email, name, password);

  // const submitHandler = (e) => {
  //   e.preventDefault();
  //   const name = e?.target?.name?.value;
  //   const email = e?.target?.email?.value;
  //   const password = e?.target?.password?.value;
  //   setEmail(email);
  //   setName(name);
  //   setPassword(password);

  //   if (password.length < 6) {
  //     setError("Password must be 6 character");
  //   } else {
  //     setError("");
  //   }
  // };

  // const [name, handleNameChange] = useInputState("");

  const name = useInputState(null);
  const email = useInputState(null);
  const Pass = useInputState(null);
  // const name = useInputState("Amena");

  console.log(name);
  const handleSubmit = (e) => {
    console.log(name.value);
    console.log(email.value);
    console.log(Pass.value);
    e.preventDefault();
  };
  return (
    <div className="p-24">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          {...name}
          placeholder="Type here"
          name="name"
          class="input"
        />{" "}
        <br></br>
        <br></br>
        <input
          type="email"
          placeholder="Type here"
          name="email"
          class="input"
          required
          {...email}
        />
        <br></br>
        <br></br>
        <input
          type="password"
          placeholder="Type here"
          name="password"
          class="input"
          required
          {...Pass}
        />
        <br></br>
        <br></br>
        <input type="submit" value="Submit" class="btn" />
        {/* {error && <p className="text-red-800">{error}</p>} */}
      </form>
    </div>
  );
}
