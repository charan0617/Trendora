import React from "react";
import "./Profile.css";


function Profile() {
  return (
    <section className="profile-wrap">
      <div className="profile-card">
        <div className="profile-avatar">CK</div>

        <h2 className="profile-name">Charan K</h2>
        <p className="profile-email">charankathivel17@gmail.com</p>

        <div className="profile-section">
          <h3 className="section-title">My Account</h3>
          <ul className="link-list">
            <li>🛒 Order History</li>
            <li>❤️ Wishlist</li>
            <li>⚙️ Settings</li>
          </ul>
        </div>

        <button className="profile-btn">Edit Profile</button>
      </div>
    </section>
  );
}

export default Profile;
