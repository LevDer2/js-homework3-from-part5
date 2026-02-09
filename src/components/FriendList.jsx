function FriendList({ props }) {
  return (
    <ul className="friend-list">
      {props.map(({ avatar, name, isOnline, id }) => {
        return (
          <li key={id} className="item">
            <span className="status">Status: {isOnline ? "Online" : "Ofline"}</span>
            <img className="avatar" src={avatar} alt={name} width="48" />
            <p className="name">{name}</p>
          </li>
        );
      })}
    </ul>
  );
}

export default FriendList;
