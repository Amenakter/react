export default function Home() {
  return (
    <div>
      <div class="carousel carousel-end rounded-box flex items-center justify-center">
        <div class="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp"
            alt="Drink"
          />
        </div>
        <div class="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp"
            alt="Drink"
          />
        </div>
        <div class="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
            alt="Drink"
          />
        </div>
        <div class="carousel-item">
          <img
            src="https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp"
            alt="Drink"
          />
        </div>
      </div>

      <div className="flex gap-12 my-20">
        <div className="flex items-center justify-center w-2/4">
          <div>
            <img
              className="w-full rounded-2xl shadow-blue-300"
              src="../../../public/images/3734.jpg"
              alt=""
            />
          </div>
        </div>
        <div className="w-2/4 lg:flex gap-3 justify-center flex-col">
          <h1 className="text-4xl text-teal-800 font-poppins font-bold">
            About Us
          </h1>
          <p className="font-poppins text-gray-700 text-sm leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi optio
            ratione totam minima nisi provident aspernatur voluptate beatae quos
            recusandae aliquam deserunt officia molestias, quo temporibus
            tempora cum, tempore porro consequatur alias impedit! Ab officiis
            ducimus deserunt beatae facilis culpa modi perspiciatis praesentium
            magnam debitis, earum itaque aut voluptatem, mollitia eum inventore
            consectetur incidunt repellat! Provident, neque quia vel sint earum
            similique dicta consectetur mollitia fugiat exercitationem
            consequatur magnam aliquam fuga nam eligendi molestiae iure
            molestias architecto, deleniti porro eius quae esse. Voluptatum
            nesciunt cumque vel omnis maxime deleniti soluta pariatur, quo rerum
            perspiciatis rem obcaecati architecto mollitia, laborum sit.
          </p>
          <button class="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl w-2/4 m-l">
            More About Me
          </button>
        </div>
      </div>
    </div>
  );
}
