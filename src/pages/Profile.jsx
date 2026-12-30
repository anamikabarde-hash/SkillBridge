import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Cropper from "react-easy-crop";
const getCroppedImg = (imageSrc, pixelCrop, rotation) => {

  return new Promise((resolve, reject) => {
    const image = new Image();
image.crossOrigin = "anonymous";
image.src = imageSrc;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const radians = (rotation * Math.PI) / 180;

      const rotatedWidth =
        Math.abs(Math.cos(radians) * image.width) +
        Math.abs(Math.sin(radians) * image.height);

      const rotatedHeight =
        Math.abs(Math.sin(radians) * image.width) +
        Math.abs(Math.cos(radians) * image.height);

      canvas.width = rotatedWidth;
      canvas.height = rotatedHeight;

      ctx.translate(rotatedWidth / 2, rotatedHeight / 2);
      ctx.rotate(radians);

      ctx.drawImage(
        image,
        -image.width / 2,
        -image.height / 2
      );

      const croppedCanvas = document.createElement("canvas");
      const croppedCtx = croppedCanvas.getContext("2d");

      croppedCanvas.width = pixelCrop.width;
      croppedCanvas.height = pixelCrop.height;

      const imageData = ctx.getImageData(
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height
      );

      croppedCtx.putImageData(imageData, 0, 0);

      resolve(croppedCanvas.toDataURL("image/jpeg", 0.85));
    };

    image.onerror = reject;
  });
};
function Profile() {
  const loggedInUser = JSON.parse(
  localStorage.getItem("loggedInUser")
) || {};

  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState(
  loggedInUser.name || ""
);

  const [email, setEmail] = useState(
  loggedInUser.email || ""
);
  const [bio, setBio] = useState(
  loggedInUser.bio || ""
);
const [teachingSkills] = useState(() => {
  return JSON.parse(localStorage.getItem("teachingSkills")) || [];
});

const [learningSkills] = useState(() => {
  return JSON.parse(localStorage.getItem("learningSkills")) || [];
});
  const [profilePhoto, setProfilePhoto] = useState(
  loggedInUser.profilePhoto
    ? `https://skillbridge-production-0f3c45c1.up.railway.app${loggedInUser.profilePhoto}`
    : ""
);
const [crop, setCrop] = useState({ x: 0, y: 0 });

const [zoom, setZoom] = useState(1);

const [rotation, setRotation] = useState(0);

const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

const [showEditor, setShowEditor] = useState(false);

 useEffect(() => {
  localStorage.setItem("profileName", name);
  localStorage.setItem("profileEmail", email);
  localStorage.setItem("profilePhoto", profilePhoto);
  localStorage.setItem("profileBio", bio);
}, [name, email, profilePhoto, bio]);
const handleSaveBio = async () => {
  try {
    const response = await fetch(
      `https://skillbridge-production-0f3c45c1.up.railway.app/api/users/${loggedInUser.id}/bio`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bio: bio,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Bio update failed!");
      return false;
    }

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(data)
    );

    return true;

  } catch (error) {
    console.error("Bio Update Error:", error);
    alert("Server error! Please try again.");
    return false;
  }
};
useEffect(() => {
  const fetchUserData = async () => {
    try {
      const response = await fetch(
        `https://skillbridge-production-0f3c45c1.up.railway.app/api/users/${loggedInUser.id}`
      );

      const data = await response.json();

      if (response.ok) {
        setName(data.name || "");
        setEmail(data.email || "");
        setBio(data.bio || "");

        const updatedUser = {
          ...loggedInUser,
          ...data,
        };

        localStorage.setItem(
          "loggedInUser",
          JSON.stringify(updatedUser)
        );

        setProfilePhoto(
          data.profilePhoto
            ? `https://skillbridge-production-0f3c45c1.up.railway.app${data.profilePhoto}`
            : ""
        );
      }
    } catch (error) {
      console.error("Fetch User Error:", error);
    }
  };

  if (loggedInUser.id) {
    fetchUserData();
  }
}, []);
const handleSaveProfile = async () => {
  try {
    const response = await fetch(
      `https://skillbridge-production-0f3c45c1.up.railway.app/api/users/${loggedInUser.id}/profile`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Profile update failed!");
      return;
    }

    // Update Bio in database
    const bioSaved = await handleSaveBio();

    if (!bioSaved) {
      return;
    }

    // Update latest user data
    const updatedUser = {
      ...data,
      bio: bio,
    };

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(updatedUser)
    );

    setIsEditing(false);

    alert("Profile updated successfully!");

  } catch (error) {
    console.error("Profile Update Error:", error);
    alert("Server error! Please try again.");
  }
};

    const handleSaveCrop = async () => {
  try {
    if (!croppedAreaPixels) {
      alert("Please select the crop area first!");
      return;
    }

    const croppedImage = await getCroppedImg(
      profilePhoto,
      croppedAreaPixels,
      rotation
    );

    const blob = await fetch(croppedImage).then(res => res.blob());

    const formData = new FormData();
    formData.append("file", blob, "profile-photo.jpg");

    const response = await fetch(
      `https://skillbridge-production-0f3c45c1.up.railway.app/api/users/${loggedInUser.id}/profile-photo`,
      {
        method: "PUT",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Crop upload failed!");
      return;
    }

    const updatedUser = {
      ...loggedInUser,
      ...data,
    };

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(updatedUser)
    );

    setProfilePhoto(
      `https://skillbridge-production-0f3c45c1.up.railway.app${data.profilePhoto}`
    );

    setShowEditor(false);
    setZoom(1);
    setRotation(0);

    alert("Cropped photo saved successfully!");

  } catch (error) {
    console.error("Crop Error:", error);
    alert("Unable to save cropped photo!");
  }
};

  return (
    <>
      <Navbar />

      <div className="profile-container">

        <div className="profile-card">

          <div className="profile-photo-section">

  {profilePhoto && (
    <div className="profile-photo-section">

      <img
        src={profilePhoto}
        alt="Profile"
        className="profile-photo"
      />

      <button onClick={() => setShowEditor(true)}>
        ✂️ Edit Photo
      </button>

      <button
        onClick={() => {
          setProfilePhoto("");
          setShowEditor(false);
        }}
      >
        🗑️ Remove Photo
      </button>

    </div>
  )}

  <input
    type="file"
    accept="image/*"
    onChange={async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch(
      `https://skillbridge-production-0f3c45c1.up.railway.app/api/users/${loggedInUser.id}/profile-photo`,
      {
        method: "PUT",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Photo upload failed!");
      return;
    }

    const updatedUser = {
      ...loggedInUser,
      ...data,
    };

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(updatedUser)
    );

    setProfilePhoto(
      `https://skillbridge-production-0f3c45c1.up.railway.app${data.profilePhoto}`
    );

    alert("Profile photo uploaded successfully!");

  } catch (error) {
    console.error("Photo Upload Error:", error);
    alert("Server error! Please try again.");
  }
}}
  />

