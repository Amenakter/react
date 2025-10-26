export default function Reuseable() {
  return (
    <div className="p-24">
      <form>
        <input type="text" placeholder="Type here" name="name" class="input" />{" "}
        <br></br>
        <br></br>
        <input
          type="email"
          placeholder="Type here"
          name="email"
          class="input"
          required
        />
        <br></br>
        <br></br>
        <input
          type="password"
          placeholder="Type here"
          name="password"
          class="input"
          required
        />
        <br></br>
        <br></br>
        <input type="submit" value="Submit" class="btn" />
        {/* {error && <p className="text-red-800">{error}</p>} */}
      </form>
    </div>
  );
}
