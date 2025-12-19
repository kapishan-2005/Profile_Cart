import { useState } from "react";
import img1 from "./images/kapi.jpeg";
import img2 from "./images/IMG_0920.jpeg";
import img3 from "./images/IMG_0062.jpeg";
import img4 from "./images/IMG_0932.jpeg";
import img5 from "./images/IMG_0867.jpeg";
import img6 from "./images/IMG_0905.jpeg";
import img7 from "./images/IMG_9875.jpeg";
import img8 from "./images/IMG_9889.jpeg";

function ProfileCard(props) {
  const { name, age, bio, image } = props;
  const [liked, setLiked] = useState(false);
  const [hover, setHover] = useState(false);

  const styles = {
    card: {
      position: "relative",
      background: "rgba(255, 255, 255, 0.15)",
      backdropFilter: "blur(10px)",
      WebkitBackdropFilter: "blur(10px)",
      borderRadius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.3)",
      padding: "25px",
      textAlign: "center",
      boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
      color: "#fff",
      cursor: "pointer", 
      transform: hover ? "scale(1.05)" : "scale(1)", 
      transition: "all 0.3s ease-in-out", 
    },
    image: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "10px",
    },
    name: {
      margin: "10px 0 5px",
      color: "#000",
    },
    text: {
      margin: "4px 0",
      color: "#000",
    },
    bio: {
      fontSize: "14px",
      color: "#000",
    },
    likeButton: {
      position: "absolute",
      bottom: "10px",
      right: "10px",
      fontSize: liked ? "32px" : "24px",
      color: liked ? "red" : "gray",
      background: "transparent",
      border: "none",
      cursor: "pointer",
      transition: "all 0.2s ease-in-out",
    },
  };

  const handleLike = () => {
    setLiked(true);
    alert("Thanks for liking!");
    setTimeout(() => setLiked(false), 500);
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={image} alt={name} style={styles.image} />
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.text}>Age: {age}</p>
      <p style={styles.bio}>{bio}</p>
      <button style={styles.likeButton} onClick={handleLike}>
        ❤️
      </button>
    </div>
  );
}

function App() {
  const styles = {
    container: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "20px",
      padding: "30px",
      background: "linear-gradient(135deg, #eae166ff, #a2954bff)",
      minHeight: "100vh",
    },
  };

  return (
    <div style={styles.container}>
      <ProfileCard name="Kapishan" age={20} bio="Backend Developer" image={img1} />
      <ProfileCard name="Ronishan" age={20} bio="Frontend Developer" image={img2} />
      <ProfileCard name="Abishanth" age={20} bio="Zombie Game Developer" image={img3} />
      <ProfileCard name="Abisaran" age={24} bio="Web Developer" image={img4} />
      <ProfileCard name="Abironishan" age={20} bio="Developers Advocate" image={img5} />
      <ProfileCard name="Ronicycle" age={20} bio="Cycle Developer" image={img6} />
      <ProfileCard name="Thuvaragan" age={22} bio="Art Creater" image={img7} />
      <ProfileCard name="Sajiruban" age={21} bio="Game Designer" image={img8} />
       <ProfileCard name="Abironishan" age={20} bio="Developers Advocate" image={img5} />
      <ProfileCard name="Ronicycle" age={20} bio="Cycle Developer" image={img6} />
      <ProfileCard name="Thuvaragan" age={22} bio="Art Creater" image={img7} />
      <ProfileCard name="Sajiruban" age={21} bio="Game Designer" image={img8} />
    </div>
  );
}

export default App;
