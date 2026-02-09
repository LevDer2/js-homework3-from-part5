function Statistics({ props }) {
  return (
    <>
      {props.map(({ id, label, percentage }) => {
        return (
          <section key={id} className="statistics">
            <h2 className="title">Upload stats</h2>

            <ul className="stat-list">
              <li className="item">
                <span className="label">{label}</span>
                <span className="percentage"> {percentage}%</span>
              </li>
            </ul>
          </section>
        );
      })}
    </>
  );
}

export default Statistics;
