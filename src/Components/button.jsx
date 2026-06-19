

function button(props) {
  return (
    <div>
      <button className="bg-yellow-500 hover:bg-yellow-400 mt-8 text-white text-xl font-bold py-2 px-4 rounded">
        {props.children}
      </button>
    </div>
  );
}

export default button
