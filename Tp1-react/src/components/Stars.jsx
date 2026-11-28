export default function Stars(props) {

  return (
    <div>

      {[1, 2, 3, 4, 5].map((n) => (

        <button
          key={n}
          onClick={() => props.onChange(n)}
          style={{
            color: n <= props.valeur ? "orange" : "gray"
          }}
        >
          ★
        </button>

      ))}

    </div>
  );
}
