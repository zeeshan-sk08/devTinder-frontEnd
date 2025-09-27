import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/Constant";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
  const { _id, firstName, lastName, skills, age, photo, about, gender } =
    user || {};
  const dispatch = useDispatch();

  const handleSendRequest = async (status, requesId) => {
    try {
      const response = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + requesId,
        {},
        { withCredentials: true }
      );

      dispatch(removeFeed(requesId));
    } catch (err) {
      console.log(err?.response?.data);
    }
  };

  return (
    <div className="card bg-base-300 w-96 shadow-xl">
      <figure>
        <img src={photo} alt="photo" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName + " " + lastName}</h2>
        {age && gender && <p>{age + ", " + gender}</p>}
        {about && <p>{about}</p>}
        <div className="card-actions justify-center my-5">
          <button
            className="btn btn-primary"
            onClick={() => handleSendRequest("ignored", _id)}
          >
            Ignore
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => handleSendRequest("interested", _id)}
          >
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
