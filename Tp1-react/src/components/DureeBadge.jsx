
export default function DureeBadge(props) {

  return (
    <div>

      {props.minutes < 20 ? (

        <p style={{ color: "green" }}>
          Rapide
        </p>

      ) : (

        <p style={{ color: "orange" }}>
          Long
        </p>

      )}

    </div>
  );
}
