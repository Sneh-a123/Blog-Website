import btn from "./Components/button";

function LounchingBlog() {
  return (
    <div className=" bg-white p-10">
      <h1 className="text-3xl font-bold text-center text-black-600 mt-10">
        Launching Blog Show Here
      </h1>
      <div className="flex justify-center mt-3">
        {btn({ children: "Show Blog" })}
      </div>
    </div>
  )
}

export default LounchingBlog
