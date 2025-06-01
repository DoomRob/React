import './App.css';
import { React, useState } from "react"

function App() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [contact, setContact] = useState("")
  const [gender, setGender] = useState("")
  const [subjects, setSubjects] = useState({
    english: true,
    maths: false,
    physics: false,
  });
  const [resume, setResume] = useState(null)
  const [url, setUrl] = useState("")
  const [selectedOption, setSelectedOption] = useState("")
  const [about, setAbout] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(
      firstName,
      lastName,
      email,
      contact,
      gender,
      selectedOption,
      subjects,
      resume,
      url,
      about
    );
  };

  const handleSubjectChange = (sub) => {
      setSubjects((prev) => ({
        ...prev,
        [sub]: !prev[sub],
      }));
  };

  const handleReset = () => {
    setFirstName("")
    setLastName("")
    setEmail("")
    setContact("")
    setGender("male")
    setSubjects({
      english: true,
      maths: false,
      physics: false,
    });
    setResume(null)
    setUrl("")
    setSelectedOption("")
    setAbout("")
  };

  return (
    <div className="App">
      <h1>Form in React</h1>
      <fieldset>
        <form onSubmit={handleSubmit}>
          <label htmlFor="firstname"> First Name* </label>
          <input
            type="text"
            name="firstname"
            id="firstname"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter First Name"
            required
          />

          <label htmlFor="lastname"> Last Name* </label>
          <input
            type="text"
            name="lastname"
            id="lastname"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter Last Name"
            required
          />

          <label htmlFor="email"> Enter Email* </label>
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            required
          />

          <label htmlFor="tel"> Contact* </label>
          <input
            type="tel"
            name="contact"
            id="contact"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Enter Moblie Number"
            required
          />

          <label> Gender* </label>
          <input
            type="radio"
            name="gender"
            id="male"
            value="male"
            checked = {gender === "male"}
            onChange={(e) => setGender(e.target.value)} 
          /> Male
          <input
            type="radio"
            name="gender"
            id="female"
            value="female"
            checked = {gender === "female"}
            onChange={(e) => (e.target.value)}
          /> Female
          <input
            type="radio"
            name="gender"
            id="other"
            value="other"
            checked = {gender === "other"}
            onChange={(e) => setGender(e.target.value)}
          /> Other

          <label for="lang">
            Your Best Subjects
          </label>
          <input
            type="checkbox"
            name="lang"
            value="english"
            checked = {subjects.english === true}
            onChange={() => handleSubjectChange("english")}
          /> English

            <input
            type="checkbox"
            name="lang"
            value="maths"
            checked = {subjects.maths === true}
            onChange={() => handleSubjectChange("maths")}
          /> Maths

          <input
            type="checkbox"
            name="lang"
            value="physics"
            checked = {subjects.physics === true}
            onChange={() => handleSubjectChange("physics")
            }
          /> Physics

          <label htmlFor="resume">Upload Resume* </label>
          <input
            type="file"
            name="resume"
            id="resume"
             onChange={(e) => setResume(e.target.files[0])}
            placeholder="Enter Upload File"
            required
          />
          <label htmlFor="url">Enter URL* </label>
          <input
            type="url"
            name="url"
            id="url"
             onChange={(e) => 
              setUrl(e.target.value)
            }
            placeholder="Enter URL*"
            required
          />
          <label>Select your choice</label>
          <select
            name="select"
            id="select"
            value={selectedOption}
            onChange={(e) =>
              setSelectedOption(
                e.target.value
              )
            }
          >
            <option
              value=""
              disabled
              selected={selectedOption === ""}
            >
              Select your Answer
            </option>
            <optgroup label="Beginners">
              <option value="1">HTML</option>
              <option value="2">CSS</option>
              <option value="3">Javascript</option>
            </optgroup>
            <optgroup label="Advance">
              <option value="4">React</option>
              <option value="5">Node</option>
              <option value="6">Express</option>
              <option value="t">MongoDB</option>
            </optgroup>
          </select>

          <label htmlFor="about">About</label>
          <textarea
            name="about"
            id="about"
            cols="30"
            rows="10"
            onChange={(e) => setAbout(e.target.value)}
            placeholder="About your self"
            required
          ></textarea>

          <button type="button" value="reset" onClick={() => handleReset()}> 
            Reset
          </button>

          <button type="submit"> 
            Submit
          </button>

        </form>
      </fieldset>
    </div>
  );
}

export default App;