</div>
{showEditor && profilePhoto && (
  <div className="crop-editor">

    <div className="crop-container">
      <Cropper
        image={profilePhoto}
        crop={crop}
        zoom={zoom}
        rotation={rotation}
        aspect={1}
        onCropChange={setCrop}
        onZoomChange={setZoom}
        onRotationChange={setRotation}
        onCropComplete={(area, pixels) =>
          setCroppedAreaPixels(pixels)
        }
      />
    </div>

    <div className="crop-controls">

      <label>Zoom</label>
      <input
        type="range"
        min="1"
        max="3"
        step="0.1"
        value={zoom}
        onChange={(e) => setZoom(Number(e.target.value))}
      />

      <label>Rotate</label>
      <input
        type="range"
        min="0"
        max="360"
        value={rotation}
        onChange={(e) => setRotation(Number(e.target.value))}
      />

    </div>
                  <div className="crop-buttons">

        <button onClick={handleSaveCrop}>
          Save Crop
        </button>

        <button onClick={() => setShowEditor(false)}>
          Cancel
        </button>

      </div>
  </div>
)}

<div className="profile-details profile-edit-details">
          <label>About Me</label>

{isEditing ? (
  <textarea
    value={bio}
    onChange={(e) => setBio(e.target.value)}
    placeholder="Write something about yourself..."
    rows="4"
  />
) : (
  <p>{bio || "MCA student."}</p>
)}

            {isEditing ? (
              <>
                <label>Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <label>Email</label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </>
            ) : (
              <>
                <p><strong>Name:</strong> {name}</p>

                <p><strong>Email:</strong> {email}</p>

                <p><strong>Role:</strong> Skill Learner & Teacher</p>
              </>
            )}

          </div>
                <div className="profile-details">

  <h3>My Skills</h3>

  <h4>🎓 Skills I Teach</h4>

  {teachingSkills.length > 0 ? (
    teachingSkills.map((skill, index) => (
      <span className="skill-tag" key={index}>
        {skill}
      </span>
    ))
  ) : (
    <p>No teaching skills added yet.</p>
  )}

  <h4>📚 Skills I Want to Learn</h4>

  {learningSkills.length > 0 ? (
    learningSkills.map((skill, index) => (
      <span className="skill-tag" key={index}>
        {skill}
      </span>
    ))
  ) : (
    <p>No learning skills added yet.</p>
  )}

</div>
          <button
  onClick={() => {
    if (isEditing) {
      handleSaveProfile();
    } else {
      setIsEditing(true);
    }
  }}
>
  {isEditing ? "Save Profile" : "Edit Profile"}
</button>

        </div>

      </div>
    </>
  );
}

export default Profile;