import React from "react";

const Marquee = () => {
  return (
    <>
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>
      <div style={styles.wrapper}>
        <div style={styles.marquee}>
          <span style={styles.text}></span>
        </div>
      </div>
    </>
  );
};

const styles = {
  wrapper: {
    width: "100%",
    backgroundColor: "transparent",
    overflow: "hidden",
    whiteSpace: "nowrap",
    height: "40px",
    display: "flex",
    alignItems: "center",
  },
  marquee: {
    display: "inline-block",
    whiteSpace: "nowrap",
    animation: "scroll 20s linear infinite",
    fontFamily: "Arial, sans-serif",
    fontSize: "16px",
    color: "#fff",
    fontWeight: "bold",
  },
  icon: {
    fontSize: "18px",
    margin: "0 10px",
  },
  text: {
    margin: "0 5px",
  },
};

export default Marquee;
