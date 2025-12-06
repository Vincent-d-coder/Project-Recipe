function Footer() {
  return (
    <div style={{
      background: "#eee",
      padding: "10px",
      textAlign: "center",
      marginTop: "20px",
      borderTop: "1px solid #ddd"
    }}>
      <p>© {new Date().getFullYear()} My Recipe Book</p>
      
    </div>
  );
}

export default Footer;
 //“This line automatically shows the current year by using JavaScript’s Date object.
        //new Date gets today’s date, and .getFullYear extracts the year.
