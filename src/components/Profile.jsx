import React, { use } from "react";

function Profile({ props }) {
  return (
    <>
      {props.map(({ id, username, tag, location, avatar, stats }) => {
        return (
          <div key={id} className="profile">
            <div className="description">
              <img src={avatar} alt={username ?? "Underfined"} className="avatar" />
              <p className="name">{username ?? "Underfined"}</p>
              <p className="tag">{tag}</p>
              <p className="location">{location}</p>
            </div>

            <ul className="stats">
              <li>
                <span className="label">Followers</span>
                <span className="quantity">{stats.followers}</span>
              </li>
              <li>
                <span className="label">Views</span>
                <span className="quantity">{stats.views}</span>
              </li>
              <li>
                <span className="label">Likes</span>
                <span className="quantity">{stats.likes}</span>
              </li>
            </ul>
          </div>
        );
      })}
    </>
  );
}

export default Profile;
